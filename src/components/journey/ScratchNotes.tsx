"use client";

import { ScratchCard } from "@/components/ScratchCard";
import { scratchCards } from "@/data/content";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "zakhi-birthday-scratches";

function readRevealed() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function ScratchNotes() {
  const [revealedIds, setRevealedIds] = useState<string[] | null>(null);

  useEffect(() => {
    setRevealedIds(readRevealed());
  }, []);

  const markRevealed = useCallback((id: string) => {
    setRevealedIds((current) => {
      const base = current ?? [];
      if (base.includes(id)) return base;
      const next = [...base, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const opened = revealedIds?.length ?? 0;

  return (
    <div className="py-4 sm:py-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-script text-3xl text-rose-600">six little secrets</p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Scratch a note</h1>
        <p className="mt-4 text-muted">
          Use a finger or the mouse. A card opens once about half of the foil is gone, and it
          stays open if you refresh.
        </p>
        <p className="mt-3 text-sm font-semibold tracking-wide text-gold uppercase">
          {opened} of {scratchCards.length} opened
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {revealedIds === null
          ? scratchCards.map((card) => (
              <div key={card.id} className="gift-card h-80 animate-pulse bg-white/40" />
            ))
          : scratchCards.map((card) => (
              <ScratchCard
                key={card.id}
                card={card}
                revealed={revealedIds.includes(card.id)}
                onReveal={markRevealed}
              />
            ))}
      </div>
    </div>
  );
}
