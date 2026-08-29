import { checklists } from "@/data/checklists";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Checklists",
};

export default function ChecklistsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <p className="font-mono text-xs text-brass">Field desk</p>
      <h1 className="mt-2 font-serif text-4xl text-foam">Checklists</h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">
        Before, during and after. Detainable-focus items are marked. Ticks are
        stored only in this browser.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {checklists.map((list) => (
          <Link
            key={list.slug}
            href={`/checklists/${list.slug}`}
            className="rounded-xl border border-white/10 p-5 hover:border-brass/40"
          >
            <p className="font-mono text-xs uppercase text-brass">{list.kind}</p>
            <h2 className="mt-2 font-serif text-xl text-foam">{list.title}</h2>
            <p className="mt-2 text-sm text-mist">{list.summary}</p>
            <p className="mt-3 text-xs text-sea">
              {list.items.length} checks · {list.audience}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
