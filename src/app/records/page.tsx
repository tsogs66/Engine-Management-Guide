import { records } from "@/data/records";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Logbooks and records",
};

export default function RecordsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <p className="font-mono text-xs text-brass">Field desk</p>
      <h1 className="mt-2 font-serif text-4xl text-foam">
        Logbooks and essential record-keeping
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">
        How to write the book so it can be shown. Each guide has the legal hook,
        who signs, retention, a sample entry, the errors that detain, and the
        official circular or page it comes from.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {records.map((item) => (
          <Link
            key={item.slug}
            href={`/records/${item.slug}`}
            className="rounded-xl border border-white/10 p-5 hover:border-brass/40"
          >
            <h2 className="font-serif text-xl text-foam">{item.title}</h2>
            <p className="mt-2 text-sm text-mist">{item.who}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
