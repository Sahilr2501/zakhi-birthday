"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import type { ScratchCardContent } from "@/data/content";

const REVEAL_AT = 0.48;

type ScratchCardProps = {
  card: ScratchCardContent;
  revealed: boolean;
  onReveal: (id: string) => void;
};

export function ScratchCard({ card, revealed, onReveal }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratching = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const dprRef = useRef(1);
  const checks = useRef(0);
  const sent = useRef(revealed);

  useEffect(() => {
    sent.current = revealed;
  }, [revealed]);

  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    let cancelled = false;

    const paint = () => {
      const rect = parent.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dprRef.current = dpr;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, "#f3b4c4");
      gradient.addColorStop(0.48, "#f6d2b8");
      gradient.addColorStop(1, "#e56b8a");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);

      ctx.globalAlpha = 0.45;
      ctx.fillStyle = "#fff8ee";
      for (let i = 0; i < 28; i += 1) {
        ctx.beginPath();
        ctx.arc(
          ((i * 97) % rect.width),
          ((i * 53) % rect.height),
          1.4,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const script =
        getComputedStyle(document.documentElement).getPropertyValue("--font-dancing").trim() ||
        "cursive";
      const sans =
        getComputedStyle(document.documentElement).getPropertyValue("--font-dm").trim() ||
        "sans-serif";

      ctx.fillStyle = "#fffaf8";
      ctx.textAlign = "center";
      ctx.font = `600 12px ${sans}`;
      ctx.fillText("SCRATCH TO REVEAL", rect.width / 2, rect.height / 2 - 12);
      ctx.font = `700 32px ${script}`;
      ctx.fillText(card.cover, rect.width / 2, rect.height / 2 + 28);
    };

    const start = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      if (cancelled) return;
      requestAnimationFrame(() => {
        if (!cancelled) paint();
      });
    };

    void start();
    return () => {
      cancelled = true;
    };
  }, [card.cover, revealed]);

  function finish() {
    if (sent.current) return;
    sent.current = true;
    onReveal(card.id);
  }

  function scratchAt(x: number, y: number) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || sent.current) return;

    const dpr = dprRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 36;
    ctx.strokeStyle = "rgba(0,0,0,1)";
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.beginPath();
    if (lastPoint.current) {
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();
    lastPoint.current = { x, y };

    checks.current += 1;
    if (checks.current % 5 !== 0) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    let sampled = 0;
    for (let i = 3; i < data.length; i += 32) {
      sampled += 1;
      if (data[i] < 40) clear += 1;
    }
    if (sampled > 0 && clear / sampled >= REVEAL_AT) finish();
  }

  function pointFrom(event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }

  return (
    <article className="gift-card flex flex-col overflow-hidden">
      <div className="relative h-64">
        <div className="flex h-full items-center justify-center px-6 text-center">
          <p
            aria-hidden={!revealed}
            className="font-display text-xl leading-snug text-ink sm:text-2xl"
          >
            {card.message}
          </p>
        </div>
        {revealed ? null : (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full touch-none"
            aria-label={`Scratch card: ${card.cover}`}
            onContextMenu={(event) => event.preventDefault()}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              scratching.current = true;
              const point = pointFrom(event);
              lastPoint.current = point;
              scratchAt(point.x, point.y);
            }}
            onPointerMove={(event) => {
              if (!scratching.current) return;
              const point = pointFrom(event);
              scratchAt(point.x, point.y);
            }}
            onPointerUp={() => {
              scratching.current = false;
              lastPoint.current = null;
            }}
            onPointerCancel={() => {
              scratching.current = false;
              lastPoint.current = null;
            }}
          />
        )}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-rose-100/80 px-4 py-3">
        <p className="font-script text-2xl text-rose-700">{card.cover}</p>
        {revealed ? (
          <span className="text-xs font-semibold tracking-wide text-gold uppercase">Opened</span>
        ) : (
          <button type="button" className="text-sm font-semibold text-rose-700" onClick={finish}>
            Reveal
          </button>
        )}
      </div>
    </article>
  );
}
