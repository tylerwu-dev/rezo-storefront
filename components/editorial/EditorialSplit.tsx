import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";

type Cta = { label: string; href: string };

type EditorialSplitProps = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  /** Optional image for the media column. Omit when there is no media. */
  image?: { src: string; alt: string } | null;
  /** Optional custom media node. Takes precedence over `image` when both are set. */
  media?: ReactNode;
  /**
   * Explicit media gate. Defaults to true when `image` or `media` is provided.
   * Set false to force-hide media even if props are present.
   */
  showMedia?: boolean;
  /** Primary filled button CTA. */
  primaryCta?: Cta;
  /** Single text-link CTA (merged with `textLinks`). */
  secondaryCta?: Cta;
  /** One or more text-link CTAs (label + arrow only). */
  textLinks?: Cta[];
  reverse?: boolean;
  tone?: "dark" | "light";
};

function hasRenderableMedia(
  showMedia: boolean | undefined,
  image: EditorialSplitProps["image"],
  media: ReactNode,
): boolean {
  if (showMedia === false) return false;
  if (media != null && media !== false) return true;
  if (image?.src) return true;
  return false;
}

/**
 * Editorial split — optional media column + content column.
 * When media is absent, the media wrapper is not rendered and no width is reserved.
 */
export function EditorialSplit({
  eyebrow,
  title,
  paragraphs,
  image,
  media,
  showMedia,
  primaryCta,
  secondaryCta,
  textLinks,
  reverse = false,
  tone = "dark",
}: EditorialSplitProps) {
  const isDark = tone === "dark";
  const renderMedia = hasRenderableMedia(showMedia, image, media);

  const links: Cta[] = [
    ...(secondaryCta ? [secondaryCta] : []),
    ...(textLinks ?? []),
  ].filter((cta) => cta.label.trim().length > 0);

  const mediaNode =
    media != null && media !== false ? (
      media
    ) : image?.src ? (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 55vw"
      />
    ) : null;

  return (
    <section
      className={cn(
        renderMedia ? "grid md:grid-cols-2" : "grid grid-cols-1",
        isDark
          ? "bg-[var(--color-text-primary)] text-white"
          : "bg-[var(--color-warm-surface)] text-[var(--color-text-primary)]",
        reverse && renderMedia && "md:[&>*:first-child]:order-2",
      )}
    >
      {renderMedia ? (
        <div className="relative min-h-[420px] md:min-h-[796px]">{mediaNode}</div>
      ) : null}

      <div
        className={cn(
          "flex flex-col justify-center px-6 py-16 md:px-14 md:py-24",
          !renderMedia && "mx-auto w-full max-w-[var(--page-max)]",
        )}
      >
        <div className="mb-5 flex items-center gap-3">
          <span className={cn("h-px w-6", isDark ? "bg-white/40" : "bg-[var(--color-text-muted)]")} />
          <p
            className={cn(
              "font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em]",
              isDark ? "text-white/45" : "text-[var(--color-text-muted)]",
            )}
          >
            {eyebrow}
          </p>
        </div>
        <h2
          className={cn(
            "max-w-[340px] font-[family-name:var(--font-display)] text-[32px] leading-[1.05]",
            isDark ? "text-white/95" : "text-[var(--color-text-primary)]",
          )}
        >
          {title}
        </h2>
        <div className="mt-6 space-y-4">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className={cn(
                "max-w-[360px] font-[family-name:var(--font-body)] text-[14px] leading-[1.65]",
                isDark ? "text-white/55" : "text-[var(--color-text-secondary)]",
              )}
            >
              {paragraph}
            </p>
          ))}
        </div>
        {(primaryCta || links.length > 0) && (
          <div className="mt-8 flex flex-wrap items-center gap-5">
            {primaryCta?.label.trim() ? (
              <Button href={primaryCta.href}>{primaryCta.label}</Button>
            ) : null}
            {links.map((link) => (
              <TextLink
                key={`${link.href}-${link.label}`}
                href={link.href}
                className={isDark ? "text-white" : undefined}
              >
                {link.label}
              </TextLink>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
