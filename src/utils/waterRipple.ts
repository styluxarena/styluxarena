const MAX_RIPPLES = 18;
const HOVER_THROTTLE_MS = 70;
const CLICK_SPEED_MULT = 0.85;

export interface WaterRippleOptions {
  objectFit?: 'cover' | 'contain';
  hoverRipples?: boolean;
  hoverStrength?: number;
  clickStrength?: number;
  rippleSpeed?: number;
  rippleSize?: number;
  hoverFade?: number;
  clickFade?: number;
  highlightColor?: string;
  troughColor?: string;
  overlayMode?: boolean;
  eventTarget?: 'canvas' | 'window';
}

interface ActiveRipple {
  u: number;
  v: number;
  start: number;
  strength: number;
  speed: number;
  decay: number;
}

interface ParsedColor {
  rgb: [number, number, number];
  alpha: number;
}

const VERTEX_SHADER_SOURCE = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `
precision highp float;
varying vec2 v_uv;

uniform sampler2D u_image;
uniform vec2 u_imageSize;
uniform vec2 u_resolution;
uniform float u_time;
uniform int u_rippleCount;
uniform vec2 u_origin[${MAX_RIPPLES}];
uniform float u_start[${MAX_RIPPLES}];
uniform float u_strength[${MAX_RIPPLES}];
uniform float u_speed[${MAX_RIPPLES}];
uniform float u_decay[${MAX_RIPPLES}];
uniform float u_frequency;
uniform float u_objectFit;
uniform vec3 u_highlight;
uniform float u_highlightAlpha;
uniform vec3 u_trough;
uniform float u_troughAlpha;
uniform float u_overlayMode;

vec2 fitUV(vec2 uv, out bool inBounds) {
    float canvasAspect = u_resolution.x / max(u_resolution.y, 1.0);
    float imageAspect = u_imageSize.x / max(u_imageSize.y, 1.0);
    bool canvasWider = canvasAspect > imageAspect;
    bool cover = u_objectFit < 0.5;

    vec2 scale = vec2(1.0);
    if (cover) {
        if (canvasWider) scale.y = imageAspect / canvasAspect;
        else scale.x = canvasAspect / imageAspect;
    } else {
        if (canvasWider) scale.x = canvasAspect / imageAspect;
        else scale.y = imageAspect / canvasAspect;
    }

    vec2 result = (uv - 0.5) * scale + 0.5;
    inBounds = result.x >= 0.0 && result.x <= 1.0 && result.y >= 0.0 && result.y <= 1.0;
    return result;
}

void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    vec2 displacement = vec2(0.0);
    vec2 normalOffset = vec2(0.0);
    float highlight = 0.0;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
        if (i >= u_rippleCount) break;

        float age = u_time - u_start[i];
        if (age < 0.0) continue;

        vec2 diff = uv - u_origin[i];
        diff.x *= aspect;
        float dist = length(diff);
        vec2 dir = dist > 0.0001 ? diff / dist : vec2(0.0);

        float radius = age * u_speed[i];
        float ringWidth = 0.045 + radius * 0.35;
        float envelope = exp(-pow((dist - radius) / ringWidth, 2.0));
        float ageFade = exp(-age * u_decay[i]);
        float phase = (dist - radius) * u_frequency;
        float wave = sin(phase) * envelope * ageFade * u_strength[i];
        float slope = cos(phase) * envelope * ageFade * u_strength[i];

        displacement += dir * wave;
        normalOffset += dir * slope;
        highlight += wave;
    }

    if (u_overlayMode > 0.5) {
        vec2 lightDir = normalize(vec2(-0.55, 0.75));
        float directional = dot(normalOffset, lightDir);

        float crest = clamp((max(highlight, 0.0) * 6.5 + max(directional, 0.0) * 7.5) * u_highlightAlpha, 0.0, 0.52);
        float trough = clamp((max(-highlight, 0.0) * 4.5 + max(-directional, 0.0) * 5.0) * u_troughAlpha, 0.0, 0.34);
        float rim = clamp(length(displacement) * 3.8 * u_highlightAlpha, 0.0, 0.22);

        float alpha = clamp(crest + trough + rim * 0.45, 0.0, 0.56);
        if (alpha < 0.002) {
            gl_FragColor = vec4(0.0);
            return;
        }

        float weightSum = crest + trough + rim * 0.45 + 0.0001;
        vec3 rgb = (u_highlight * (crest + rim * 0.45) + u_trough * trough) / weightSum;
        gl_FragColor = vec4(clamp(rgb, 0.0, 1.0), alpha);
        return;
    }

    bool inBounds;
    vec2 sampleUV = fitUV(uv + displacement, inBounds);

    if (!inBounds) {
        gl_FragColor = vec4(0.0);
        return;
    }

    vec4 color = texture2D(u_image, clamp(sampleUV, 0.0, 1.0));
    color.rgb += highlight * (u_highlight * u_highlightAlpha);
    gl_FragColor = color;
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create WebGL shader.');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compilation failed: ${info}`);
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext, vsSource: string, fsSource: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to create WebGL program.');
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(`Program link failed: ${info}`);
  }
  return program;
}

function parseColor(colorStr: string | undefined, fallback: string): ParsedColor {
  const c = document.createElement('canvas');
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext('2d');
  if (!ctx) return { rgb: [1, 1, 1], alpha: 0.7 };
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = colorStr || fallback;
  ctx.fillRect(0, 0, 1, 1);
  const data = ctx.getImageData(0, 0, 1, 1).data;
  return {
    rgb: [data[0] / 255, data[1] / 255, data[2] / 255],
    alpha: data[3] / 255,
  };
}

/**
 * Single-pass WebGL 1 circular water ripple renderer supporting both
 * image refraction and full-viewport transparent overlay ripples.
 */
export class WaterRipple {
  canvas: HTMLCanvasElement;
  options: Required<WaterRippleOptions>;
  private ripples: ActiveRipple[] = [];
  private lastHoverTime = 0;
  private rafId: number | null = null;
  private imageLoaded = false;
  private imageSize: [number, number] = [1, 1];
  private highlightColor: ParsedColor;
  private troughColor: ParsedColor;
  private gl!: WebGLRenderingContext;
  private program!: WebGLProgram;
  private positionBuffer!: WebGLBuffer;
  private texture!: WebGLTexture;
  private uniforms!: Record<string, WebGLUniformLocation | null>;
  private resizeObserver?: ResizeObserver;
  private onPointerMoveHandler!: (e: PointerEvent) => void;
  private onPointerDownHandler!: (e: PointerEvent) => void;
  private onContextLostHandler!: (e: Event) => void;
  private destroyed = false;

  constructor(canvas: HTMLCanvasElement, options: WaterRippleOptions = {}) {
    this.canvas = canvas;
    this.options = {
      objectFit: 'cover',
      hoverRipples: true,
      hoverStrength: 0.03,
      clickStrength: 0.02,
      rippleSpeed: 0.8,
      rippleSize: 40,
      hoverFade: 0.5,
      clickFade: 0.8,
      highlightColor: 'rgba(255, 255, 255, 0.7)',
      troughColor: 'rgba(6, 14, 18, 0.45)',
      overlayMode: false,
      eventTarget: 'canvas',
      ...options,
    };

    this.highlightColor = parseColor(this.options.highlightColor, 'rgba(255, 255, 255, 0.7)');
    this.troughColor = parseColor(this.options.troughColor, 'rgba(6, 14, 18, 0.45)');

    this._initGL();
    this._bindEvents();
  }

  private _initGL() {
    const gl = this.canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
    });
    if (!gl) throw new Error('WebGL is not supported.');
    this.gl = gl;

    this.program = createProgram(gl, VERTEX_SHADER_SOURCE, FRAGMENT_SHADER_SOURCE);
    gl.useProgram(this.program);

    const buffer = gl.createBuffer();
    if (!buffer) throw new Error('Unable to create WebGL buffer.');
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.positionBuffer = buffer;

    const posLoc = gl.getAttribLocation(this.program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    if (!texture) throw new Error('Unable to create WebGL texture.');
    this.texture = texture;
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // Seed 1x1 transparent pixel so sampler2D is always valid in overlay mode
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    this.uniforms = {
      u_image: gl.getUniformLocation(this.program, 'u_image'),
      u_imageSize: gl.getUniformLocation(this.program, 'u_imageSize'),
      u_resolution: gl.getUniformLocation(this.program, 'u_resolution'),
      u_time: gl.getUniformLocation(this.program, 'u_time'),
      u_rippleCount: gl.getUniformLocation(this.program, 'u_rippleCount'),
      u_origin: gl.getUniformLocation(this.program, 'u_origin'),
      u_start: gl.getUniformLocation(this.program, 'u_start'),
      u_strength: gl.getUniformLocation(this.program, 'u_strength'),
      u_speed: gl.getUniformLocation(this.program, 'u_speed'),
      u_decay: gl.getUniformLocation(this.program, 'u_decay'),
      u_frequency: gl.getUniformLocation(this.program, 'u_frequency'),
      u_objectFit: gl.getUniformLocation(this.program, 'u_objectFit'),
      u_highlight: gl.getUniformLocation(this.program, 'u_highlight'),
      u_highlightAlpha: gl.getUniformLocation(this.program, 'u_highlightAlpha'),
      u_trough: gl.getUniformLocation(this.program, 'u_trough'),
      u_troughAlpha: gl.getUniformLocation(this.program, 'u_troughAlpha'),
      u_overlayMode: gl.getUniformLocation(this.program, 'u_overlayMode'),
    };

    this._resize();
  }

  private _bindEvents() {
    this.onPointerMoveHandler = (e: PointerEvent) => {
      if (!this.options.hoverRipples || this.destroyed) return;
      const now = performance.now();
      if (now - this.lastHoverTime < HOVER_THROTTLE_MS) return;
      this.lastHoverTime = now;
      const coords = this._clientToUV(e.clientX, e.clientY);
      if (!coords) return;
      this.addRipple(coords.u, coords.v, {
        strength: this.options.hoverStrength,
        speed: this.options.rippleSpeed,
        fadeSeconds: this.options.hoverFade,
      });
    };

    this.onPointerDownHandler = (e: PointerEvent) => {
      if (this.destroyed) return;
      const coords = this._clientToUV(e.clientX, e.clientY);
      if (!coords) return;
      this.addRipple(coords.u, coords.v, {
        strength: this.options.clickStrength,
        speed: this.options.rippleSpeed * CLICK_SPEED_MULT,
        fadeSeconds: this.options.clickFade,
      });
    };

    this.onContextLostHandler = (e: Event) => {
      e.preventDefault();
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    };

    if (this.options.eventTarget === 'window') {
      // Capture phase ensures clicks/hovers inside modals or buttons that stopPropagation still ripple
      window.addEventListener('pointermove', this.onPointerMoveHandler, { capture: true, passive: true });
      window.addEventListener('pointerdown', this.onPointerDownHandler, { capture: true, passive: true });
    } else {
      this.canvas.addEventListener('pointermove', this.onPointerMoveHandler, { passive: true });
      this.canvas.addEventListener('pointerdown', this.onPointerDownHandler, { passive: true });
    }

    this.canvas.addEventListener('webglcontextlost', this.onContextLostHandler);

    this.resizeObserver = new ResizeObserver(() => {
      this._resize();
      this._renderFrame(performance.now() * 0.001);
    });
    this.resizeObserver.observe(this.canvas);
  }

  private _clientToUV(clientX: number, clientY: number): { u: number; v: number } | null {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return null;
    }
    return {
      u: (clientX - rect.left) / rect.width,
      v: 1 - (clientY - rect.top) / rect.height,
    };
  }

  private _resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.gl.viewport(0, 0, width, height);
  }

  setImage(source: string | HTMLImageElement | HTMLCanvasElement) {
    if (typeof source === 'string') {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => this._uploadTexture(img);
      img.src = source;
    } else if (source instanceof HTMLImageElement) {
      if (!source.complete) {
        source.onload = () => this._uploadTexture(source);
      } else {
        this._uploadTexture(source);
      }
    } else {
      this._uploadTexture(source);
    }
  }

  private _uploadTexture(source: HTMLImageElement | HTMLCanvasElement) {
    if (this.destroyed) return;
    const gl = this.gl;
    this.imageSize = [
      source instanceof HTMLImageElement ? source.naturalWidth || source.width : source.width,
      source instanceof HTMLImageElement ? source.naturalHeight || source.height : source.height,
    ];
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    this.imageLoaded = true;
    this._renderFrame(performance.now() * 0.001);
  }

  updateOptions(nextOptions: WaterRippleOptions = {}) {
    Object.assign(this.options, nextOptions);
    if ('highlightColor' in nextOptions) {
      this.highlightColor = parseColor(this.options.highlightColor, 'rgba(255, 255, 255, 0.7)');
    }
    if ('troughColor' in nextOptions) {
      this.troughColor = parseColor(this.options.troughColor, 'rgba(6, 14, 18, 0.45)');
    }
    this._renderFrame(performance.now() * 0.001);
  }

  addRipple(u: number, v: number, { strength, speed, fadeSeconds }: { strength: number; speed: number; fadeSeconds: number }) {
    if (this.destroyed) return;
    const nowSec = performance.now() * 0.001;
    const decay = Math.log(50) / Math.max(0.05, fadeSeconds);
    if (this.ripples.length >= MAX_RIPPLES) this.ripples.shift();
    this.ripples.push({ u, v, start: nowSec, strength, speed, decay });
    this._startLoop();
  }

  private _startLoop() {
    if (this.rafId !== null || this.destroyed) return;
    const tick = (nowMs: number) => {
      if (this.destroyed) {
        this.rafId = null;
        return;
      }
      const nowSec = nowMs * 0.001;
      const maxLife = Math.max(this.options.hoverFade, this.options.clickFade) * 2.2;
      this.ripples = this.ripples.filter((r) => nowSec - r.start < maxLife);
      this._renderFrame(nowSec);
      if (this.ripples.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private _renderFrame(nowSec: number) {
    if (this.destroyed || (!this.options.overlayMode && !this.imageLoaded)) return;
    const gl = this.gl;
    if (gl.isContextLost()) return;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);

    const count = Math.min(this.ripples.length, MAX_RIPPLES);
    const origins = new Float32Array(MAX_RIPPLES * 2);
    const starts = new Float32Array(MAX_RIPPLES);
    const strengths = new Float32Array(MAX_RIPPLES);
    const speeds = new Float32Array(MAX_RIPPLES);
    const decays = new Float32Array(MAX_RIPPLES);

    for (let i = 0; i < count; i++) {
      const r = this.ripples[i];
      origins[i * 2] = r.u;
      origins[i * 2 + 1] = r.v;
      starts[i] = r.start;
      strengths[i] = r.strength;
      speeds[i] = r.speed;
      decays[i] = r.decay;
    }

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.uniform1i(this.uniforms.u_image, 0);
    gl.uniform2f(this.uniforms.u_imageSize, this.imageSize[0], this.imageSize[1]);
    gl.uniform2f(this.uniforms.u_resolution, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.uniforms.u_time, nowSec);
    gl.uniform1i(this.uniforms.u_rippleCount, count);
    gl.uniform2fv(this.uniforms.u_origin, origins);
    gl.uniform1fv(this.uniforms.u_start, starts);
    gl.uniform1fv(this.uniforms.u_strength, strengths);
    gl.uniform1fv(this.uniforms.u_speed, speeds);
    gl.uniform1fv(this.uniforms.u_decay, decays);
    gl.uniform1f(this.uniforms.u_frequency, 512 / Math.max(1, this.options.rippleSize));
    gl.uniform1f(this.uniforms.u_objectFit, this.options.objectFit === 'contain' ? 1.0 : 0.0);
    gl.uniform3fv(this.uniforms.u_highlight, this.highlightColor.rgb);
    gl.uniform1f(this.uniforms.u_highlightAlpha, this.highlightColor.alpha);
    gl.uniform3fv(this.uniforms.u_trough, this.troughColor.rgb);
    gl.uniform1f(this.uniforms.u_troughAlpha, this.troughColor.alpha);
    gl.uniform1f(this.uniforms.u_overlayMode, this.options.overlayMode ? 1.0 : 0.0);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.options.eventTarget === 'window') {
      window.removeEventListener('pointermove', this.onPointerMoveHandler, { capture: true });
      window.removeEventListener('pointerdown', this.onPointerDownHandler, { capture: true });
    } else {
      this.canvas.removeEventListener('pointermove', this.onPointerMoveHandler);
      this.canvas.removeEventListener('pointerdown', this.onPointerDownHandler);
    }
    this.canvas.removeEventListener('webglcontextlost', this.onContextLostHandler);
    this.resizeObserver?.disconnect();
    if (this.gl && !this.gl.isContextLost()) {
      this.gl.deleteTexture(this.texture);
      this.gl.deleteBuffer(this.positionBuffer);
      this.gl.deleteProgram(this.program);
    }
  }
}
