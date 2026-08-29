import { inspections } from "@/data/inspections";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Inspection desk",
};

export default function InspectionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-4xl text-foam md:text-5xl">
        Inspection desk
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">
        One plant. Many visitors. A 2nd Engineer escorts and demonstrates. A
        Chief Engineer commands the meeting, the safe tests, and the close-out.
        Each regime now opens with detainable focus, a linked checklist, and
        sample deficiency wordings. The full library lives on the{" "}
        <Link href="/desk" className="text-brass hover:text-brass-bright">
          Field desk
        </Link>
        .
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {inspections.map((item) => (
          <Link
            key={item.slug}
            href={`/inspections/${item.slug}`}
            className="rounded-xl border border-white/10 bg-navy-900/50 p-5 hover:border-brass/40"
          >
            <p className="font-mono text-xs uppercase tracking-wide text-brass">
              {item.kind}
            </p>
            <h2 className="mt-2 font-serif text-2xl text-foam">{item.name}</h2>
            <p className="mt-2 text-sm text-mist">{item.regions.join(" · ")}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
