import Link from "next/link";
import { cn } from "@/lib/cn";

type WordmarkProps = {
  className?: string;
  inverse?: boolean;
};

/**
 * Interim Lora typographic wordmark.
 * Swap the inner content for an official SVG later without changing this wrapper's layout role.
 */
export function Wordmark({ className, inverse = false }: WordmarkProps) {
  return (
    <Link
      href="/"
      aria-label="REZO home"
      className={cn(
        "inline-flex h-[23px] items-center font-[family-name:var(--font-wordmark)] text-[15px] tracking-[0.38em] md:tracking-[0.38em]",
        inverse ? "text-[var(--color-inverse)]" : "text-[var(--color-text-primary)]",
        className,
      )}
    >
      <span data-wordmark="text">REZO</span>
    </Link>
  );
}
