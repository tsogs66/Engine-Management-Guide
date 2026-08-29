import { findings } from "@/data/findings";
import { regimeName } from "@/data/desk";
import { Badge } from "@/components/ui/badge";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return findings.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findings.find((f) => f.slug === slug);
  return { title: item?.title ?? "Finding" };
}

export default async function FindingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findings.find((f) => f.slug === slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <Link href="/findings" className="text-sm text-brass hover:text-brass-bright">
        ← Deficiency library
      </Link>
      <div className="mt-6 flex flex-wrap gap-2">
        <Badge className="border-alert/40 text-alert">{item.severity}</Badge>
        {item.codes.map((code) => (
          <Badge key={code} className="border-white/15 text-mist">
            {code}
          </Badge>
        ))}
      </div>
      <h1 className="mt-3 font-serif text-4xl text-foam">{item.title}</h1>
      <p className="mt-3 text-sm text-mist">
        Seen under: {item.regimes.map(regimeName).join(" · ")}
      </p>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam">Typical inspector wording</h2>
        <p className="mt-3 rounded-lg border border-white/10 bg-navy-900/50 p-4 text-mist">
          {item.typicalWording}
        </p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Why this matters</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.why}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">How it is found</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.howFound}</p>
      </section>
      <section className="mt-8 rounded-xl border border-white/10 p-5">
        <h2 className="font-serif text-xl text-brass">2nd Engineer</h2>
        <p className="mt-2 leading-relaxed text-mist">{item.secondAction}</p>
      </section>
      <section className="mt-4 rounded-xl border border-white/10 p-5">
        <h2 className="font-serif text-xl text-brass">Chief Engineer</h2>
        <p className="mt-2 leading-relaxed text-mist">{item.chiefAction}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Close-out evidence</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.closeOut}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Documents and videos</h2>
        <ul className="mt-3 space-y-3">
          {item.resources.map((res) => (
            <li key={res.url}>
              <a
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="text-brass hover:text-brass-bright"
              >
                {res.title}
              </a>
              <span className="mt-1 block text-sm text-mist">
                {res.kind} · {res.note}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
