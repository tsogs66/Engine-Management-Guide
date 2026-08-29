import { cases } from "@/data/cases";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case studies",
};

export default function CasesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-4xl text-foam md:text-5xl">
        Case studies from Europe to Asia
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">
        These are instructional composites built from published inspection
        patterns — AMSA maintenance detentions, USCG QCV alerts, Paris MoU
        engine-room cleanliness, Tokyo MoU machinery findings, SIRE 2.0 human
        factors, RightShip matrix rules, class CMS practice, and flag ASI
        checklists. They are not named-ship reports.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {cases.map((item) => (
          <Link
            key={item.slug}
            href={`/cases/${item.slug}`}
            className="rounded-xl border border-white/10 bg-navy-900/50 p-5 hover:border-brass/40"
          >
            <p className="font-mono text-xs text-brass">
              {item.regime} · {item.port}
            </p>
            <h2 className="mt-2 font-serif text-2xl text-foam">{item.title}</h2>
            <p className="mt-2 text-sm text-mist">
              {item.vesselType} · {item.flag}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
