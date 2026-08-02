"use client";

import Link from "next/link";
import { IconButton } from "@/components/ui/IconButton";
import { IconClose } from "@/components/ui/Icons";
import { Wordmark } from "@/components/navigation/Wordmark";
import { useUI } from "@/components/providers/UIProvider";
import { mobileMenuLinks } from "@/data/navigation";

export function MobileNav() {
  const { mobileNavOpen, closeMobileNav, openSearch, openCart, cartLines } = useUI();
  if (!mobileNavOpen) return null;

  const count = cartLines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button
        type="button"
        aria-label="Close menu"
        className="absolute inset-0 bg-[var(--color-scrim)]"
        onClick={closeMobileNav}
      />
      <nav
        aria-label="Mobile"
        className="absolute inset-y-0 left-0 flex w-[min(300px,86vw)] flex-col bg-[var(--color-background-secondary)] shadow-xl"
      >
        <div className="flex h-[58px] items-center justify-between border-b border-[var(--color-divider)] px-6">
          <Wordmark />
          <IconButton label="Close menu" onClick={closeMobileNav}>
            <IconClose />
          </IconButton>
        </div>
        <ul className="flex flex-col py-3">
          {mobileMenuLinks.map((link) => (
            <li key={link.label}>
              {link.href === "#search" ? (
                <button
                  type="button"
                  className="flex w-full px-6 py-[18px] text-left font-[family-name:var(--font-label)] text-[16px] uppercase tracking-[0.08em] text-[var(--color-text-primary)]"
                  onClick={() => {
                    closeMobileNav();
                    openSearch();
                  }}
                >
                  Search
                </button>
              ) : (
                <Link
                  href={link.href}
                  className="flex px-6 py-[18px] font-[family-name:var(--font-label)] text-[16px] uppercase tracking-[0.08em] text-[var(--color-text-primary)]"
                  onClick={closeMobileNav}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
          <li>
            <button
              type="button"
              className="flex w-full items-center justify-between px-6 py-[18px] text-left font-[family-name:var(--font-label)] text-[16px] uppercase tracking-[0.08em] text-[var(--color-text-primary)]"
              onClick={() => {
                closeMobileNav();
                openCart();
              }}
            >
              <span>Cart</span>
              {count > 0 ? <span>({count})</span> : null}
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
