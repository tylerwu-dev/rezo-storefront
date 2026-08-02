import Image from "next/image";
import Link from "next/link";
import { ProductBadge } from "@/components/product/ProductBadge";
import type { ProductImage } from "@/types/commerce";

type ProductCardProps = {
  href: string;
  title: string;
  meta: string;
  priceLabel: string;
  image: ProductImage;
  badge?: string;
  badgeTone?: "default" | "accent";
  /** Marks specimen cards for a11y / QA clarity */
  specimen?: boolean;
};

export function ProductCard({
  href,
  title,
  meta,
  priceLabel,
  image,
  badge,
  badgeTone = "default",
  specimen = false,
}: ProductCardProps) {
  return (
    <article className="group flex w-full flex-col">
      <Link href={href} className="flex flex-col">
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-surface)]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.02]"
          />
          {badge ? <ProductBadge label={badge} tone={badgeTone} /> : null}
        </div>
        <div className="flex items-start justify-between gap-3 pt-[15px]">
          <div className="min-w-0">
            <h3 className="truncate font-[family-name:var(--font-body)] text-[15px] font-medium leading-[1.35] text-[var(--color-text-primary)]">
              {title}
            </h3>
            <p className="mt-0.5 font-[family-name:var(--font-body)] text-[12px] text-[var(--color-text-muted)]">
              {meta}
              {specimen ? " · Specimen" : null}
            </p>
          </div>
          <p className="shrink-0 font-[family-name:var(--font-body)] text-[15px] font-medium text-[var(--color-text-primary)]">
            {priceLabel}
          </p>
        </div>
      </Link>
    </article>
  );
}
