import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
};

export function SectionHeader({
  eyebrow,
  title,
  body,
  align = "left",
  className,
  titleAs: Tag = "h2",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex max-w-[672px] flex-col gap-3",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
          {eyebrow}
        </p>
      ) : null}
      <Tag className="font-[family-name:var(--font-display)] text-[32px] leading-[1.1] text-[var(--color-text-primary)] md:text-[36px] md:leading-[1.1]">
        {title}
      </Tag>
      {body ? (
        <p className="max-w-[507px] font-[family-name:var(--font-body)] text-[14px] leading-[1.6] text-[var(--color-text-secondary)]">
          {body}
        </p>
      ) : null}
    </div>
  );
}
