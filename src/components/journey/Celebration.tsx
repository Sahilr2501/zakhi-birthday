"use client";

import { celebration } from "@/data/content";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useState } from "react";

export function Celebration() {
  const [blown, setBlown] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="mx-auto max-w-xl py-6 text-center sm:py-10">
      <p className="font-script text-3xl text-rose-600">{celebration.kicker}</p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">{celebration.title}</h1>
      <p className="mt-4 text-muted">{celebration.lead}</p>

      <div className="gift-card relative mx-auto mt-8 max-w-sm overflow-hidden px-6 pt-10 pb-8">
        <div className="mb-2 flex items-end justify-center gap-8">
          {[0, 1, 2].map((candle) => (
            <div key={candle} className="flex flex-col items-center">
              <div className={blown ? "flame flame-out" : "flame"} />
              <div className="h-3 w-px bg-gold" />
              <div
                className="h-16 w-5 rounded-full"
                style={{
                  background:
                    candle === 1
                      ? "linear-gradient(#fff, #fecdd3)"
                      : "linear-gradient(#fff, #fbcfe8)",
                }}
              />
            </div>
          ))}
        </div>
        <div className="mx-auto h-8 w-56 rounded-t-[50%] bg-gradient-to-b from-rose-200 to-rose-300" />
        <div className="mx-auto h-16 w-64 rounded-b-3xl bg-gradient-to-b from-rose-300 to-rose-400 shadow-inner" />
        {blown && !reduced ? (
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-6 flex justify-center gap-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: -12 }}
            aria-hidden
          >
            <Heart className="fill-rose-400 text-rose-400" size={16} />
            <Sparkles className="text-gold" size={18} />
            <Heart className="fill-rose-300 text-rose-300" size={14} />
          </motion.div>
        ) : null}
      </div>

      {blown ? (
        <p role="status" className="mt-6 font-display text-2xl text-rose-700">
          {celebration.confirmed}
        </p>
      ) : null}

      <button
        type="button"
        className="pill pill-primary mt-6"
        onClick={() => setBlown((current) => !current)}
      >
        {blown ? celebration.again : celebration.blow}
      </button>
    </div>
  );
}
