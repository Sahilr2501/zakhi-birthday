import { memories } from "@/data/content";
import Image from "next/image";

export function Memories() {
  return (
    <div className="py-4 sm:py-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-script text-3xl text-rose-600">our scrapbook</p>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-rose-900 sm:text-5xl">
          Memories from our journey
        </h2>
        <p className="mt-4 text-lg text-muted">
          A collection of moments that have defined our journey together, captured in photographs and memories.
        </p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {memories.map((memory, index) => (
          <figure key={memory.id} className="gift-card overflow-hidden p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-rose-50">
              <Image
                src={memory.src}
                alt={memory.alt}
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover"
                unoptimized={memory.placeholder}
              />
              {memory.placeholder ? (
                <span className="absolute top-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-rose-700 uppercase">
                  Photo {index + 1}
                </span>
              ) : null}
            </div>
            <figcaption className="px-2 pt-4 pb-2">
              <p className="font-display text-2xl">{memory.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{memory.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
