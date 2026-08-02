import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/ui/Accordion";
import { TextLink } from "@/components/ui/TextLink";
import { EditorialSplit } from "@/components/editorial/EditorialSplit";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductCard } from "@/components/product/ProductCard";
import { AddToBag } from "@/components/pdp/AddToBag";
import { ProductGallery } from "@/components/pdp/ProductGallery";
import { getCatalogProduct, catalogProducts } from "@/data/catalog";
import { specimenProducts } from "@/data/mock-specimens";
import { formatMoney } from "@/lib/format";

type PageProps = {
  params: Promise<{ handle: string }>;
};

export function generateStaticParams() {
  return catalogProducts.map((product) => ({ handle: product.handle }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = getCatalogProduct(handle);
  if (!product) return { title: "Product" };
  return {
    title: product.title,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { handle } = await params;
  const product = getCatalogProduct(handle);
  if (!product) notFound();

  const relatedSpecimens = specimenProducts.slice(0, 2);

  const detailItems = [
    {
      id: "description",
      title: "Product description",
      content:
        product.descriptionStatus === "confirmed"
          ? product.description
          : "[UNCONFIRMED] Full product description pending client confirmation.",
      defaultOpen: true,
    },
    {
      id: "specifications",
      title: "Specifications",
      content:
        product.specificationsStatus === "confirmed" && product.specifications.length
          ? product.specifications.map((item) => `${item.label}: ${item.value}`).join(" · ")
          : "[UNCONFIRMED] Technical specifications pending client confirmation. No certification claims are made.",
    },
    {
      id: "care",
      title: "Care",
      content:
        product.careStatus === "confirmed" && product.care.length
          ? product.care.join(" ")
          : "[UNCONFIRMED] Care instructions pending client confirmation.",
    },
    {
      id: "shipping",
      title: "Shipping & returns",
      content:
        "[UNCONFIRMED] Shipping and returns policy details pending client confirmation. See Support for placeholder guidance.",
    },
    {
      id: "faq",
      title: "FAQ",
      content:
        "[UNCONFIRMED] Product FAQ pending client confirmation. Tournament certification is not claimed.",
    },
  ];

  return (
    <SiteShell>
      <section className="mx-auto grid max-w-[var(--page-max)] gap-10 px-0 py-0 md:grid-cols-[minmax(0,600px)_minmax(0,1fr)] md:gap-12 md:px-14 md:py-14">
        <ProductGallery images={product.images} />
        <div className="px-6 pb-12 md:px-6 md:pb-0 md:pt-2">
          <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
            Equipment / Paddles
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-[28px] leading-[1.15] text-[var(--color-text-primary)] md:text-[32px]">
            {product.title}
          </h1>
          <p className="mt-3 font-[family-name:var(--font-body)] text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            {product.editionName ?? "Edition pending confirmation"}
          </p>
          <p className="mt-4 font-[family-name:var(--font-body)] text-[20px] font-medium text-[var(--color-text-primary)]">
            {formatMoney(product.price)}
          </p>
          <p className="mt-5 max-w-[334px] font-[family-name:var(--font-body)] text-[16px] leading-[1.6] text-[var(--color-text-secondary)]">
            {product.description}
          </p>
          <div className="mt-8">
            <AddToBag
              handle={product.handle}
              logoTreatments={product.logoTreatments}
              showLogoTreatmentSelector={product.showLogoTreatmentSelector}
              availabilityLabel={product.availabilityLabel}
              shippingNote={product.shippingNote}
            />
          </div>
        </div>
      </section>

      <EditorialSplit
        eyebrow="Materials & Construction"
        title="Built for the long rally."
        paragraphs={[
          "[UNCONFIRMED] Material and construction narrative pending client confirmation.",
          "No performance, durability, or certification claims are published until verified.",
        ]}
        image={{
          src: "/images/editorial-athlete.jpg",
          alt: "Product materials visual",
        }}
        textLinks={[
          { label: "Our Story", href: "/story" },
          { label: "Support", href: "/support" },
        ]}
      />

      <section className="bg-[var(--color-background)] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-[var(--page-max)] gap-10 md:grid-cols-[340px_minmax(0,1fr)] md:gap-16">
          <div>
            <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Details
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-[32px] leading-[1.1]">
              Everything around the paddle.
            </h2>
            <p className="mt-4 max-w-[320px] font-[family-name:var(--font-body)] text-[14px] leading-[1.65] text-[var(--color-text-secondary)]">
              Expand each row for placeholder detail. Confirmed specs will replace this content later.
            </p>
          </div>
          <Accordion items={detailItems} />
        </div>
      </section>

      <section className="bg-[var(--color-background)] px-6 pb-16 md:px-12 md:pb-24">
        <div className="mx-auto max-w-[var(--page-max)]">
          <SectionHeader
            eyebrow="Related"
            title="You may also like."
            body="Specimen cards for layout only — not confirmed catalog inventory."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 md:mx-auto md:max-w-[640px] md:gap-6">
            {relatedSpecimens.map((item) => (
              <ProductCard
                key={item.id}
                href="/products/rezo-paddle"
                title={item.title}
                meta={item.category}
                priceLabel={item.priceLabel}
                image={item.image}
                specimen
              />
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <TextLink href="/story">Discover our story</TextLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
