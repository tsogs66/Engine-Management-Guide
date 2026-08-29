"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/tracks/second", label: "3rd → 2nd" },
  { href: "/tracks/chief", label: "2nd → Chief" },
  { href: "/roles", label: "Officer roles" },
  { href: "/inspections", label: "Inspections" },
  { href: "/desk", label: "Field desk" },
  { href: "/cases", label: "Case studies" },
  { href: "/assess", label: "Self-check" },
  { href: "/syllabus", label: "Full syllabus" },
  { href: "/sources", label: "Sources" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brass/15 bg-navy-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-foam">
          <Compass className="h-5 w-5 text-brass" />
          <span className="font-serif text-lg tracking-tight">
            Engine Room Command
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-2.5 py-1.5 text-sm text-mist transition hover:bg-navy-700 hover:text-foam",
                pathname === link.href || pathname.startsWith(link.href + "/")
                  ? "bg-navy-700 text-brass"
                  : "",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-md border border-brass/25 p-2 text-foam lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Open menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <nav className="border-t border-brass/15 px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-mist hover:bg-navy-700 hover:text-foam"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
