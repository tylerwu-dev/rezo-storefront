import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { TextLink } from "@/components/ui/TextLink";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { supportContent } from "@/data/content/support";

export const metadata: Metadata = {
  title: "Support",
  description: "REZO support, FAQ, and contact — policy details pending confirmation.",
};

export default function SupportPage() {
  const { intro, topics, certificationFaq, generalFaq, contact } = supportContent;

  return (
    <SiteShell showNewsletter={false}>
      <section className="bg-[var(--color-background)] px-6 py-20 md:px-12 md:py-24">
        <SectionHeader
          align="center"
          eyebrow={intro.eyebrow}
          title={intro.title}
          body={intro.body}
          titleAs="h1"
          className="mx-auto"
        />
      </section>

      <section className="bg-[var(--color-background-secondary)] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-[760px]">
          <SectionHeader
            align="center"
            eyebrow="Topics"
            title="How can we help?"
            className="mx-auto mb-14"
          />
          <div className="space-y-10">
            {topics.map((topic) => (
              <article key={topic.title} className="border-b border-[var(--color-divider)] pb-8">
                <p className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {topic.eyebrow}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-body)] text-[18px] font-medium text-[var(--color-text-primary)]">
                  {topic.title}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-body)] text-[14px] leading-[1.65] text-[var(--color-text-secondary)]">
                  {topic.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-background)] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-[760px]">
          <SectionHeader
            align="center"
            eyebrow={certificationFaq.eyebrow}
            title={certificationFaq.title}
            className="mx-auto mb-10"
          />
          <Accordion
            items={certificationFaq.items.map((item) => ({
              id: item.question,
              title: item.question,
              content: item.answer,
              defaultOpen: item.defaultOpen,
            }))}
          />
        </div>
      </section>

      <section className="bg-[var(--color-background-secondary)] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-[760px]">
          <SectionHeader
            align="center"
            eyebrow={generalFaq.eyebrow}
            title={generalFaq.title}
            className="mx-auto mb-10"
          />
          <Accordion
            items={generalFaq.items.map((item) => ({
              id: item.question,
              title: item.question,
              content: item.answer,
            }))}
          />
        </div>
      </section>

      <section id="contact" className="bg-[var(--color-background)] px-6 py-20 md:px-12">
        <div className="mx-auto flex max-w-[664px] flex-col items-center text-center">
          <SectionHeader
            align="center"
            eyebrow={contact.eyebrow}
            title={contact.title}
            body={contact.body}
          />
          <TextLink href={contact.cta.href} className="mt-8">
            {contact.cta.label}
          </TextLink>
        </div>
      </section>
    </SiteShell>
  );
}
