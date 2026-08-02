import { Button } from "@/components/ui/Button";
import { SiteShell } from "@/components/layout/SiteShell";

export default function NotFound() {
  return (
    <SiteShell showNewsletter={false}>
      <section className="flex flex-col items-center px-6 py-28 text-center">
        <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
          404
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-[36px] text-[var(--color-text-primary)]">
          Page not found.
        </h1>
        <p className="mt-4 max-w-md font-[family-name:var(--font-body)] text-[14px] text-[var(--color-text-secondary)]">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <Button href="/" className="mt-8">
          Back home
        </Button>
      </section>
    </SiteShell>
  );
}
