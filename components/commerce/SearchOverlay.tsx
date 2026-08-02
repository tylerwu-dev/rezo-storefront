"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { IconClose, IconSearch } from "@/components/ui/Icons";
import { ProductCard } from "@/components/product/ProductCard";
import { useUI } from "@/components/providers/UIProvider";
import {
  recentSearches,
  searchIndex,
  suggestedSearches,
} from "@/data/search-index";
import { getCatalogProduct } from "@/data/catalog";
import { formatMoney } from "@/lib/format";

export function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState("");

  const results = useMemo(() => searchIndex(query), [query]);
  const productResults = results.filter((result) => result.kind === "product");
  const pageResults = results.filter((result) => result.kind === "page");
  const hasQuery = query.trim().length > 0;
  const hasResults = results.length > 0;

  const featured = getCatalogProduct("rezo-paddle") ?? null;

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--color-background)]">
      <div className="mx-auto max-w-[var(--page-max)] px-6 pb-16 pt-4 md:px-12 md:pt-5">
        <div className="flex justify-end">
          <IconButton label="Close search" onClick={closeSearch}>
            <IconClose />
          </IconButton>
        </div>

        <div className="mt-4 md:mt-8">
          <label
            htmlFor="site-search"
            className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]"
          >
            Search REZO
          </label>
          <div className="mt-3 flex items-center border-b border-[var(--color-text-primary)] pb-2">
            <input
              id="site-search"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products and pages"
              className="w-full bg-transparent font-[family-name:var(--font-display)] text-[28px] text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-disabled)] md:text-[40px]"
            />
            <IconSearch className="shrink-0 text-[var(--color-text-muted)]" />
          </div>
        </div>

        {!hasQuery ? (
          <div className="mt-12 grid gap-12 md:grid-cols-[1fr_300px]">
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                  Recent searches
                </h3>
                <ul className="mt-4 space-y-4">
                  {recentSearches.map((term) => (
                    <li key={term}>
                      <button
                        type="button"
                        className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-primary)]"
                        onClick={() => setQuery(term)}
                      >
                        {term} →
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                  Suggested searches
                </h3>
                <ul className="mt-4 space-y-4">
                  {suggestedSearches.map((term) => (
                    <li key={term}>
                      <button
                        type="button"
                        className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-primary)]"
                        onClick={() => setQuery(term)}
                      >
                        {term} →
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                Featured
              </h3>
              {featured ? (
                <ProductCard
                  href={`/products/${featured.handle}`}
                  title={featured.title}
                  meta={featured.productType}
                  priceLabel={formatMoney(featured.price)}
                  image={featured.images[0]}
                />
              ) : null}
            </div>
          </div>
        ) : null}

        {hasQuery && hasResults ? (
          <div className="mt-12">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                {results.length} result{results.length === 1 ? "" : "s"} for “{query.trim()}”
              </p>
              <button
                type="button"
                className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.18em]"
                onClick={() => setQuery("")}
              >
                Clear
              </button>
            </div>

            {productResults.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
                {productResults.map((result) =>
                  result.kind === "product" && result.image ? (
                    <ProductCard
                      key={result.id}
                      href={result.href}
                      title={result.title}
                      meta={result.meta}
                      priceLabel={result.priceLabel ?? ""}
                      image={result.image}
                      specimen={result.catalogStatus === "specimen"}
                    />
                  ) : null,
                )}
              </div>
            ) : null}

            {pageResults.length > 0 ? (
              <div className="mt-10 space-y-3">
                <h3 className="font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                  Pages
                </h3>
                {pageResults.map((result) => (
                  <Link
                    key={result.id}
                    href={result.href}
                    onClick={closeSearch}
                    className="flex items-center justify-between border-b border-[var(--color-divider)] py-4"
                  >
                    <span className="font-[family-name:var(--font-body)] text-[16px] font-medium">
                      {result.title}
                    </span>
                    <span className="font-[family-name:var(--font-body)] text-[13px] text-[var(--color-text-muted)]">
                      {result.meta}
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        {hasQuery && !hasResults ? (
          <div className="mt-20 flex flex-col items-center text-center">
            <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              No results
            </p>
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-[28px] text-[var(--color-text-primary)]">
              Nothing matched “{query.trim()}”.
            </h3>
            <p className="mt-4 max-w-[420px] font-[family-name:var(--font-body)] text-[14px] text-[var(--color-text-secondary)]">
              Try another term, or explore the REZO Paddle and brand pages.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              {suggestedSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.18em]"
                  onClick={() => setQuery(term)}
                >
                  {term} →
                </button>
              ))}
            </div>
            <Button href="/products/rezo-paddle" className="mt-8" onClick={closeSearch}>
              View REZO Paddle
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
