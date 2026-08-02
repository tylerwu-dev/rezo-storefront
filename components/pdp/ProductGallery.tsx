"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProductImage } from "@/types/commerce";
import { cn } from "@/lib/cn";

type ProductGalleryProps = {
  images: ProductImage[];
};

export function ProductGallery({ images }: ProductGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (next: number) => {
      const clamped = (next + images.length) % images.length;
      setIndex(clamped);
      const node = scrollerRef.current;
      if (!node) return;
      const child = node.children[clamped] as HTMLElement | undefined;
      child?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    },
    [images.length],
  );

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;

    const onScroll = () => {
      const width = node.clientWidth || 1;
      const next = Math.round(node.scrollLeft / width);
      setIndex(Math.min(Math.max(next, 0), images.length - 1));
    };

    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, [images.length]);

  return (
    <div className="relative bg-[var(--color-surface)]">
      <div
        ref={scrollerRef}
        className="flex aspect-[5/6] snap-x snap-mandatory overflow-x-auto scroll-smooth md:aspect-[600/720] [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none" }}
      >
        {images.map((image) => (
          <div
            key={image.src}
            className="relative aspect-[5/6] w-full shrink-0 snap-center md:aspect-[600/720]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 600px"
              priority={image === images[0]}
            />
          </div>
        ))}
      </div>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => goTo(index - 1)}
            className="absolute left-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center border border-[color-mix(in_srgb,var(--color-text-primary)_20%,transparent)] bg-[var(--color-surface)] font-[family-name:var(--font-body)] text-[14px] font-medium"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => goTo(index + 1)}
            className="absolute right-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center border border-[color-mix(in_srgb,var(--color-text-primary)_20%,transparent)] bg-[var(--color-surface)] font-[family-name:var(--font-body)] text-[14px] font-medium"
          >
            →
          </button>
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--color-surface)]/90 px-3.5 py-2">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={cn(
                  "rounded-full transition-all",
                  i === index
                    ? "size-2 bg-[var(--color-text-primary)]"
                    : "size-1.5 bg-[var(--color-text-disabled)]",
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
