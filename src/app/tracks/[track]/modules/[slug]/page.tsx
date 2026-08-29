import { ObjectiveList } from "@/components/objective";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { findModule, modulesFor } from "@/data/catalog";
import type { TrackId } from "@/lib/types";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  const tracks: TrackId[] = ["second", "chief"];
  return tracks.flatMap((track) =>
    modulesFor(track).map((mod) => ({ track, slug: mod.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string; slug: string }>;
}) {
  const { track, slug } = await params;
  if (track !== "second" && track !== "chief") return {};
  const mod = findModule(track, slug);
  return { title: mod ? `M${mod.number} ${mod.title}` : "Module" };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ track: string; slug: string }>;
}) {
  const { track, slug } = await params;
  if (track !== "second" && track !== "chief") notFound();
  const mod = findModule(track, slug);
  if (!mod) notFound();

  const list = modulesFor(track);
  const index = list.findIndex((m) => m.slug === slug);
  const prev = index > 0 ? list[index - 1] : null;
  const next = index < list.length - 1 ? list[index + 1] : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <Link
        href={`/tracks/${track}`}
        className="text-sm text-brass hover:text-brass-bright"
      >
        ← Back to track
      </Link>
      <p className="mt-6 font-mono text-xs uppercase tracking-wider text-brass">
        Module {String(mod.number).padStart(2, "0")} · {mod.duration}
      </p>
      <h1 className="mt-2 font-serif text-4xl leading-tight text-foam">
        {mod.title}
      </h1>
      <p className="mt-4 text-lg text-mist">{mod.focus}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {mod.stcwFunctions.map((fn) => (
          <Badge key={fn} className="border-white/15 text-mist">
            STCW {fn}
          </Badge>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam">Learning objectives</h2>
        <p className="mb-4 mt-2 text-sm text-mist">
          You have finished this module when you can do every line below on the
          ship or in a assessed walk-through.
        </p>
        <ObjectiveList objectives={mod.objectives} />
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foam">Theory you need in order to decide</h2>
        {mod.theory.map((block) => (
          <div key={block.heading} className="mt-6">
            <h3 className="font-serif text-xl text-brass">{block.heading}</h3>
            <p className="mt-2 leading-relaxed text-mist">{block.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foam">The actual work</h2>
        <div className="mt-5 space-y-4">
          {mod.actualWork.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-navy-900/50 p-4"
            >
              <h3 className="font-medium text-foam">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foam">Ships and trades</h2>
        <div className="mt-5 space-y-4">
          {mod.examples.map((ex) => (
            <div key={ex.vessel + ex.trade} className="border-l-2 border-brass/50 pl-4">
              <p className="font-mono text-xs text-brass">
                {ex.vessel} · {ex.region}
              </p>
              <p className="mt-1 text-sm text-foam">{ex.trade}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{ex.lesson}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-brass/25 bg-brass/5 p-5">
        <h2 className="font-serif text-2xl text-foam">When an inspector boards</h2>
        <p className="mt-3 leading-relaxed text-mist">{mod.inspectionAngle}</p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foam">How this module is assessed</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-mist">
          {mod.assessment.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <nav className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
        {prev ? (
          <Button href={`/tracks/${track}/modules/${prev.slug}`} variant="ghost">
            ← M{String(prev.number).padStart(2, "0")}
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button href={`/tracks/${track}/modules/${next.slug}`}>
            Next: M{String(next.number).padStart(2, "0")} →
          </Button>
        ) : (
          <Button href="/assess">Self-check →</Button>
        )}
      </nav>
    </article>
  );
}
