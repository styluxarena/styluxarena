export interface Env {
  MEDIA_BUCKET: R2Bucket;
  FIREBASE_PROJECT_ID: string;
  MEDIA_PUBLIC_BASE_URL: string;
  ALLOWED_ORIGINS?: string;
  ADMIN_EMAILS?: string;
  MAX_FILE_SIZE_BYTES?: string;
}

interface JwkKey {
  kid: string;
  kty: string;
  alg?: string;
  use?: string;
  n: string;
  e: string;
}

interface FirebaseTokenPayload {
  iss: string;
  aud: string;
  sub: string;
  exp: number;
  iat: number;
  email?: string;
  email_verified?: boolean;
  admin?: boolean;
}

const GOOGLE_JWKS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

const ALLOWED_CONTENT_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'video/mp4',
  'video/webm',
]);

let cachedKeys: { keys: JwkKey[]; expiresAt: number } | null = null;

function base64UrlToUint8Array(input: string): Uint8Array {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function decodeJsonSegment<T>(segment: string): T {
  const bytes = base64UrlToUint8Array(segment);
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
}

async function getGoogleJwks(): Promise<JwkKey[]> {
  const now = Date.now();
  if (cachedKeys && cachedKeys.expiresAt > now) {
    return cachedKeys.keys;
  }

  const res = await fetch(GOOGLE_JWKS_URL, {
    cf: { cacheTtl: 3600, cacheEverything: true },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch Firebase JWKS: ${res.status}`);
  }

  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600_000;

  const data = (await res.json()) as { keys: JwkKey[] };
  cachedKeys = { keys: data.keys, expiresAt: now + maxAgeMs };
  return data.keys;
}

async function verifyFirebaseIdToken(
  token: string,
  projectId: string
): Promise<FirebaseTokenPayload> {
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed JWT');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeJsonSegment<{ alg?: string; kid?: string }>(headerB64);
  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Unsupported JWT algorithm or missing kid');
  }

  const jwks = await getGoogleJwks();
  const jwk = jwks.find((k) => k.kid === header.kid);
  if (!jwk) {
    throw new Error('Matching signing key not found');
  }

  const cryptoKey = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );

  const signingInput = new TextEncoder().encode(`${headerB64}.${payloadB64}`);
  const signature = base64UrlToUint8Array(signatureB64);
  const valid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    cryptoKey,
    signature,
    signingInput
  );
  if (!valid) {
    throw new Error('Invalid token signature');
  }

  const payload = decodeJsonSegment<FirebaseTokenPayload>(payloadB64);
  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIss = `https://securetoken.google.com/${projectId}`;

  if (payload.aud !== projectId) {
    throw new Error('Invalid token audience');
  }
  if (payload.iss !== expectedIss) {
    throw new Error('Invalid token issuer');
  }
  if (!payload.sub) {
    throw new Error('Missing token subject');
  }
  if (payload.exp <= nowSec) {
    throw new Error('Token expired');
  }
  if (payload.iat > nowSec + 300) {
    throw new Error('Token issued in the future');
  }

  return payload;
}

function isAdminUser(payload: FirebaseTokenPayload, env: Env): boolean {
  if (payload.admin === true) {
    return true;
  }
  if (!payload.email) {
    return false;
  }
  const allowlist = (env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowlist.includes(payload.email.trim().toLowerCase());
}

function buildCorsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '*')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  let allowOrigin = '';
  if (allowed.includes('*')) {
    allowOrigin = '*';
  } else if (origin && allowed.includes(origin)) {
    allowOrigin = origin;
  }

  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
  };
  if (allowOrigin) {
    headers['Access-Control-Allow-Origin'] = allowOrigin;
    headers['Vary'] = 'Origin';
  }
  return headers;
}

function sanitizeObjectKey(rawPath: string, fallbackName: string): string {
  const candidate = (rawPath || fallbackName || `media_${Date.now()}`)
    .replace(/\\/g, '/')
    .replace(/^\/+/, '');
  const segments = candidate
    .split('/')
    .map((seg) => seg.trim().replace(/[^a-zA-Z0-9._-]/g, '_'))
    .filter((seg) => seg && seg !== '.' && seg !== '..');

  return segments.length > 0 ? segments.join('/') : `uploads/${Date.now()}`;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const corsHeaders = buildCorsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/upload') {
      return jsonResponse({ error: 'Not found' }, 404, corsHeaders);
    }

    const authHeader = request.headers.get('Authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      return jsonResponse({ error: 'Missing Authorization Bearer token' }, 401, corsHeaders);
    }

    let payload: FirebaseTokenPayload;
    try {
      payload = await verifyFirebaseIdToken(token, env.FIREBASE_PROJECT_ID);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unauthorized';
      return jsonResponse({ error: message }, 401, corsHeaders);
    }

    if (!isAdminUser(payload, env)) {
      return jsonResponse({ error: 'Forbidden: admin access required' }, 403, corsHeaders);
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return jsonResponse({ error: 'Expected multipart/form-data body' }, 400, corsHeaders);
    }

    const rawFile = formData.get('file') as unknown;
    if (!rawFile || typeof rawFile !== 'object' || !('stream' in rawFile)) {
      return jsonResponse({ error: 'Missing file field' }, 400, corsHeaders);
    }
    const fileEntry = rawFile as File;

    if (!ALLOWED_CONTENT_TYPES.has(fileEntry.type)) {
      return jsonResponse(
        { error: `Unsupported content type: ${fileEntry.type || 'unknown'}` },
        415,
        corsHeaders
      );
    }

    const maxBytes = Number(env.MAX_FILE_SIZE_BYTES || 10 * 1024 * 1024);
    if (fileEntry.size > maxBytes) {
      return jsonResponse(
        { error: `File exceeds max size of ${maxBytes} bytes` },
        413,
        corsHeaders
      );
    }

    const rawPath = formData.get('path');
    const objectKey = sanitizeObjectKey(
      typeof rawPath === 'string' ? rawPath : '',
      fileEntry.name
    );

    await env.MEDIA_BUCKET.put(objectKey, fileEntry.stream(), {
      httpMetadata: {
        contentType: fileEntry.type,
        cacheControl: 'public, max-age=31536000, immutable',
      },
      customMetadata: {
        uploadedBy: payload.email || payload.sub,
      },
    });

    const baseUrl = env.MEDIA_PUBLIC_BASE_URL.replace(/\/+$/, '');
    return jsonResponse(
      {
        key: objectKey,
        url: `${baseUrl}/${objectKey}`,
      },
      200,
      corsHeaders
    );
  },
};
