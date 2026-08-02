import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/ui/TextLink";
import { SiteShell } from "@/components/layout/SiteShell";
import { getPolicy, policySlugs, type PolicySlug } from "@/data/content/policies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return policySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) return { title: "Legal" };
  return {
    title: policy.title,
    description: `${policy.title} — draft placeholder pending legal review.`,
  };
}

export default async function LegalPolicyPage({ params }: PageProps) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <SiteShell showNewsletter={false}>
      <article className="bg-[var(--color-background)] px-6 py-16 md:px-12 md:py-28">
        <div className="mx-auto max-w-[760px]">
          <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-terracotta)]">
            {policy.reviewStatus}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-[36px] leading-[1.1] text-[var(--color-text-primary)] md:text-[40px]">
            {policy.title}
          </h1>
          <p className="mt-4 font-[family-name:var(--font-body)] text-[13px] text-[var(--color-text-muted)]">
            {policy.lastUpdated}
          </p>
          <p className="mt-6 font-[family-name:var(--font-body)] text-[16px] leading-[1.7] text-[var(--color-text-secondary)]">
            {policy.introduction}
          </p>

          <div className="mt-14 space-y-12">
            {policy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-[family-name:var(--font-display)] text-[24px] leading-[1.2] text-[var(--color-text-primary)]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-[var(--color-text-secondary)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.list ? (
                  <List ordered={section.list.ordered} items={section.list.items} />
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-[var(--color-divider)] pt-8">
            <p className="font-[family-name:var(--font-body)] text-[14px] text-[var(--color-text-secondary)]">
              Need help instead?
            </p>
            <TextLink href="/support">Visit Support</TextLink>
          </div>

          <nav aria-label="Other policies" className="mt-10">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {policySlugs
                .filter((item) => item !== (slug as PolicySlug))
                .map((item) => {
                  const other = getPolicy(item);
                  if (!other) return null;
                  return (
                    <li key={item}>
                      <Link
                        href={`/policies/${item}`}
                        className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                      >
                        {other.title}
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </nav>
        </div>
      </article>
    </SiteShell>
  );
}

function List({ ordered, items }: { ordered?: boolean; items: string[] }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`mt-5 space-y-3 pl-5 font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-[var(--color-text-secondary)] ${
        ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Tag>
  );
}
