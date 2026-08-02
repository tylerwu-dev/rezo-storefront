import { catalogProducts } from "@/data/catalog";
import { specimenProducts } from "@/data/mock-specimens";
import type { SearchResult } from "@/types/commerce";

/**
 * Isolated mock search index.
 * Replace this module with Shopify search later.
 */
const pageEntries: SearchResult[] = [
  {
    kind: "page",
    id: "page_home",
    title: "Homepage",
    href: "/",
    meta: "Resort craft for every rally",
  },
  {
    kind: "page",
    id: "page_story",
    title: "Our Story",
    href: "/story",
    meta: "Brand",
  },
  {
    kind: "page",
    id: "page_support",
    title: "Support",
    href: "/support",
    meta: "Help & FAQ",
  },
  {
    kind: "page",
    id: "page_privacy",
    title: "Privacy Policy",
    href: "/policies/privacy",
    meta: "Legal",
  },
  {
    kind: "page",
    id: "page_terms",
    title: "Terms of Service",
    href: "/policies/terms",
    meta: "Legal",
  },
  {
    kind: "page",
    id: "page_refund",
    title: "Refund Policy",
    href: "/policies/refund",
    meta: "Legal",
  },
  {
    kind: "page",
    id: "page_shipping",
    title: "Shipping Policy",
    href: "/policies/shipping",
    meta: "Legal",
  },
];

export const recentSearches = ["paddle", "story", "support"];
export const suggestedSearches = ["REZO Paddle", "Our Story", "Shipping"];

export function buildSearchIndex(): SearchResult[] {
  const catalogResults: SearchResult[] = catalogProducts.map((product) => ({
    kind: "product",
    id: product.id,
    title: product.title,
    href: `/products/${product.handle}`,
    meta: product.productType,
    priceLabel: product.price.status === "confirmed" ? undefined : "Price TBD",
    image: product.images[0],
    catalogStatus: "confirmed",
  }));

  // Specimen products are indexed only for UI demo of multi-result layouts.
  // They are never treated as confirmed inventory.
  const specimenResults: SearchResult[] = specimenProducts.map((product) => ({
    kind: "product",
    id: product.id,
    title: product.title,
    href: `/products/rezo-paddle`,
    meta: `${product.category} · Specimen`,
    priceLabel: product.priceLabel,
    image: product.image,
    catalogStatus: "specimen",
  }));

  return [...catalogResults, ...specimenResults, ...pageEntries];
}

export function searchIndex(query: string): SearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return buildSearchIndex().filter((entry) => {
    const haystack = `${entry.title} ${entry.meta}`.toLowerCase();
    return haystack.includes(normalized);
  });
}
