"use client";

import { AudioControl } from "@/components/AudioControl";
import { FloatingHearts } from "@/components/FloatingHearts";
import { Celebration } from "@/components/journey/Celebration";
import { Countdown } from "@/components/journey/Countdown";
import { Finale } from "@/components/journey/Finale";
import { Letters } from "@/components/journey/Letters";
import { Memories } from "@/components/journey/Memories";
import { Quiz } from "@/components/journey/Quiz";
import { ScratchNotes } from "@/components/journey/ScratchNotes";
import { Welcome } from "@/components/journey/Welcome";
import { journey, site, type SectionId } from "@/data/content";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

function SectionView({ id, onEnter, onReplay }: { id: SectionId; onEnter: () => void; onReplay: () => void }) {
  switch (id) {
    case "welcome":
      return <Welcome onEnter={onEnter} />;
    case "countdown":
      return <Countdown />;
    case "celebration":
      return <Celebration />;
    case "scratch":
      return <ScratchNotes />;
    case "memories":
      return <Memories />;
    case "quiz":
      return <Quiz />;
    case "letters":
      return <Letters />;
    case "finale":
      return <Finale onReplay={onReplay} />;
  }
}

export function Experience() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const section = journey[index];
  const atStart = index === 0;
  const atEnd = index === journey.length - 1;

  function go(next: number) {
    setIndex(Math.min(journey.length - 1, Math.max(0, next)));
  }

  return (
    <div className="relative min-h-dvh pb-28">
      <FloatingHearts />
      <header className="sticky top-0 z-30 border-b border-white/50 bg-blush/75 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="font-script text-2xl leading-none text-rose-700">{site.recipient}</p>
            <p className="text-xs tracking-wide text-muted">
              {site.celebrationLabel} · from {site.sender}
            </p>
          </div>
          <AudioControl />
        </div>
        <div className="mx-auto w-full max-w-5xl px-4 pb-3 sm:px-6">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold tracking-wide text-muted uppercase">
            <span>
              {section.label} · {index + 1} of {journey.length}
            </span>
          </div>
          <div className="mb-3 h-1 overflow-hidden rounded-full bg-rose-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-300 to-rose-500"
              style={{ width: `${((index + 1) / journey.length) * 100}%` }}
            />
          </div>
          <nav aria-label="Sections" className="flex gap-2 overflow-x-auto pb-1">
            {journey.map((item, itemIndex) => {
              const current = itemIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={current ? "step" : undefined}
                  onClick={() => go(itemIndex)}
                  className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold ${
                    current ? "bg-rose-600 text-white" : "bg-white/70 text-ink"
                  }`}
                >
                  <span className="sm:hidden">{itemIndex + 1}</span>
                  <span className="hidden sm:inline">{item.short}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={section.id}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
          >
            <SectionView id={section.id} onEnter={() => go(index + 1)} onReplay={() => go(0)} />
          </motion.div>
        </AnimatePresence>
      </main>

      <nav
        aria-label="Section direction"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-rose-100/80 bg-cream/85 backdrop-blur-md"
      >
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
          <button
            type="button"
            className="pill pill-ghost disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => go(index - 1)}
            disabled={atStart}
          >
            <ChevronLeft size={18} aria-hidden />
            Previous
          </button>
          <p className="hidden text-sm text-muted sm:block">{section.label}</p>
          <button
            type="button"
            className="pill pill-primary disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => go(index + 1)}
            disabled={atEnd}
          >
            Next
            <ChevronRight size={18} aria-hidden />
          </button>
        </div>
      </nav>
    </div>
  );
}
