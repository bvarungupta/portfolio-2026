"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

export type CloudShaderProps = {
  className?: string;
  children?: React.ReactNode;
  /** Animation speed multiplier. 1 = default drift. */
  speed?: number;
  /** Number of clouds (1-6). */
  count?: number;
  /** Cloud tint color (hex or rgb string). */
  cloudColor?: string;
  /** Optional cloud shadow color (e.g. warm terracotta-peach). */
  cloudShadowColor?: string;
  /** Sky color at the top (hex or rgb string). */
  skyTopColor?: string;
  /** Optional middle sky color for 3-stop gradients (avoids muddy blue-to-orange midtones). */
  skyMidColor?: string;
  /** Sky color at the bottom (hex or rgb string). */
  skyBottomColor?: string;
  /** Defer WebGL context creation until within lazyRootMargin of viewport (for footer). */
  lazy?: boolean;
  /** Root margin used when lazy=true. Defaults to "800px". */
  lazyRootMargin?: string;
  /** Matching static CSS gradient shown immediately before WebGL draws or under reduced motion. */
  fallbackGradient?: string;
};

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Original cloud shader for Aceternity UI.
// Each cloud is an asymmetric envelope (dome top, flat base) filled with
// domain-warped billow noise. A second density sample above the pixel
// approximates self-shadowing. Clouds drift horizontally and wrap around.
const FRAG = `
precision highp float;

varying vec2 v_uv;

uniform vec2 u_res;
uniform float u_time;
uniform float u_count;
uniform vec3 u_cloud;
uniform vec3 u_cloudShadow;
uniform float u_useCustomShadow;
uniform vec3 u_skyTop;
uniform vec3 u_skyMid;
uniform vec3 u_skyBottom;

const mat2 R = mat2(0.80, 0.60, -0.60, 0.80);

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.31, 289.17))) * 26737.367);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += amp * vnoise(p);
    p = R * p * 2.03 + 19.19;
    amp *= 0.5;
  }
  return sum;
}

// billow noise: sharp puffy ridges, like cauliflower cloud tops
float billow(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * (1.0 - abs(2.0 * vnoise(p) - 1.0));
    p = R * p * 2.11 + 13.37;
    amp *= 0.5;
  }
  return sum;
}

// raw density for one cloud at point p
float cloudDensity(vec2 p, vec2 c, vec2 r, float seed, float t) {
  vec2 q = p - c;

  // envelope: dome above the center, flat base below
  float ry = q.y > 0.0 ? r.y : r.y * 0.42;
  float env = 1.0 - length(vec2(q.x / r.x, q.y / ry));
  if (env < -0.35) return 0.0;

  // domain-warped billow detail, moves with the cloud, evolves slowly
  vec2 dp = q * (2.4 / r.x) + seed;
  dp += 0.6 * vec2(
    fbm(dp * 1.4 + t * 0.04),
    fbm(dp * 1.4 + 7.7 - t * 0.03)
  );
  float detail = billow(dp * 1.6);

  return env + (detail - 0.62) * 0.62;
}

// shades one cloud and blends it over the current color
vec3 shadeCloud(vec3 color, vec3 sky, vec2 p, vec2 c, vec2 r, float seed, float t, float dist) {
  float d = cloudDensity(p, c, r, seed, t);
  if (d < 0.02) return color;

  // sample density toward the sun (straight up) for self-shadowing
  float dUp = cloudDensity(p + vec2(0.0, r.y * 0.55), c, r, seed, t);
  float occl = clamp((dUp - d) * 1.25 + d * 0.58, 0.0, 1.0);

  vec3 lit = u_cloud * 1.05;
  vec3 defaultShadow = mix(u_cloud * 0.52, sky, 0.42);
  vec3 customShadow = mix(u_cloudShadow, sky, 0.22);
  vec3 shadow = mix(defaultShadow, customShadow, u_useCustomShadow);
  vec3 cloudCol = mix(lit, shadow, occl * 0.90);

  float alpha = smoothstep(0.01, 0.30, d);

  // silver lining on thin edges
  float rim = smoothstep(0.01, 0.13, d) * (1.0 - smoothstep(0.13, 0.36, d));
  cloudCol += rim * 0.13;

  // atmospheric perspective: far clouds fade into the sky
  cloudCol = mix(cloudCol, sky, dist * 0.35);
  alpha *= mix(1.0, 0.8, dist);

  return mix(color, cloudCol, alpha);
}

// one drifting cloud: horizontal wrap + gentle vertical bob
vec3 cloudPass(vec3 color, vec3 sky, vec2 p, float aspect, float t,
               float spd, float phase, float y, vec2 r, float seed, float dist) {
  float cx = mix(-r.x - 0.25, aspect + r.x + 0.25, fract(t * spd + phase));
  float cy = y + sin(t * 0.05 + phase * 6.2831) * 0.012;
  return shadeCloud(color, sky, p, vec2(cx, cy), r, seed, t, dist);
}

void main() {
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(v_uv.x * aspect, v_uv.y);
  float t = u_time;

  vec3 sky = v_uv.y < 0.48
    ? mix(u_skyBottom, u_skyMid, smoothstep(0.0, 0.48, v_uv.y))
    : mix(u_skyMid, u_skyTop, smoothstep(0.48, 1.0, v_uv.y));
  vec3 color = sky;

  // faint warm haze band near the horizon
  color = mix(color, u_skyBottom * 1.04, smoothstep(0.32, 0.0, v_uv.y) * 0.42);

  // soft sun glow, upper area
  vec2 sunPos = vec2(aspect * 0.78, 0.88);
  float sunDist = length(p - sunPos);
  color += mix(vec3(1.0, 0.95, 0.82), vec3(1.0, 0.84, 0.64), u_useCustomShadow) * exp(-sunDist * sunDist * 4.5) * 0.28;

  // thin cirrus streaks, stretched horizontally, high in the sky
  float cirrusBand = smoothstep(0.55, 0.8, v_uv.y) * (1.0 - smoothstep(0.85, 1.0, v_uv.y));
  if (cirrusBand > 0.005) {
    vec2 cp = vec2(p.x * 0.65 - t * 0.008, p.y * 5.5);
    float c1 = fbm(cp + 2.1);
    float c2 = fbm(cp * 2.1 - vec2(t * 0.004, 0.0) + 5.3);
    float streaks = smoothstep(0.42, 0.75, c1 * 0.65 + c2 * 0.35);
    color = mix(color, u_cloud, streaks * cirrusBand * 0.32);
  }

  // back to front: far clouds are higher, smaller, slower, hazier
  if (u_count > 5.5) color = cloudPass(color, sky, p, aspect, t, 0.0038, 0.72, 0.68, vec2(0.42, 0.13), 41.3, 0.75);
  if (u_count > 3.5) color = cloudPass(color, sky, p, aspect, t, 0.0048, 0.24, 0.62, vec2(0.52, 0.16), 17.6, 0.55);
  if (u_count > 1.5) color = cloudPass(color, sky, p, aspect, t, 0.0062, 0.85, 0.53, vec2(0.62, 0.20), 63.1, 0.35);
  if (u_count > 4.5) color = cloudPass(color, sky, p, aspect, t, 0.0074, 0.42, 0.47, vec2(0.56, 0.18), 88.4, 0.22);
  if (u_count > 2.5) color = cloudPass(color, sky, p, aspect, t, 0.0088, 0.08, 0.38, vec2(0.72, 0.23), 29.5, 0.10);
  color = cloudPass(color, sky, p, aspect, t, 0.0102, 0.55, 0.33, vec2(0.66, 0.21), 54.2, 0.00);

  gl_FragColor = vec4(color, 1.0);
}
`;

type RgbTuple = [number, number, number];

function parseHex(value: string): RgbTuple {
  if (value.startsWith("#")) {
    const hex = value.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16) / 255,
        parseInt(hex[1] + hex[1], 16) / 255,
        parseInt(hex[2] + hex[2], 16) / 255,
      ];
    }
    return [
      parseInt(hex.slice(0, 2), 16) / 255,
      parseInt(hex.slice(2, 4), 16) / 255,
      parseInt(hex.slice(4, 6), 16) / 255,
    ];
  }
  const rgb = value.match(/[\d.]+/g);
  if (rgb && rgb.length >= 3) {
    return [Number(rgb[0]) / 255, Number(rgb[1]) / 255, Number(rgb[2]) / 255];
  }
  return [0.95, 0.95, 0.95];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const CloudShader = ({
  className,
  children,
  speed = 1,
  count = 6,
  cloudColor = "#fbf8f2",
  cloudShadowColor,
  skyTopColor = "#3876ba",
  skyMidColor,
  skyBottomColor = "#8cbfe8",
  lazy = false,
  lazyRootMargin = "800px",
  fallbackGradient,
}: CloudShaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Pre-parse color tuples once when props change (eliminates per-frame string parsing)
  const parsedColors = useMemo(() => {
    const cloud = parseHex(cloudColor);
    const skyTop = parseHex(skyTopColor);
    const skyBottom = parseHex(skyBottomColor);
    const skyMid: RgbTuple = skyMidColor
      ? parseHex(skyMidColor)
      : [
          (skyTop[0] + skyBottom[0]) * 0.5,
          (skyTop[1] + skyBottom[1]) * 0.5,
          (skyTop[2] + skyBottom[2]) * 0.5,
        ];
    const shadow = cloudShadowColor ? parseHex(cloudShadowColor) : cloud;
    return {
      cloud,
      skyTop,
      skyMid,
      skyBottom,
      shadow,
      useCustomShadow: cloudShadowColor ? 1.0 : 0.0,
      clampedCount: Math.min(6, Math.max(1, count)),
    };
  }, [cloudColor, cloudShadowColor, skyTopColor, skyMidColor, skyBottomColor, count]);

  const paramsRef = useRef({ speed, colors: parsedColors, dirty: true });
  paramsRef.current.speed = speed;
  if (paramsRef.current.colors !== parsedColors) {
    paramsRef.current.colors = parsedColors;
    paramsRef.current.dirty = true;
  }

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let destroyed = false;
    let glCleanup: (() => void) | null = null;
    let lazyObserver: IntersectionObserver | null = null;

    const initWebGL = () => {
      if (destroyed || glCleanup) return;

      const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: false,
      });
      if (!gl) return;

      const vert = compile(gl, gl.VERTEX_SHADER, VERT);
      const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      if (!vert || !frag) return;

      const program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vert);
      gl.attachShader(program, frag);
      gl.bindAttribLocation(program, 0, "a_pos");
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      const loc = {
        res: gl.getUniformLocation(program, "u_res"),
        time: gl.getUniformLocation(program, "u_time"),
        count: gl.getUniformLocation(program, "u_count"),
        cloud: gl.getUniformLocation(program, "u_cloud"),
        cloudShadow: gl.getUniformLocation(program, "u_cloudShadow"),
        useCustomShadow: gl.getUniformLocation(program, "u_useCustomShadow"),
        skyTop: gl.getUniformLocation(program, "u_skyTop"),
        skyMid: gl.getUniformLocation(program, "u_skyMid"),
        skyBottom: gl.getUniformLocation(program, "u_skyBottom"),
      };

      let frame = 0;
      let running = true;
      let inView = true;
      let isTabHidden = document.hidden;
      let lastTickTime = performance.now();
      let accumulatedTime = 0;

      const uploadStaticUniforms = () => {
        const c = paramsRef.current.colors;
        gl.uniform1f(loc.count, c.clampedCount);
        gl.uniform3f(loc.cloud, c.cloud[0], c.cloud[1], c.cloud[2]);
        gl.uniform3f(loc.cloudShadow, c.shadow[0], c.shadow[1], c.shadow[2]);
        gl.uniform1f(loc.useCustomShadow, c.useCustomShadow);
        gl.uniform3f(loc.skyTop, c.skyTop[0], c.skyTop[1], c.skyTop[2]);
        gl.uniform3f(loc.skyMid, c.skyMid[0], c.skyMid[1], c.skyMid[2]);
        gl.uniform3f(loc.skyBottom, c.skyBottom[0], c.skyBottom[1], c.skyBottom[2]);
        paramsRef.current.dirty = false;
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const w = Math.max(1, Math.floor(width * dpr));
        const h = Math.max(1, Math.floor(height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.uniform2f(loc.res, w, h);
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
      resize();
      uploadStaticUniforms();

      const drawFrame = (now: number) => {
        if (paramsRef.current.dirty) {
          uploadStaticUniforms();
        }
        const dt = Math.min(0.1, Math.max(0, (now - lastTickTime) / 1000));
        lastTickTime = now;
        if (!reduceMotion) {
          accumulatedTime += dt * paramsRef.current.speed;
        }
        gl.uniform1f(loc.time, accumulatedTime);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const shouldAnimate = () => running && !reduceMotion && !isTabHidden && (!lazy || inView);

      const scheduleNext = () => {
        if (!frame && shouldAnimate()) {
          frame = requestAnimationFrame(tick);
        }
      };

      const tick = (now: number) => {
        frame = 0;
        if (!running) return;
        drawFrame(now);
        scheduleNext();
      };

      // Draw frame 0 immediately so there is zero blank flash
      drawFrame(lastTickTime);
      canvas.style.opacity = "1";

      const handleVisibilityChange = () => {
        isTabHidden = document.hidden;
        if (!isTabHidden) {
          lastTickTime = performance.now();
          scheduleNext();
        } else if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      };
      document.addEventListener("visibilitychange", handleVisibilityChange);

      let viewportObserver: IntersectionObserver | null = null;
      if (lazy) {
        viewportObserver = new IntersectionObserver(
          (entries) => {
            inView = Boolean(entries[0]?.isIntersecting);
            if (inView) {
              lastTickTime = performance.now();
              scheduleNext();
            } else if (frame) {
              cancelAnimationFrame(frame);
              frame = 0;
            }
          },
          { threshold: 0.01 },
        );
        viewportObserver.observe(container);
      }

      scheduleNext();

      glCleanup = () => {
        running = false;
        if (frame) cancelAnimationFrame(frame);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        viewportObserver?.disconnect();
        resizeObserver.disconnect();
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      };
    };

    if (lazy) {
      lazyObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            lazyObserver?.disconnect();
            lazyObserver = null;
            initWebGL();
          }
        },
        { rootMargin: lazyRootMargin },
      );
      lazyObserver.observe(container);
    } else {
      initWebGL();
    }

    return () => {
      destroyed = true;
      lazyObserver?.disconnect();
      glCleanup?.();
    };
  }, [lazy, lazyRootMargin]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-full min-h-80 w-full overflow-hidden",
        className,
      )}
      style={fallbackGradient ? { background: fallbackGradient } : undefined}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity: 0 }}
      />
      {children ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          {children}
        </div>
      ) : null}
    </div>
  );
};
