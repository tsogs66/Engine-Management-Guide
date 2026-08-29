import Link from "next/link";
import type { Module } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function ModuleCard({ mod }: { mod: Module }) {
  return (
    <Link
      href={`/tracks/${mod.track}/modules/${mod.slug}`}
      className="group flex flex-col rounded-xl border border-white/10 bg-navy-900/70 p-5 shadow-card transition hover:border-brass/40 hover:bg-navy-800"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-brass">
          Module {String(mod.number).padStart(2, "0")}
        </span>
        <Badge className="border-white/10 text-mist">{mod.duration}</Badge>
      </div>
      <h3 className="mt-3 font-serif text-xl text-foam group-hover:text-brass-bright">
        {mod.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{mod.focus}</p>
      <p className="mt-4 text-xs uppercase tracking-wider text-sea">
        {mod.objectives.length} learning objectives →
      </p>
    </Link>
  );
}
