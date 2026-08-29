import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courseMeta, levelLegend, stcwFunctions, tracks } from "@/data/tracks";
import { inspections } from "@/data/inspections";
import { cases } from "@/data/cases";
import { secondModules } from "@/data/modules-second";
import { chiefModules } from "@/data/modules-chief";
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-brass/15">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brass/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <Badge className="border-brass/40 text-brass">
            STCW III/2 · management level · voyage-tested work
          </Badge>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight text-foam md:text-6xl">
            {courseMeta.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
            {courseMeta.subtitle}. Theory is here because you need it to decide.
            The course is built around the job you will actually be paid to do —
            and the inspector who will ask you to prove it between Rotterdam and
            Singapore.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/tracks/second">Open 3rd → 2nd track</Button>
            <Button href="/tracks/chief" variant="ghost">
              Open 2nd → Chief track
            </Button>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-mist/80">{courseMeta.audience}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <h2 className="font-serif text-3xl text-foam">Two promotion tracks</h2>
        <p className="mt-3 max-w-3xl text-mist">{courseMeta.method}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {tracks.map((track) => (
            <Link
              key={track.id}
              href={`/tracks/${track.id}`}
              className="rounded-2xl border border-white/10 bg-navy-900 p-6 shadow-card transition hover:border-brass/40"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-brass">
                {track.from} → {track.to}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-foam">{track.weeks}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{track.promise}</p>
              <p className="mt-4 text-xs text-mist/80">{track.stcw}</p>
              <p className="mt-3 text-sm text-sea">
                {track.id === "second"
                  ? `${secondModules.length} modules`
                  : `${chiefModules.length} modules`}{" "}
                · open syllabus →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-brass/15 bg-navy-900/50">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-serif text-3xl text-foam">Every objective is a verb</h2>
          <p className="mt-3 max-w-3xl text-mist">
            Knowledge that cannot be done, led, or proven on a ship is not
            management-level knowledge. Modules are written to STCW Table A-III/2
            functions, then rewritten as work.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {levelLegend.map((item) => (
              <div
                key={item.level}
                className="rounded-xl border border-white/10 bg-navy-950/60 p-4"
              >
                <Badge className={`level-${item.level}`}>{item.label}</Badge>
                <p className="mt-3 text-sm leading-relaxed text-mist">{item.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <h2 className="font-serif text-3xl text-foam">STCW functions this course covers</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {stcwFunctions.map((fn) => (
            <div key={fn.code} className="rounded-xl border border-white/10 p-5">
              <p className="font-mono text-xs text-brass">
                {fn.code} · Table A-III/2
              </p>
              <h3 className="mt-2 font-serif text-xl text-foam">{fn.name}</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-mist">
                {fn.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-brass/15 bg-navy-900/40">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl text-foam">
                Inspections you will actually meet
              </h2>
              <p className="mt-3 max-w-2xl text-mist">
                The same engine room is walked by PSC, class, flag, AMSA, USCG,
                SIRE, RightShip and CDI. Each module names who does what when
                they board.
              </p>
            </div>
            <Button href="/inspections" variant="ghost">
              Inspection desk
            </Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {inspections.map((item) => (
              <Link
                key={item.slug}
                href={`/inspections/${item.slug}`}
                className="rounded-lg border border-white/10 bg-navy-950/50 px-4 py-3 text-sm text-foam hover:border-brass/40"
              >
                <span className="block font-medium">{item.name}</span>
                <span className="mt-1 block text-xs text-mist">{item.kind}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl text-foam">Field desk</h2>
            <p className="mt-3 max-w-2xl text-mist">
              Sample deficiency wordings, detainable-focus checklists, ORB and
              logbook guides, and the document pack for 2nd and Chief.
            </p>
          </div>
          <Button href="/desk" variant="ghost">
            Open field desk
          </Button>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["/findings", "Deficiencies & NCs"],
            ["/checklists", "Checklists"],
            ["/records", "Logbooks"],
            ["/documents", "Document packs"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border border-white/10 px-4 py-3 text-sm text-foam hover:border-brass/40"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-brass/15">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl text-foam">
              Europe-to-Asia case studies
            </h2>
            <p className="mt-3 max-w-2xl text-mist">
              Composite scenarios drawn from published AMSA, USCG, Paris MoU,
              Tokyo MoU, OCIMF and RightShip patterns — written so a 2nd and a
              Chief can see their own job in the story.
            </p>
          </div>
          <Button href="/cases" variant="ghost">
            All cases
          </Button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {cases.slice(0, 4).map((item) => (
            <Link
              key={item.slug}
              href={`/cases/${item.slug}`}
              className="rounded-xl border border-white/10 p-5 hover:border-brass/40"
            >
              <p className="font-mono text-xs text-brass">
                {item.port} · {item.regime}
              </p>
              <h3 className="mt-2 font-serif text-xl text-foam">{item.title}</h3>
              <p className="mt-2 text-sm text-mist">{item.vesselType}</p>
            </Link>
          ))}
        </div>
        </div>
      </section>
    </div>
  );
}
