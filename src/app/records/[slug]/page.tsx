import { records } from "@/data/records";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return records.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = records.find((r) => r.slug === slug);
  return { title: item?.title ?? "Record" };
}

export default async function RecordPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = records.find((r) => r.slug === slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <Link href="/records" className="text-sm text-brass hover:text-brass-bright">
        ← All record guides
      </Link>
      <h1 className="mt-6 font-serif text-4xl text-foam">{item.title}</h1>
      <dl className="mt-6 space-y-3 text-sm">
        <div>
          <dt className="text-brass">Legal hook</dt>
          <dd className="text-mist">{item.legal}</dd>
        </div>
        <div>
          <dt className="text-brass">Who writes and who signs</dt>
          <dd className="text-mist">{item.who}</dd>
        </div>
        <div>
          <dt className="text-brass">Retention</dt>
          <dd className="text-mist">{item.retention}</dd>
        </div>
      </dl>
      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam">Why inspectors open this book</h2>
        <p className="mt-3 leading-relaxed text-mist">{item.why}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">How to write it</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.howToWrite.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Sample entry (teaching only)</h2>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-navy-900 p-4 font-mono text-xs text-foam">
          {item.sampleEntry}
        </pre>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Errors that become findings</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.commonErrors.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Official texts</h2>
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
