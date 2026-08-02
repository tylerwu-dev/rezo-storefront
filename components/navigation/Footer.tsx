import Link from "next/link";
import { Wordmark } from "@/components/navigation/Wordmark";
import { footerColumns, footerLegalLinks, socialLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-divider)] bg-[var(--color-background)]">
      <div className="mx-auto max-w-[var(--page-max)] px-6 py-16 md:px-12 md:py-[65px]">
        <div className="grid gap-12 md:grid-cols-[260px_repeat(3,minmax(0,1fr))] md:gap-10">
          <div>
            <Wordmark />
            <p className="mt-3.5 max-w-[200px] font-[family-name:var(--font-body)] text-[13px] leading-[1.55] text-[var(--color-text-secondary)]">
              Resort craft for every rally. Born on the courts of Palm Springs.
            </p>
            <div className="mt-6 flex gap-6">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-secondary)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-primary)]">
                {column.title}
              </h4>
              <ul className="mt-5 space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-[family-name:var(--font-body)] text-[14px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-[var(--color-divider)] pt-8 md:mt-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="font-[family-name:var(--font-body)] text-[12px] text-[var(--color-text-muted)]">
              © {new Date().getFullYear()} REZO. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLegalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-[family-name:var(--font-body)] text-[12px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
