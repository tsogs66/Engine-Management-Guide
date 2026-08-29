import { ModuleCard } from "@/components/module-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { modulesFor } from "@/data/catalog";
import { tracks } from "@/data/tracks";
import type { TrackId } from "@/lib/types";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [{ track: "second" }, { track: "chief" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const meta = tracks.find((t) => t.id === track);
  if (!meta) return {};
  return { title: `${meta.from} to ${meta.to}` };
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  if (track !== "second" && track !== "chief") notFound();
  const id = track as TrackId;
  const meta = tracks.find((t) => t.id === id);
  const modules = modulesFor(id);
  if (!meta) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <Badge className="border-brass/40 text-brass">Promotion track</Badge>
      <h1 className="mt-4 font-serif text-4xl text-foam md:text-5xl">
        {meta.from} → {meta.to}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">{meta.promise}</p>
      <div className="mt-6 grid gap-4 rounded-xl border border-white/10 bg-navy-900/50 p-5 text-sm text-mist md:grid-cols-2">
        <p>
          <span className="text-brass">Who it is for. </span>
          {meta.who}
        </p>
        <p>
          <span className="text-brass">STCW sea time. </span>
          {meta.stcw}
        </p>
        <p>
          <span className="text-brass">Company reality. </span>
          {meta.seaTime}
        </p>
        <p>
          <span className="text-brass">Pace. </span>
          {meta.weeks}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={`/tracks/${id}/modules/${modules[0].slug}`}>
          Start module 01
        </Button>
        <Button href="/roles" variant="ghost">
          See officer roles first
        </Button>
      </div>
      <h2 className="mt-12 font-serif text-2xl text-foam">Modules</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {modules.map((mod) => (
          <ModuleCard key={mod.slug} mod={mod} />
        ))}
      </div>
    </div>
  );
}
