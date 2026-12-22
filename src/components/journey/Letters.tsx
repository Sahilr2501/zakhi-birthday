"use client";

import { letters } from "@/data/content";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { useState } from "react";

export function Letters() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const reduced = useReducedMotion();

  return (
    <div className="mx-auto max-w-2xl py-4 sm:py-8">
      <div className="text-center">
        <p className="font-script text-3xl text-rose-600">for different days</p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Open when</h1>
        <p className="mt-4 text-muted">Five envelopes. Open one when the mood fits, and close it when you are done.</p>
      </div>
      <div className="mt-8 grid gap-3">
        {letters.map((letter) => {
          const isOpen = Boolean(open[letter.id]);
          return (
            <article key={letter.id} className="gift-card overflow-hidden">
              <button
                type="button"
                className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpen((current) => ({ ...current, [letter.id]: !current[letter.id] }))
                }
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rose-50 text-rose-600">
                  <Mail size={20} aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold tracking-[0.14em] text-gold uppercase">
                    {letter.mood}
                  </span>
                  <span className="mt-1 block font-display text-2xl">{letter.title}</span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    key="body"
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.28 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 px-5 pb-5 text-sm leading-7 text-muted sm:px-6 sm:text-base">
                      {letter.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </div>
  );
}
