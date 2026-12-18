"use client";

import { useEffect, RefObject } from "react";

export class CanvasWave {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  section: HTMLElement;
  width = 0;
  height = 0;
  mouse = { x: 0, y: 0 };
  target = { x: 0, y: 0 };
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
  resizeHandler: () => void = () => {};
  mouseMoveHandler: (e: MouseEvent) => void = () => {};

  constructor(canvas: HTMLCanvasElement, section: HTMLElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.section = section;
    this.init();
  }

  init() {
    this.dpr = window.devicePixelRatio || 1;
    this.resizeCanvas();
    this.resizeHandler = () => this.resizeCanvas();
    this.mouseMoveHandler = (e: MouseEvent) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    };
    window.addEventListener("resize", this.resizeHandler);
    window.addEventListener("mousemove", this.mouseMoveHandler);
    this.animate();
  }

  resizeCanvas() {
    if (!this.section) return;
    const w = this.section.offsetWidth;
    const h = this.section.offsetHeight;
    this.canvas.style.width = w + "px";
    this.canvas.style.height = h + "px";
    this.canvas.width = w * this.dpr;
    this.canvas.height = h * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.width = w;
    this.height = h;
    this.target.x = w / 2;
    this.target.y = h / 2;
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

  animate() {
    if (this.destroyed) return;
    this.rafId = requestAnimationFrame(() => this.animate());
    this.time += this.waveSpeed;
    this.target.x += (this.mouse.x - this.target.x) * this.easeFactor;
    this.target.y += (this.mouse.y - this.target.y) * this.easeFactor;
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let x = 0; x < this.width + this.density; x += this.density) {
      for (let y = 0; y < this.height + this.density; y += this.density) {
        const dx = x - this.target.x;
        const dy = y - this.target.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const factor =
          dist < this.influenceRadius ? 1 - dist / this.influenceRadius : 0;
        const ampMod = 1 - Math.pow(factor, 2) * 0.8;
        const amp = this.baseWaveAmplitude * ampMod;
        const offsetX = Math.sin(this.time + (x + y) * this.waveFrequency) * amp;
        const offsetY = Math.cos(this.time + (x - y) * this.waveFrequency) * amp;
        const px = x + offsetX;
        const py = y + offsetY;
        const pdx = px - this.target.x;
        const pdy = py - this.target.y;
        const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

        let w = this.defaultWidth;
        let h = this.defaultHeight;
        let opacity = 0.08;
        let angle = 0;

        if (pdist < this.influenceRadius) {
          const k = 1 - pdist / this.influenceRadius;
          const k2 = Math.pow(k, 2);
          w = this.defaultWidth + this.maxExtraThickness * k2;
          h = this.defaultHeight + this.maxExtraLength * k2;
          opacity = 0.08 + 0.25 * k2;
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
          `rgba(255,255,255,${opacity})`
        );
        this.ctx.restore();
      }
    }
  }

  destroy() {
    this.destroyed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.resizeHandler);
    window.removeEventListener("mousemove", this.mouseMoveHandler);
  }
}

export function useCanvasWave(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  sectionRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const wave = new CanvasWave(canvas, section);
    const timeout = setTimeout(() => wave.resizeCanvas(), 800);
    return () => {
      clearTimeout(timeout);
      wave.destroy();
    };
  }, [canvasRef, sectionRef]);
}
