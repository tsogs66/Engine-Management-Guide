import { LiveChecklist } from "@/components/live-checklist";
import { checklists } from "@/data/checklists";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return checklists.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = checklists.find((c) => c.slug === slug);
  return { title: item?.title ?? "Checklist" };
}

export default async function ChecklistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = checklists.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <Link href="/checklists" className="text-sm text-brass hover:text-brass-bright">
        ← All checklists
      </Link>
      <p className="mt-6 font-mono text-xs uppercase text-brass">{item.kind}</p>
      <h1 className="mt-2 font-serif text-4xl text-foam">{item.title}</h1>
      <p className="mt-3 text-mist">{item.summary}</p>
      <p className="mt-2 text-sm text-mist">Audience: {item.audience}</p>
      <div className="mt-10">
        <LiveChecklist list={item} />
      </div>
    </article>
  );
}
