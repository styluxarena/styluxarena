export const MEDIA_BASE_URL = (
  import.meta.env.VITE_MEDIA_BASE_URL ||
  'https://pub-76bb10537b564c62acf5d60ce1f5445c.r2.dev'
).replace(/\/+$/, '');

/**
 * Build a full Cloudflare R2 media URL from a bucket-relative object key.
 */
export function mediaUrl(key: string): string {
  const cleanKey = key.replace(/^\/+/, '');
  return `${MEDIA_BASE_URL}/${cleanKey}`;
}
