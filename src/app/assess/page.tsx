import { QuizPanel } from "@/components/quiz-panel";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Self-check",
};

export default function AssessPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-4xl text-foam">Objective self-check</h1>
      <p className="mt-4 text-lg text-mist">
        These questions are not a CoC exam. They test whether you can choose
        the action a 2nd or a Chief would take when AMSA, USCG, a SIRE
        inspector or a class surveyor is already on the stair.
      </p>
      <div className="mt-10">
        <QuizPanel />
      </div>
    </div>
  );
}
