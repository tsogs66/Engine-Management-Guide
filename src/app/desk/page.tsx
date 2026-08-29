import { imoDetainableEngine } from "@/data/desk";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Field desk",
};

const cards = [
  {
    href: "/findings",
    title: "Deficiency and NC library",
    body: "Sample wordings, why they detain, and what the 2nd and Chief do — drawn from IMO PSC procedures, Paris/Tokyo statistics, AMSA, USCG, SIRE and RISQ.",
  },
  {
    href: "/checklists",
    title: "Inspection and engine-room checklists",
    body: "Before / during / after lists for every regime in this course, plus daily lists and takeover files for 2nd and Chief. Ticks stay on this device.",
  },
  {
    href: "/records",
    title: "Logbooks and record-keeping",
    body: "ORB Part I (MEPC.1/Circ.736), engine log, changeover, PMS, rest hours, permits, SEEMP — with sample entries and common errors.",
  },
  {
    href: "/documents",
    title: "Document packs by rank",
    body: "Ship files, office files and what to have in your hand for 2nd Engineer and Chief Engineer.",
  },
];

export default function DeskPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-4xl text-foam md:text-5xl">Field desk</h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">
        Findings, checklists, records and the document pack for the rank you are
        taking. Open a topic for the full explanation and the official document
        or video it was written from.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-xl border border-white/10 bg-navy-900/50 p-5 hover:border-brass/40"
          >
            <h2 className="font-serif text-2xl text-foam">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-mist">{card.body}</p>
          </Link>
        ))}
      </div>
      <section className="mt-14 rounded-2xl border border-alert/30 bg-alert/5 p-6">
        <h2 className="font-serif text-2xl text-foam">
          IMO example detainable items — engine department
        </h2>
        <p className="mt-3 text-sm text-mist">
          From Procedures for Port State Control (Res. A.1185(33); superseded
          in 2026 by A.1206(34) with the same machinery logic). The list is not
          exhaustive. Professional judgement still decides detention.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-mist">
          {imoDetainableEngine.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-6">
          <a
            href="https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1185%2833%29.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-md border border-brass/30 px-4 py-2.5 text-sm text-foam hover:border-brass"
          >
            Open A.1185(33) PDF
          </a>
        </div>
      </section>
    </div>
  );
}
