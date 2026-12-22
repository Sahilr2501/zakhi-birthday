"use client";

import { Heart } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const hearts = [
  { left: "6%", delay: "0s", duration: "16s", size: 14 },
  { left: "18%", delay: "4s", duration: "18s", size: 18 },
  { left: "72%", delay: "1.5s", duration: "15s", size: 12 },
  { left: "84%", delay: "6s", duration: "19s", size: 16 },
  { left: "48%", delay: "8s", duration: "17s", size: 13 },
  { left: "33%", delay: "11s", duration: "20s", size: 15 },
];

export function FloatingHearts() {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {hearts.map((heart) => (
        <Heart
          key={`${heart.left}-${heart.delay}`}
          className="heart-float absolute bottom-0 fill-rose-300/70 text-rose-300/80"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            width: heart.size,
            height: heart.size,
          }}
        />
      ))}
    </div>
  );
}
