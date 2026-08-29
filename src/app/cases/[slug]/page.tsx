import { cases } from "@/data/cases";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = cases.find((c) => c.slug === slug);
  return { title: item?.title ?? "Case" };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = cases.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <Link href="/cases" className="text-sm text-brass hover:text-brass-bright">
        ← All cases
      </Link>
      <p className="mt-6 font-mono text-xs uppercase tracking-wider text-brass">
        {item.regime} · {item.year}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-foam">{item.title}</h1>
      <p className="mt-4 text-mist">
        {item.vesselType} · {item.flag}
        <br />
        {item.port}
      </p>
      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam">What happened</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.situation}</p>
      </section>
      <section className="mt-8 rounded-xl border border-white/10 p-5">
        <h2 className="font-serif text-xl text-brass">The 2nd Engineer&apos;s job</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.secondRole}</p>
      </section>
      <section className="mt-4 rounded-xl border border-white/10 p-5">
        <h2 className="font-serif text-xl text-brass">The Chief Engineer&apos;s job</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.chiefRole}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Outcome</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.outcome}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Takeaways</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.takeaways.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
