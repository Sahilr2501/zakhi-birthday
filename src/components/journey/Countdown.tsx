"use client";

import { countdownCopy } from "@/data/content";
import { getCountdown, type CountdownParts } from "@/lib/countdown";
import { useEffect, useState } from "react";

const empty: CountdownParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  complete: false,
};

export function Countdown() {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const tick = () => setParts(getCountdown(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const shown = parts ?? empty;
  const ready = parts !== null;

  return (
    <div className="mx-auto max-w-3xl py-6 text-center sm:py-10">
      <p className="font-script text-3xl text-rose-600">
        {shown.complete ? countdownCopy.completeKicker : countdownCopy.kicker}
      </p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
        {shown.complete ? countdownCopy.completeTitle : countdownCopy.title}
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-muted">
        {shown.complete ? countdownCopy.completeLead : countdownCopy.lead}
      </p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {countdownCopy.units.map((unit) => (
          <div key={unit.key} className="gift-card px-3 py-5">
            <p className="font-display text-4xl tabular-nums sm:text-5xl">
              {ready
                ? unit.key === "days"
                  ? String(shown.days)
                  : String(shown[unit.key]).padStart(2, "0")
                : "--"}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
              {unit.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
