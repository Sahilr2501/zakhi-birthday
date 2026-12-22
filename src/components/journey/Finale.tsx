
import { finale } from "@/data/content";

export function Finale({ onReplay }: { onReplay: () => void }) {
  return (
    <div className="mx-auto max-w-2xl py-4 sm:py-8">
      <div className="text-center">
        <p className="font-script text-3xl text-rose-600">
          {finale.kicker}
        </p>

        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
          {finale.title}
        </h1>
      </div>

      <article className="gift-card mt-8 px-6 py-8 sm:px-10">
        <div className="space-y-4 text-base leading-8">
          {finale.paragraphs.map((paragraph, index) => (
            <p key={`finale-paragraph-${index}`}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 border-t border-rose-100 pt-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            With love
          </p>

          <p className="font-script text-5xl text-rose-700">
            {finale.signature}
          </p>
        </div>
      </article>

      <div className="mt-6 text-center">
        <button
          type="button"
          className="pill pill-ghost"
          onClick={onReplay}
        >
          {finale.replay}
        </button>
      </div>
    </div>
  );
}
