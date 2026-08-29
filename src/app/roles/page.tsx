import { assignmentNote, ranks } from "@/data/roles";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Officer roles in the engine department",
};

export default function RolesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-4xl text-foam md:text-5xl">
        Who owns what in the engine department
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">{assignmentNote}</p>
      <div className="mt-10 space-y-8">
        {ranks.map((rank) => (
          <article
            key={rank.rank}
            className="rounded-2xl border border-white/10 bg-navy-900/40 p-6"
          >
            <h2 className="font-serif text-2xl text-foam">{rank.rank}</h2>
            <p className="mt-1 font-mono text-xs text-brass">{rank.stcw}</p>
            <p className="mt-3 text-sm text-mist">
              <span className="text-foam">Reports to: </span>
              {rank.reportsTo}
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-brass">
                  Typical plant
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-mist">
                  {rank.typicalPlant.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-brass">
                  Daily work
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-mist">
                  {rank.dailyWork.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-brass">
                  When inspectors board
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-mist">
                  {rank.inspectionWork.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-6 rounded-lg border border-brass/20 bg-brass/5 p-4 text-sm leading-relaxed text-foam">
              {rank.promotionGap}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
