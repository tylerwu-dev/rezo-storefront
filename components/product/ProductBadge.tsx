import { cn } from "@/lib/cn";

type ProductBadgeProps = {
  label: string;
  tone?: "default" | "accent";
  className?: string;
};

export function ProductBadge({ label, tone = "default", className }: ProductBadgeProps) {
  return (
    <span
      className={cn(
        "absolute left-0 top-0 px-3 py-1 font-[family-name:var(--font-body)] text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--color-inverse)]",
        tone === "accent" ? "bg-[var(--color-terracotta)]" : "bg-[var(--color-text-primary)]",
        className,
      )}
    >
      {label}
    </span>
  );
}
