"use client";

import { useEffect, useRef, useState } from "react";
import { FORMS, STAGE_H, STAGE_W, dynTargets, type SwarmForm, type Target } from "./shapes";

const N = 5000;
const SWITCH_MS = 8000;
const LOCK_MS = 9000;

type Agent = { x: number; y: number; vx: number; vy: number };

type SwarmCanvasProps = {
  /** Classes sizing the canvas; defaults to the hero band. */
  canvasClassName?: string;
  /** Show the shape picker buttons. */
  controls?: boolean;
  /** Shape shown first. */
  initialForm?: SwarmForm;
};

export function SwarmCanvas({
  canvasClassName = "block h-[clamp(300px,46vh,560px)] w-full",
  controls = true,
  initialForm = "ai",
}: SwarmCanvasProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [form, setForm] = useState<SwarmForm>(initialForm);

  // Mutable animation state, kept out of React renders.
  const formRef = useRef<SwarmForm>(initialForm);
  const lockRef = useRef(false);
  const lastSwitchRef = useRef(0);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    formRef.current = form;
  }, [form]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const agents: Agent[] = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      vx: 0,
      vy: 0,
    }));
    const targets: Target[] = [];
    let visible = true;
    let raf = 0;
    lastSwitchRef.current = performance.now();

    // Match the drawing surface to the element's rendered size at device resolution
    // (full-bleed and crisp on HiDPI screens).
    let dpr = 1;
    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        ctx.fillStyle = "#0e0f12";
        ctx.fillRect(0, 0, w, h);
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (visible = e.isIntersecting)),
      { rootMargin: "200px" },
    );
    io.observe(canvas);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const t = now / 1000;
      const W = canvas.width;
      const H = canvas.height;

      if (!lockRef.current && now - lastSwitchRef.current > SWITCH_MS) {
        lastSwitchRef.current = now;
        const next = FORMS[(FORMS.indexOf(formRef.current) + 1) % FORMS.length];
        formRef.current = next;
        setForm(next);
      }

      // Keep the shapes at their native size in CSS pixels (shrink only on small screens).
      const k = Math.min(1, canvas.clientWidth / STAGE_W, canvas.clientHeight / STAGE_H) * dpr;
      const T = dynTargets(formRef.current, t, W, H, N, k, targets);
      ctx.fillStyle = "rgba(14,15,18,.45)";
      ctx.fillRect(0, 0, W, H);

      const m = mouseRef.current;
      const dot = 1.8 * dpr;
      const radius = 90 * dpr;
      for (let i = 0; i < N; i++) {
        const a = agents[i];
        const tg = T[i];
        if (reduced) {
          a.x = tg[0];
          a.y = tg[1];
        } else {
          a.vx += (tg[0] - a.x) * 0.07 + Math.sin(t * 1.7 + i) * 0.04;
          a.vy += (tg[1] - a.y) * 0.07 + Math.cos(t * 1.3 + i * 0.7) * 0.04;
          if (m) {
            const dx = a.x - m.x;
            const dy = a.y - m.y;
            const d = Math.hypot(dx, dy);
            if (d < radius && d > 0) {
              a.vx += (dx / d) * (radius - d) * 0.06;
              a.vy += (dy / d) * (radius - d) * 0.06;
            }
          }
          a.vx *= 0.76;
          a.vy *= 0.76;
          a.x += a.vx;
          a.y += a.vy;
        }
        ctx.globalAlpha = tg[3];
        ctx.fillStyle = tg[2];
        ctx.fillRect(a.x, a.y, dot, dot);
      }
      ctx.globalAlpha = 1;
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const pick = (f: SwarmForm) => {
    lockRef.current = true;
    lastSwitchRef.current = performance.now();
    formRef.current = f;
    setForm(f);
    window.setTimeout(() => {
      lockRef.current = false;
    }, LOCK_MS);
  };

  const onMove = (ev: React.MouseEvent<HTMLCanvasElement>) => {
    const c = ev.currentTarget;
    const r = c.getBoundingClientRect();
    mouseRef.current = {
      x: ((ev.clientX - r.left) * c.width) / r.width,
      y: ((ev.clientY - r.top) * c.height) / r.height,
    };
  };

  return (
    <div className="relative w-full">
      <canvas
        ref={canvasRef}
        onMouseMove={onMove}
        onMouseLeave={() => (mouseRef.current = null)}
        className={canvasClassName}
        aria-hidden
      />
      {controls && (
      <div className="absolute inset-x-0 bottom-4">
        <div className="mx-auto flex max-w-[1200px] gap-[6px] px-6 font-mono text-[11px] uppercase tracking-[.04em] sm:px-10">
          {FORMS.map((f) => {
            const active = form === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => pick(f)}
                className={
                  "border px-[10px] py-[6px] font-mono text-[11px] uppercase tracking-[.04em] transition-colors " +
                  (active
                    ? "border-paper bg-paper text-ink"
                    : "border-line bg-transparent text-paper hover:border-paper hover:text-paper")
                }
              >
                {f === "ai" ? "AI" : f}
              </button>
            );
          })}
        </div>
      </div>
      )}
    </div>
  );
}
