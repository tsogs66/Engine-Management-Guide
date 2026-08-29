import { findings } from "@/data/findings";
import { regimeName } from "@/data/desk";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Deficiency and NC library",
};

const severityLabel = {
  detainable: "Detainable",
  deficiency: "Deficiency",
  nc: "Non-conformity",
  observation: "Vetting observation",
};

export default function FindingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <p className="font-mono text-xs text-brass">Field desk</p>
      <h1 className="mt-2 font-serif text-4xl text-foam">
        Sample deficiencies and non-conformities
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-mist">
        Teaching examples built from published IMO detainable lists, Paris and
        Tokyo MoU statistics, AMSA and USCG alerts, ClassNK bulletins, and
        SIRE 2.0 / RISQ observation patterns. They are not named-ship reports.
        Open one for the typical wording, how it is found, and the 2nd and Chief
        actions.
      </p>
      <div className="mt-10 space-y-3">
        {findings.map((item) => (
          <Link
            key={item.slug}
            href={`/findings/${item.slug}`}
            className="block rounded-xl border border-white/10 p-4 hover:border-brass/40"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                className={
                  item.severity === "detainable"
                    ? "border-alert/40 text-alert"
                    : "border-white/15 text-mist"
                }
              >
                {severityLabel[item.severity]}
              </Badge>
              {item.codes[0] ? (
                <span className="font-mono text-xs text-brass">{item.codes[0]}</span>
              ) : null}
            </div>
            <h2 className="mt-2 font-serif text-xl text-foam">{item.title}</h2>
            <p className="mt-1 text-xs text-mist">
              {item.regimes.map(regimeName).join(" · ")}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
