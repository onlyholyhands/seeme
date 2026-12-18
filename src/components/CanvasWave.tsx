"use client";

import { useEffect, useRef } from "react";

class CanvasWave {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width = 0;
  height = 0;
  mouse = { x: -1000, y: -1000 };
  target = { x: -1000, y: -1000 };
  time = 0;
  density = 35;
  defaultWidth = 2;
  defaultHeight = 2;
  maxExtraLength = 4;
  maxExtraThickness = 5;
  influenceRadius = 250;
  easeFactor = 0.08;
  waveSpeed = 0.02;
  baseWaveAmplitude = 8;
  waveFrequency = 0.02;
  destroyed = false;
  dpr = 1;
  rafId = 0;
  reducedMotion = false;
  resizeHandler: () => void = () => {};
  mouseMoveHandler: (e: MouseEvent) => void = () => {};

  constructor(canvas: HTMLCanvasElement, reducedMotion: boolean) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.reducedMotion = reducedMotion;
    this.init();
  }

  init() {
    this.dpr = window.devicePixelRatio || 1;
    this.resizeCanvas();
    this.resizeHandler = () => this.resizeCanvas();
    this.mouseMoveHandler = (e: MouseEvent) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    };
    window.addEventListener("resize", this.resizeHandler);
    if (!this.reducedMotion) {
      window.addEventListener("mousemove", this.mouseMoveHandler);
      this.animate();
    } else {
      this.drawFrame();
    }
  }

  resizeCanvas() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.canvas.width = w * this.dpr;
    this.canvas.height = h * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.width = w;
    this.height = h;
    if (this.target.x < 0) {
      this.target.x = w / 2;
      this.target.y = h / 2;
      this.mouse.x = w / 2;
      this.mouse.y = h / 2;
    }
    if (this.reducedMotion) {
      this.drawFrame();
    }
  }

  drawRoundedRect(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string
  ) {
    this.ctx.beginPath();
    if (this.ctx.roundRect) {
      this.ctx.roundRect(x, y, w, h, r);
    } else {
      this.ctx.rect(x, y, w, h);
    }
    this.ctx.fillStyle = fill;
    this.ctx.fill();
  }

  drawFrame() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let x = 0; x < this.width + this.density; x += this.density) {
      for (let y = 0; y < this.height + this.density; y += this.density) {
        const dx = x - this.target.x;
        const dy = y - this.target.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const factor =
          dist < this.influenceRadius ? 1 - dist / this.influenceRadius : 0;
        const ampMod = 1 - Math.pow(factor, 2) * 0.8;
        const amp = this.reducedMotion ? 0 : this.baseWaveAmplitude * ampMod;
        const offsetX = Math.sin(this.time + (x + y) * this.waveFrequency) * amp;
        const offsetY = Math.cos(this.time + (x - y) * this.waveFrequency) * amp;
        const px = x + offsetX;
        const py = y + offsetY;
        const pdx = px - this.target.x;
        const pdy = py - this.target.y;
        const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

        let w = this.defaultWidth;
        let h = this.defaultHeight;
        let opacity = 0.12;
        let angle = 0;

        if (!this.reducedMotion && pdist < this.influenceRadius) {
          const k = 1 - pdist / this.influenceRadius;
          const k2 = Math.pow(k, 2);
          w = this.defaultWidth + this.maxExtraThickness * k2;
          h = this.defaultHeight + this.maxExtraLength * k2;
          opacity = 0.12 + 0.34 * k2;
          angle = Math.atan2(pdy, pdx) + Math.PI / 2;
        }

        this.ctx.save();
        this.ctx.translate(px, py);
        this.ctx.rotate(angle);
        this.drawRoundedRect(
          -w / 2,
          -h / 2,
          w,
          h,
          w / 2,
          `rgba(35, 83, 52, ${opacity})`
        );
        this.ctx.restore();
      }
    }
  }

  animate() {
    if (this.destroyed) return;
    this.rafId = requestAnimationFrame(() => this.animate());
    this.time += this.waveSpeed;
    this.target.x += (this.mouse.x - this.target.x) * this.easeFactor;
    this.target.y += (this.mouse.y - this.target.y) * this.easeFactor;
    this.drawFrame();
  }

  destroy() {
    this.destroyed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.resizeHandler);
    window.removeEventListener("mousemove", this.mouseMoveHandler);
  }
}

export function InteractiveDotBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const wave = new CanvasWave(canvas, reducedMotion);
    return () => wave.destroy();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
