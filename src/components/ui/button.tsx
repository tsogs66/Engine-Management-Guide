import { cn } from "@/lib/utils";
import Link from "next/link";

const styles = {
  primary:
    "bg-brass text-navy-950 hover:bg-brass-bright shadow-card",
  ghost:
    "border border-brass/30 text-foam hover:border-brass hover:bg-brass/10",
  sea: "bg-sea text-navy-950 hover:bg-teal-400",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
