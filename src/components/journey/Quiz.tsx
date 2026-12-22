"use client";

import { quiz } from "@/data/content";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

export function Quiz() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const question = quiz.questions[step];

  function replay() {
    setStep(0);
    setPicked(null);
    setDone(false);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <p className="font-script text-3xl text-rose-600">that is the whole quiz</p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">{quiz.doneTitle}</h1>
        <p className="mt-4 text-muted">{quiz.doneBody}</p>
        <button type="button" className="pill pill-primary mt-8" onClick={replay}>
          <RotateCcw size={16} aria-hidden />
          {quiz.replay}
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl py-6 sm:py-10">
      <div className="text-center">
        <p className="font-script text-3xl text-rose-600">{quiz.kicker}</p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">{quiz.title}</h1>
        <p className="mt-3 text-sm font-semibold tracking-wide text-gold uppercase">
          Question {step + 1} of {quiz.questions.length}
        </p>
      </div>
      <div className="gift-card mt-8 p-5 sm:p-7">
        <h2 className="font-display text-2xl leading-snug sm:text-3xl">{question.prompt}</h2>
        <div className="mt-5 grid gap-3" role="listbox" aria-label={question.prompt}>
          {question.options.map((option) => {
            const selected = picked === option.id;
            const showAnswer = picked !== null;
            const isAnswer = option.id === question.answerId;
            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={selected}
                disabled={picked !== null}
                onClick={() => setPicked(option.id)}
                className={`rounded-2xl border px-4 py-3 text-left text-sm leading-6 transition disabled:cursor-default sm:text-base ${
                  showAnswer && isAnswer
                    ? "border-rose-300 bg-rose-50"
                    : selected
                      ? "border-gold bg-amber-50"
                      : "border-rose-100 bg-white/70 hover:border-rose-200"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        {picked ? (
          <div className="mt-5">
            <p role="status" className="text-sm leading-6 text-muted">
              {question.response}
            </p>
            <button
              type="button"
              className="pill pill-primary mt-4"
              onClick={() => {
                if (step === quiz.questions.length - 1) {
                  setDone(true);
                  return;
                }
                setStep((current) => current + 1);
                setPicked(null);
              }}
            >
              {step === quiz.questions.length - 1 ? quiz.finish : quiz.next}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
