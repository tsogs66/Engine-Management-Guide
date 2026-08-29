"use client";

import { quiz } from "@/data/quiz";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

type Filter = "all" | "second" | "chief";

export function QuizPanel() {
  const [filter, setFilter] = useState<Filter>("all");
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState(false);

  const questions = useMemo(
    () =>
      quiz.filter((q) =>
        filter === "all" ? true : q.track === filter || q.track === "both",
      ),
    [filter],
  );

  const score = questions.reduce((acc, q) => {
    return acc + (picked[q.id] === q.answer ? 1 : 0);
  }, 0);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", "Whole school"],
            ["second", "3rd → 2nd"],
            ["chief", "2nd → Chief"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setFilter(id);
              setRevealed(false);
            }}
            className={cn(
              "rounded-md border px-3 py-1.5 text-sm",
              filter === id
                ? "border-brass bg-brass text-navy-950"
                : "border-white/15 text-mist hover:border-brass/40",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <ol className="mt-8 space-y-8">
        {questions.map((q, index) => (
          <li key={q.id} className="rounded-xl border border-white/10 p-5">
            <p className="font-mono text-xs text-brass">
              Q{index + 1} · {q.track === "both" ? "both tracks" : q.track}
            </p>
            <p className="mt-2 text-foam">{q.prompt}</p>
            <div className="mt-4 space-y-2">
              {q.options.map((opt, i) => {
                const selected = picked[q.id] === i;
                const correct = revealed && i === q.answer;
                const wrong = revealed && selected && i !== q.answer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setPicked((prev) => ({ ...prev, [q.id]: i }))
                    }
                    className={cn(
                      "block w-full rounded-md border px-3 py-2 text-left text-sm",
                      selected
                        ? "border-brass bg-brass/10 text-foam"
                        : "border-white/10 text-mist hover:border-white/25",
                      correct && "border-sea bg-sea/15 text-foam",
                      wrong && "border-alert bg-alert/15 text-foam",
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {revealed ? (
              <p className="mt-4 text-sm leading-relaxed text-mist">{q.why}</p>
            ) : null}
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="rounded-md bg-brass px-4 py-2.5 text-sm font-semibold text-navy-950"
        >
          Check answers
        </button>
        <button
          type="button"
          onClick={() => {
            setPicked({});
            setRevealed(false);
          }}
          className="rounded-md border border-white/15 px-4 py-2.5 text-sm text-mist"
        >
          Reset
        </button>
        {revealed ? (
          <p className="text-sm text-foam">
            {score} / {questions.length} correct. Wrong answers are the next
            module you should re-walk.
          </p>
        ) : null}
      </div>
    </div>
  );
}
