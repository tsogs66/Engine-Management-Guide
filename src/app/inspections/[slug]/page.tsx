import { inspections } from "@/data/inspections";
import { checklistsForRegime } from "@/data/checklists";
import { findingsForRegime } from "@/data/findings";
import { Badge } from "@/components/ui/badge";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return inspections.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = inspections.find((i) => i.slug === slug);
  return { title: item?.name ?? "Inspection" };
}

export default async function InspectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = inspections.find((i) => i.slug === slug);
  if (!item) notFound();
  const relatedFindings = findingsForRegime(item.slug);
  const relatedLists = checklistsForRegime(item.slug);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <Link href="/inspections" className="text-sm text-brass hover:text-brass-bright">
        ← Inspection desk
      </Link>
      <p className="mt-6 font-mono text-xs uppercase tracking-wider text-brass">
        {item.kind}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-foam">{item.name}</h1>
      <p className="mt-3 text-sm text-mist">{item.regions.join(" · ")}</p>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam">Who boards</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.whoBoards}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">What they want</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.whatTheyWant}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Engine-room focus</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.engineFocus.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Officer jobs on the day</h2>
        <div className="mt-4 space-y-3">
          {item.officerRoles.map((role) => (
            <div key={role.rank} className="rounded-lg border border-white/10 p-4">
              <p className="font-medium text-foam">{role.rank}</p>
              <p className="mt-1 text-sm text-mist">{role.duty}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">What becomes a detention or a lost fixture</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.detainable.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Prepare like this</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.prepare.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam">Checklists for this inspection</h2>
        <ul className="mt-3 space-y-2">
          {relatedLists.map((list) => (
            <li key={list.slug}>
              <Link
                href={`/checklists/${list.slug}`}
                className="text-brass hover:text-brass-bright"
              >
                {list.title}
              </Link>
              <span className="block text-sm text-mist">{list.items.length} checks</span>
            </li>
          ))}
        </ul>
      </section>

      {relatedFindings.length ? (
        <section className="mt-10">
          <h2 className="font-serif text-2xl text-foam">
            Sample deficiencies and NCs seen here
          </h2>
          <div className="mt-4 space-y-3">
            {relatedFindings.map((finding) => (
              <Link
                key={finding.slug}
                href={`/findings/${finding.slug}`}
                className="block rounded-lg border border-white/10 p-4 hover:border-brass/40"
              >
                <Badge className="border-alert/30 text-alert">{finding.severity}</Badge>
                <p className="mt-2 text-foam">{finding.title}</p>
                <p className="mt-1 text-sm text-mist">{finding.typicalWording}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Sources used for this desk</h2>
        <ul className="mt-3 space-y-3">
          {item.sources.map((src) => (
            <li key={src.title} className="text-sm">
              <span className="text-foam">{src.title}. </span>
              <span className="text-mist">{src.note}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
