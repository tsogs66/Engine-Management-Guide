import { documentPacks } from "@/data/documents";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Document packs",
};

export default function DocumentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <p className="font-mono text-xs text-brass">Field desk</p>
      <h1 className="mt-2 font-serif text-4xl text-foam">
        Document packs for the rank you are taking
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">
        Ship files, office files, and what to have in your hand. The 2nd pack
        is the plant. The Chief pack is the plant plus command evidence.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {documentPacks.map((pack) => (
          <Link
            key={pack.slug}
            href={`/documents/${pack.slug}`}
            className="rounded-xl border border-white/10 p-5 hover:border-brass/40"
          >
            <p className="font-mono text-xs uppercase text-brass">{pack.rank}</p>
            <h2 className="mt-2 font-serif text-xl text-foam">{pack.title}</h2>
            <p className="mt-2 text-sm text-mist">{pack.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
