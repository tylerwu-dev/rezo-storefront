import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { EditorialSplit } from "@/components/editorial/EditorialSplit";
import { ImageQuote } from "@/components/editorial/ImageQuote";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { Header } from "@/components/navigation/Header";
import { storyContent } from "@/data/content/story";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The REZO philosophy — made for the moments between the points.",
};

export default function StoryPage() {
  const { hero, philosophy, intention, craftsmanship, ritual, values } = storyContent;

  return (
    <SiteShell hideHeader>
      <section className="relative min-h-[660px] overflow-hidden bg-[#100e0b] text-white">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.75),rgba(0,0,0,0.18)_50%,rgba(0,0,0,0.35))]" />
        <div className="relative z-10 flex min-h-[660px] flex-col">
          <Header surface="overlay" />
          <div className="flex flex-1 flex-col justify-end px-6 pb-16 md:px-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-6 bg-white/40" />
              <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-white/45">
                {hero.eyebrow}
              </p>
            </div>
            <h1 className="max-w-[758px] font-[family-name:var(--font-display)] text-[42px] leading-[1.05] text-white/95 md:text-[64px]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-[380px] font-[family-name:var(--font-body)] text-[14px] leading-[1.65] text-white/55">
              {hero.body}
            </p>
            <div className="mt-8">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-background)] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[var(--page-max)]">
          <SectionHeader
            align="center"
            eyebrow={philosophy.eyebrow}
            title={philosophy.title}
          />
          <div className="mx-auto mt-12 grid max-w-[982px] gap-8 md:grid-cols-2">
            {philosophy.columns.map((column) => (
              <p
                key={column}
                className="font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-[var(--color-text-secondary)]"
              >
                {column}
              </p>
            ))}
          </div>
        </div>
      </section>

      <EditorialSplit
        eyebrow={intention.eyebrow}
        title={intention.title}
        paragraphs={intention.paragraphs}
        image={intention.image}
        primaryCta={{ label: "Shop the Paddle", href: "/products/rezo-paddle" }}
        secondaryCta={{ label: "Support", href: "/support" }}
      />

      <EditorialSplit
        eyebrow={craftsmanship.eyebrow}
        title={craftsmanship.title}
        paragraphs={craftsmanship.paragraphs}
        image={craftsmanship.image}
        reverse
        tone="light"
        primaryCta={{ label: "View Paddle", href: "/products/rezo-paddle" }}
      />

      <ImageQuote image={ritual.image} quote={ritual.quote} attribution={ritual.attribution} />

      <section className="bg-[var(--color-background)] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[var(--page-max)]">
          <SectionHeader eyebrow={values.eyebrow} title={values.title} />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {values.items.map((item) => (
              <div key={item.title}>
                <h3 className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-4 font-[family-name:var(--font-body)] text-[15px] leading-[1.6] text-[var(--color-text-secondary)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
