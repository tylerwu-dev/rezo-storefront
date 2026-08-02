"use client";

import Link from "next/link";
import { IconButton } from "@/components/ui/IconButton";
import { IconCart, IconMenu, IconSearch } from "@/components/ui/Icons";
import { Wordmark } from "@/components/navigation/Wordmark";
import { useUI } from "@/components/providers/UIProvider";
import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/cn";

type HeaderProps = {
  surface?: "solid" | "overlay";
};

export function Header({ surface = "solid" }: HeaderProps) {
  const { openCart, openSearch, openMobileNav, cartLines } = useUI();
  const inverse = surface === "overlay";
  const count = cartLines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <header
      className={cn(
        "relative z-40 w-full",
        surface === "solid" &&
          "border-b border-[var(--color-divider)] bg-[var(--color-background-secondary)]",
        surface === "overlay" && "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[57px] max-w-[var(--page-max)] items-center justify-between px-5 md:h-[69px] md:px-10">
        <div className="flex flex-1 items-center md:hidden">
          <IconButton
            label="Open menu"
            onClick={openMobileNav}
            className={inverse ? "text-white" : "text-[var(--color-text-primary)]"}
          >
            <IconMenu />
          </IconButton>
        </div>

        <div className="flex flex-1 justify-center md:justify-start">
          <Wordmark inverse={inverse} />
        </div>

        <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-10 md:flex">
          {primaryNav.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className={cn(
                "font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.18em]",
                inverse ? "text-[var(--color-inverse)]" : "text-[var(--color-text-primary)]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-1">
          <IconButton
            label="Open search"
            onClick={openSearch}
            className={cn(
              "hidden md:inline-flex",
              inverse ? "text-white" : "text-[var(--color-text-primary)]",
            )}
          >
            <IconSearch />
          </IconButton>
          <IconButton
            label={count > 0 ? `Open cart, ${count} items` : "Open cart"}
            onClick={openCart}
            className={inverse ? "text-white" : "text-[var(--color-text-primary)]"}
          >
            <span className="relative inline-flex">
              <IconCart />
              {count > 0 ? (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-[var(--color-terracotta)] font-[family-name:var(--font-body)] text-[9px] text-white">
                  {count}
                </span>
              ) : null}
            </span>
          </IconButton>
        </div>
      </div>
    </header>
  );
}
