import { chiefModules } from "@/data/modules-chief";
import { secondModules } from "@/data/modules-second";
import { courseMeta, stcwFunctions, tracks } from "@/data/tracks";
import { inspections } from "@/data/inspections";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Full syllabus",
};

export default function SyllabusPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 print:max-w-none print:text-black">
      <h1 className="font-serif text-4xl text-foam print:text-black">
        Course syllabus
      </h1>
      <p className="mt-2 font-serif text-xl text-brass print:text-neutral-700">
        {courseMeta.title}
      </p>
      <p className="mt-4 leading-relaxed text-mist print:text-neutral-800">
        {courseMeta.subtitle}. {courseMeta.audience}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-mist print:text-neutral-700">
        {courseMeta.method}
      </p>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam print:text-black">
          Entry standard
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist print:text-neutral-800">
          <li>
            Hold or be completing STCW III/1 (for the 2nd track) or already
            serve as 2nd Engineer / First Assistant (for the Chief track).
          </li>
          <li>
            Sea service toward Regulation III/2: 12 months as qualified engineer
            officer for 2nd; 36 months (or 24 with 12 as 2nd) for Chief, on
            ships of 3,000 kW or more unless a limitation applies.
          </li>
          <li>
            Company officer-matrix and tanker/gas/chemical endorsements as
            required for the next contract.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam print:text-black">
          STCW Table A-III/2 map
        </h2>
        {stcwFunctions.map((fn) => (
          <p key={fn.code} className="mt-3 text-sm text-mist print:text-neutral-800">
            <strong className="text-foam print:text-black">{fn.code} {fn.name}.</strong>{" "}
            {fn.items.join("; ")}.
          </p>
        ))}
      </section>

      {tracks.map((track) => {
        const mods = track.id === "second" ? secondModules : chiefModules;
        return (
          <section key={track.id} className="mt-12">
            <h2 className="font-serif text-2xl text-foam print:text-black">
              Track: {track.from} → {track.to}
            </h2>
            <p className="mt-2 text-sm text-mist print:text-neutral-800">{track.weeks}</p>
            <ol className="mt-5 space-y-4">
              {mods.map((mod) => (
                <li key={mod.slug}>
                  <Link
                    href={`/tracks/${track.id}/modules/${mod.slug}`}
                    className="font-medium text-foam hover:text-brass print:text-black"
                  >
                    M{String(mod.number).padStart(2, "0")} {mod.title}
                  </Link>
                  <p className="text-sm text-mist print:text-neutral-700">{mod.focus}</p>
                  <p className="mt-1 text-xs text-brass print:text-neutral-600">
                    Objectives: {mod.objectives.map((o) => o.level).join(", ")}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foam print:text-black">
          Inspection regimes taught
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-mist print:text-neutral-800">
          {inspections.map((item) => (
            <li key={item.slug}>
              {item.name} ({item.kind})
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foam print:text-black">
          Field desk
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-mist print:text-neutral-800">
          <li>Deficiency and NC library with typical wordings and close-out evidence.</li>
          <li>Checklists: universal pre-arrival, each regime, daily 2nd/Chief, takeover files.</li>
          <li>Record-keeping: ORB Part I, engine log, changeover, PMS, rest hours, PTW, SEEMP.</li>
          <li>Document packs for 2nd Engineer, Chief Engineer, and shared statutory files.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foam print:text-black">
          Assessment model
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-mist print:text-neutral-800">
          <li>Each module: know / do / lead / prove objectives plus a walk-through or written product.</li>
          <li>Track capstone: takeover file (2nd) or 30-day command file (Chief).</li>
          <li>Oral board against Table A-III/2 functions and the inspection desk.</li>
          <li>This site&apos;s self-check is formative only — it does not issue a CoC.</li>
        </ol>
      </section>

      <p className="mt-12 text-xs leading-relaxed text-mist print:text-neutral-600">
        {courseMeta.disclaimer}
      </p>
    </div>
  );
}
