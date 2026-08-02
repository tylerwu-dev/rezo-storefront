import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { EditorialSplit } from "@/components/editorial/EditorialSplit";
import { ImageQuote } from "@/components/editorial/ImageQuote";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { Header } from "@/components/navigation/Header";
import { ProductCard } from "@/components/product/ProductCard";
import { getCatalogProduct } from "@/data/catalog";
import { specimenProducts } from "@/data/mock-specimens";
import { formatMoney } from "@/lib/format";

export default function HomePage() {
  const paddle = getCatalogProduct("rezo-paddle");
  const featuredSpecimens = specimenProducts.slice(0, 3);
  const gridSpecimens = specimenProducts.slice(3, 7);

  return (
    <SiteShell hideHeader showNewsletter>
      <section className="relative min-h-[660px] overflow-hidden bg-[#100e0b] text-white md:min-h-[660px]">
        <Image
          src="/images/hero-homepage.jpg"
          alt="Sunlit clay pickleball court with dappled tree shadows"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.75),rgba(0,0,0,0.12)_50%,rgba(0,0,0,0.32))]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,8,5,0.42))]" />

        <div className="relative z-10 flex min-h-[660px] flex-col">
          <Header surface="overlay" />
          <div className="flex flex-1 flex-col justify-end px-6 pb-16 md:px-12 md:pb-16">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-6 bg-white/40" />
              <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-white/45">
                Outdoor Courts · All Conditions
              </p>
            </div>
            <h1 className="max-w-[538px] font-[family-name:var(--font-display)] text-[48px] leading-[1] text-white/95 md:text-[72px]">
              The Art of the
              <br />
              Weekend Game.
            </h1>
            <p className="mt-6 max-w-[380px] font-[family-name:var(--font-body)] text-[14px] leading-[1.65] text-white/55">
              Resort craft brought to every rally — premium equipment for players who play
              beautifully.
            </p>
            <div className="mt-8">
              <Button href="/products/rezo-paddle">Shop the Collection</Button>
            </div>
          </div>
          <p className="absolute bottom-6 right-6 hidden font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.18em] text-white/30 md:block">
            Scroll —
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-background)] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[var(--page-max)]">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              eyebrow="The Edit"
              title="Featured for the weekend."
              body="Specimen product cards from the approved homepage composition — not confirmed catalog inventory."
            />
            <TextLink href="/products/rezo-paddle" className="hidden shrink-0 md:inline-flex">
              View all products
            </TextLink>
          </div>
          <div className="mt-10 hidden gap-6 md:grid md:grid-cols-3">
            {paddle ? (
              <ProductCard
                href={`/products/${paddle.handle}`}
                title={paddle.title}
                meta={paddle.productType}
                priceLabel={formatMoney(paddle.price)}
                image={paddle.images[0]}
                badge="New"
              />
            ) : null}
            {featuredSpecimens.slice(1).map((product) => (
              <ProductCard
                key={product.id}
                href="/products/rezo-paddle"
                title={product.title}
                meta={product.category}
                priceLabel={product.priceLabel}
                image={product.image}
                badge={product.badge}
                badgeTone={product.badge === "Bestseller" ? "accent" : "default"}
                specimen
              />
            ))}
          </div>
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:hidden">
            {(paddle
              ? [
                  {
                    id: paddle.id,
                    href: `/products/${paddle.handle}`,
                    title: paddle.title,
                    meta: paddle.productType,
                    priceLabel: formatMoney(paddle.price),
                    image: paddle.images[0],
                    badge: "New",
                    specimen: false,
                  },
                  ...featuredSpecimens.slice(1).map((p) => ({
                    id: p.id,
                    href: "/products/rezo-paddle",
                    title: p.title,
                    meta: p.category,
                    priceLabel: p.priceLabel,
                    image: p.image,
                    badge: p.badge,
                    specimen: true,
                  })),
                ]
              : []
            ).map((card) => (
              <div key={card.id} className="w-[78%] shrink-0 snap-center">
                <ProductCard
                  href={card.href}
                  title={card.title}
                  meta={card.meta}
                  priceLabel={card.priceLabel}
                  image={card.image}
                  badge={card.badge}
                  specimen={card.specimen}
                />
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center md:hidden">
            <TextLink href="/products/rezo-paddle">View all products</TextLink>
          </div>
        </div>
      </section>

      <EditorialSplit
        eyebrow="The REZO Story"
        title="Where the Weekend Begins."
        paragraphs={[
          "We started on a clay court in Palm Springs, mid-afternoon light cutting across the lines.",
          "Every REZO piece is designed for the court and the hours around it — restrained, durable, and made to be lived with.",
        ]}
        image={{
          src: "/images/editorial-athlete.jpg",
          alt: "Athlete in warm morning light moving on court",
        }}
        primaryCta={{ label: "Our Philosophy", href: "/story" }}
        secondaryCta={{ label: "Shop the Paddle", href: "/products/rezo-paddle" }}
      />

      <section className="bg-[var(--color-warm-surface)] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[var(--page-max)]">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader eyebrow="Equipment" title="For the long rally." />
            <TextLink href="/products/rezo-paddle" className="hidden shrink-0 md:inline-flex">
              Shop all equipment
            </TextLink>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {gridSpecimens.map((product) => (
              <ProductCard
                key={product.id}
                href="/products/rezo-paddle"
                title={product.title}
                meta={product.category}
                priceLabel={product.priceLabel}
                image={product.image}
                badge={product.badge}
                badgeTone={product.badge === "Bestseller" ? "accent" : "default"}
                specimen
              />
            ))}
          </div>
        </div>
      </section>

      <ImageQuote
        image={{
          src: "/images/quote-lifestyle.jpg",
          alt: "Players on an outdoor court at golden hour by the water",
        }}
        quote={'"Pickleball was our game. REZO became our ritual."'}
        attribution="— Margot H., Palm Springs"
      />
    </SiteShell>
  );
}
