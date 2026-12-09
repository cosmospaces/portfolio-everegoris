import React, { useEffect, useRef } from 'react';

// Compact 2D gradient/value noise for crisp sculptural topography
const fract = (x: number) => x - Math.floor(x);
const hash2 = (x: number, y: number) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453123);

const noise2D = (x: number, y: number) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
};

const fbm = (x: number, y: number) => {
  let value = 0;
  let amp = 0.54;
  let freq = 1;
  for (let i = 0; i < 3; i++) {
    value += amp * (noise2D(x * freq, y * freq) * 2 - 1);
    freq *= 2.07;
    amp *= 0.48;
  }
  return value;
};

// Ridged multifractal for knife-edge architectural crests & flowing drapery folds
const ridged = (x: number, y: number) => {
  let sum = 0;
  let amp = 0.58;
  let freq = 1;
  for (let i = 0; i < 3; i++) {
    const n = noise2D(x * freq, y * freq) * 2 - 1;
    const r = 1 - Math.sqrt(n * n + 0.012);
    sum += amp * r * r;
    freq *= 2.1;
    amp *= 0.46;
  }
  return sum;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

interface ProjectedPoint {
  sx: number;
  sy: number;
  slope: number;
  elev: number;
  depthNorm: number;
}

export const ArchitecturalHeroBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId: number | null = null;
    const startTime = performance.now();

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const scrollState = { targetY: 0, y: 0 };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointer.targetX = clamp(nx, -1, 1);
      pointer.targetY = clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleScroll = () => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      scrollState.targetY = clamp(-rect.top / Math.max(1, height), -1, 1);
    };

    // High-relief sculpted elevation at normalized surface coordinates (u in -1..1, v in 0..1)
    const sampleSurface = (u: number, v: number, t: number) => {
      // Slow fluid domain warp so folds morph & breathe organically
      const warpX = fbm(u * 1.1 + t * 0.045, v * 1.35 - t * 0.032) * 0.46;
      const warpZ = fbm(u * 1.0 - t * 0.035 + 5.7, v * 1.25 + t * 0.04) * 0.42;

      const wu = u + warpX;
      const wv = v + warpZ;

      // Sweeping diagonal ridge backbone rising prominently on the right & curving forward
      const spine = 0.22 + 0.26 * Math.sin(v * 2.4 - t * 0.14);
      const spineDist = wu - spine;
      const spineEnvelope = Math.exp(-(spineDist * spineDist) / 0.48);

      // Secondary opposing fold sweeping across lower-midground
      const altSpine = -0.32 + 0.22 * Math.cos(v * 2.1 + t * 0.11);
      const altDist = wu - altSpine;
      const altEnvelope = Math.exp(-(altDist * altDist) / 0.34) * (0.35 + 0.65 * v);

      // Sharp sculptural ridges + fluid sine harmonics
      const ridgeField = ridged(wu * 1.35 + t * 0.05, wv * 1.55 - t * 0.04);
      const harmonic =
        0.5 +
        0.32 * Math.sin(wu * 3.2 - wv * 4.1 + t * 0.24) +
        0.22 * Math.cos(wu * 2.1 + wv * 3.6 - t * 0.18);

      // Subtle dip strictly in the upper-left headline pocket, bold relief elsewhere
      const leftPocketCalm = 0.32 + 0.68 * smoothstep(-0.85, 0.35, u + v * 0.25);
      const edgeTaper = smoothstep(0.0, 0.08, v) * smoothstep(1.0, 0.94, v);

      const heightVal =
        (0.28 + spineEnvelope * 0.78 + altEnvelope * 0.48) *
        (ridgeField * 0.85 + harmonic * 0.45);

      return Math.max(0, heightVal) * leftPocketCalm * edgeTaper;
    };

    const renderFrame = (now: number) => {
      if (!width || !height) return;

      pointer.x = lerp(pointer.x, pointer.targetX, 0.05);
      pointer.y = lerp(pointer.y, pointer.targetY, 0.05);
      scrollState.y = lerp(scrollState.y, scrollState.targetY, 0.05);

      const t = prefersReducedMotion ? 13.6 : (now - startTime) * 0.001;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deep #0a0a0a canvas
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, width, height);

      const isMobile = width < 640;
      const isTablet = width >= 640 && width < 1024;

      const rowCount = isMobile ? 42 : isTablet ? 52 : 62;
      const colCount = isMobile ? 64 : isTablet ? 80 : 96;

      // Dynamic 3D perspective camera with damped pointer orbit
      const yaw = 0.28 + pointer.x * 0.11;
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);

      const pitch = 0.36 + pointer.y * 0.08 + scrollState.y * 0.06;
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);

      const focal = isMobile ? width * 1.1 : width * 0.86;
      const worldWidth = isMobile ? width * 1.85 : width * 1.62;
      const worldDepth = isMobile ? height * 1.35 : height * 1.55;
      const elevScale = isMobile ? height * 0.34 : height * 0.46;

      const originX = isMobile ? width * 0.54 : width * 0.58;
      const originY = isMobile ? height * 0.62 : height * 0.56;

      const grid: ProjectedPoint[][] = [];

      // Sample 3D mesh back-to-front with subtle torsional ribbon roll along depth
      for (let r = 0; r < rowCount; r++) {
        const v = r / (rowCount - 1);
        const rowPts: ProjectedPoint[] = [];

        const wz = lerp(worldDepth * 0.66, -worldDepth * 0.42, v);
        // Sculptural twist so the veil banks and curves organically in 3D space
        const rollAngle =
          -0.14 +
          0.16 * Math.sin(v * 2.5 - t * 0.14) +
          pointer.x * 0.04;
        const cosRoll = Math.cos(rollAngle);
        const sinRoll = Math.sin(rollAngle);

        for (let c = 0; c < colCount; c++) {
          const u = (c / (colCount - 1)) * 2 - 1;
          const rawX = u * (worldWidth * 0.56);
          const elev = sampleSurface(u, v, t);
          const rawY = -elev * elevScale + height * 0.16;

          // Apply sculptural torsional roll around Z
          const wx = rawX * cosRoll - rawY * sinRoll;
          const wy = rawX * sinRoll + rawY * cosRoll;

          // Rotate around Y (yaw) then X (pitch)
          const rx = wx * cosYaw - wz * sinYaw;
          const rz1 = wx * sinYaw + wz * cosYaw;

          const ry = wy * cosPitch - rz1 * sinPitch;
          const rz = wy * sinPitch + rz1 * cosPitch + focal * 0.9;

          const persp = focal / Math.max(90, rz);
          const sx = originX + rx * persp;
          const sy = originY + ry * persp;

          rowPts.push({ sx, sy, slope: 0, elev, depthNorm: v });
        }

        for (let c = 0; c < colCount; c++) {
          const prev = rowPts[Math.max(0, c - 1)];
          const next = rowPts[Math.min(colCount - 1, c + 1)];
          rowPts[c].slope = (prev.sy - next.sy) / Math.max(1, next.sx - prev.sx);
        }

        grid.push(rowPts);
      }

      // Draw back-to-front with sculpted volumetric shadow skirts + crisp mesh lattice
      const crossStep = isMobile ? 5 : 4;

      for (let r = 0; r < rowCount; r++) {
        const row = grid[r];
        const v = row[0]?.depthNorm ?? 0;
        const depthFade = smoothstep(0.0, 0.16, v) * smoothstep(1.0, 0.92, v);

        // Find ridge bounds to anchor subtle volumetric graphite shading beneath crests
        let minY = height;
        for (let c = 0; c < colCount; c++) {
          if (row[c].sy < minY) minY = row[c].sy;
        }

        // 1. Opaque sculpted occlusion skirt (deep charcoal glow right at crest tapering to #0a0a0a)
        ctx.beginPath();
        ctx.moveTo(row[0].sx, height + 30);
        for (let c = 0; c < colCount; c++) {
          ctx.lineTo(row[c].sx, row[c].sy);
        }
        ctx.lineTo(row[colCount - 1].sx, height + 30);
        ctx.closePath();

        const skirtGrad = ctx.createLinearGradient(0, minY, 0, Math.min(height, minY + 90));
        skirtGrad.addColorStop(0, '#141414');
        skirtGrad.addColorStop(0.45, '#0c0c0c');
        skirtGrad.addColorStop(1, '#0a0a0a');
        ctx.fillStyle = skirtGrad;
        ctx.fill();

        // 2. Flowing longitudinal wireframe meridians (bend organically with the folds)
        if (r > 0) {
          const prevRow = grid[r - 1];
          ctx.lineWidth = 0.85;
          for (let c = 0; c < colCount; c += crossStep) {
            const p0 = prevRow[c];
            const p1 = row[c];
            const u = (c / (colCount - 1)) * 2 - 1;
            const leftEase = 0.35 + 0.65 * smoothstep(-0.9, 0.15, u);
            const elevBoost = clamp((p0.elev + p1.elev) * 0.72, 0, 1);
            const weaveAlpha = (0.045 + elevBoost * 0.24) * depthFade * leftEase;

            if (weaveAlpha > 0.01) {
              const tone = Math.round(lerp(130, 225, elevBoost));
              ctx.strokeStyle = `rgba(${tone}, ${tone}, ${tone}, ${clamp(weaveAlpha, 0, 0.36)})`;
              ctx.beginPath();
              ctx.moveTo(p0.sx, p0.sy);
              ctx.lineTo(p1.sx, p1.sy);
              ctx.stroke();
            }
          }
        }

        // 3. Primary topographic contour lines with crisp silver crest highlights
        ctx.lineWidth = 1.15;
        for (let c = 0; c < colCount - 1; c++) {
          const p0 = row[c];
          const p1 = row[c + 1];

          const u = ((c + 0.5) / (colCount - 1)) * 2 - 1;
          const leftEase = 0.32 + 0.68 * smoothstep(-0.92, 0.08, u);
          const avgElev = (p0.elev + p1.elev) * 0.5;
          const avgSlope = (p0.slope + p1.slope) * 0.5;

          // Key light direction gently tracks pointer X for grazing silver highlights
          const lightBias = 0.32 + pointer.x * 0.15;
          const lightCatch = clamp(avgSlope * 0.55 + lightBias, 0, 1);

          const alpha =
            (0.065 + avgElev * 0.32 + lightCatch * avgElev * 0.38) *
            depthFade *
            leftEase;

          if (alpha > 0.01) {
            const silver = Math.round(
              lerp(150, 248, clamp(avgElev * 0.8 + lightCatch * 0.4, 0, 1))
            );
            ctx.strokeStyle = `rgba(${silver}, ${silver}, ${silver}, ${clamp(alpha, 0, 0.72)})`;
            ctx.beginPath();
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p1.sx, p1.sy);
            ctx.stroke();
          }
        }
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      if (isVisible && !document.hidden && !prefersReducedMotion) {
        renderFrame(now);
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame(performance.now());
        return;
      }
      if (rafId === null && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();
    renderFrame(performance.now());
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        renderFrame(performance.now());
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      entries => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        pointer.x = 0;
        pointer.y = 0;
        scrollState.y = 0;
        renderFrame(performance.now());
      } else {
        startLoop();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0a0a0a] select-none"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Focused readability scrim strictly behind left-aligned hero copy */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_64%_at_20%_46%,rgba(10,10,10,0.72)_0%,rgba(10,10,10,0.28)_55%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#0a0a0a] to-transparent" />
      <div className="absolute inset-x-0 top-0 h-14 bg-linear-to-b from-[#0a0a0a] to-transparent" />
    </div>
  );
};
