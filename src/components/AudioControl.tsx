"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SONG_SRC = "/music/your-song.mp3";

export function AudioControl() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  async function toggle() {
    if (missing) {
      setHint(true);
      return;
    }

    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio(SONG_SRC);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.85;
      audio.addEventListener("ended", () => setPlaying(false));
      audio.addEventListener("error", () => {
        setMissing(true);
        setHint(true);
        setPlaying(false);
      });
      audioRef.current = audio;
    }

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      await audio.play();
      setPlaying(true);
      setHint(false);
    } catch {
      setMissing(true);
      setHint(true);
      setPlaying(false);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        className="pill pill-ghost px-3 text-sm"
        aria-pressed={playing}
        aria-label={playing ? "Pause the birthday song" : "Play the birthday song"}
        onClick={toggle}
      >
        {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
        <span className="hidden sm:inline">{playing ? "Pause" : "Our song"}</span>
      </button>
      {hint ? (
        <p
          role="status"
          className="fixed top-20 right-4 z-40 w-64 rounded-2xl border border-rose-100 bg-cream p-3 text-left text-xs leading-5 text-muted shadow-lg"
        >
          Add <span className="font-semibold text-ink">your-song.mp3</span> to{" "}
          <span className="font-semibold text-ink">public/music</span> when you have a
          song you are allowed to use. The surprise still works without it.
        </p>
      ) : null}
    </div>
  );
}
