"use client";

import { welcome } from "@/data/content";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

export function Welcome({ onEnter }: { onEnter: () => void }) {
  const reduced = useReducedMotion();

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-2 py-10 text-center sm:py-16">
      <p className="font-script text-4xl text-rose-600">{welcome.kicker}</p>
      <motion.div
        className="my-6 grid h-24 w-24 place-items-center rounded-full bg-white/70 shadow-[0_12px_40px_rgba(225,29,72,0.18)]"
        animate={reduced ? undefined : { scale: [1, 1.06, 1] }}
        transition={reduced ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart className="fill-rose-500 text-rose-500" size={48} aria-hidden />
      </motion.div>
      <h1 className="font-display text-6xl text-ink sm:text-7xl">{welcome.title}</h1>
      <p className="mt-3 font-script text-3xl text-gold">{welcome.from}</p>
      <p className="mt-6 max-w-md text-base leading-7 text-muted">{welcome.intro}</p>
      <button type="button" className="pill pill-primary mt-8" onClick={onEnter}>
        {welcome.enter}
      </button>
    </div>
  );
}
