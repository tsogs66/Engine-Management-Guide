import { documentPacks } from "@/data/documents";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return documentPacks.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = documentPacks.find((d) => d.slug === slug);
  return { title: item?.title ?? "Documents" };
}

export default async function DocumentPackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = documentPacks.find((d) => d.slug === slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <Link href="/documents" className="text-sm text-brass hover:text-brass-bright">
        ← All packs
      </Link>
      <h1 className="mt-6 font-serif text-4xl text-foam">{item.title}</h1>
      <p className="mt-4 text-lg text-mist">{item.summary}</p>
      <section className="mt-10">
        <h2 className="font-serif text-2xl text-foam">On the ship</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.shipDocs.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">Office / personal file</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.officeDocs.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-foam">In your hand when they board</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-mist">
          {item.readyInHand.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
