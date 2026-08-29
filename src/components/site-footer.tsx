import { courseMeta } from "@/data/tracks";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-brass/15 bg-navy-900">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <p className="font-serif text-lg text-foam">Engine Room Command School</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mist">
          {courseMeta.disclaimer}
        </p>
        <p className="mt-4 text-xs text-mist/70">
          Built for serving marine engineers. Always verify against the current IMO
          instruments, your flag Administration, class rules, and company SMS.
        </p>
        <p className="mt-3 text-sm text-mist">
          <Link href="/desk" className="text-brass hover:text-brass-bright">
            Field desk
          </Link>
          {" · "}
          <Link href="/findings" className="text-brass hover:text-brass-bright">
            Findings
          </Link>
          {" · "}
          <Link href="/checklists" className="text-brass hover:text-brass-bright">
            Checklists
          </Link>
          {" · "}
          <Link href="/records" className="text-brass hover:text-brass-bright">
            Records
          </Link>
          {" · "}
          <Link href="/sources" className="text-brass hover:text-brass-bright">
            Sources
          </Link>
        </p>
      </div>
    </footer>
  );
}
