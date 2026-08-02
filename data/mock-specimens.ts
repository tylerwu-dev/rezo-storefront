import type { SpecimenProduct } from "@/types/commerce";

/**
 * Conceptual / UI specimen products from Figma compositions.
 * Never present these as confirmed REZO catalog inventory.
 */
export const specimenProducts: SpecimenProduct[] = [
  {
    id: "spec_rally_paddle_pro",
    handle: "specimen-rally-paddle-pro",
    title: "The Rally Paddle Pro",
    category: "Equipment",
    priceLabel: "$295",
    badge: "New",
    image: {
      src: "/images/product-featured-1.jpg",
      alt: "Specimen product imagery — not confirmed inventory",
      width: 700,
      height: 900,
    },
    catalogStatus: "specimen",
  },
  {
    id: "spec_sand_dune_henley",
    handle: "specimen-sand-dune-henley",
    title: "Sand Dune Henley",
    category: "Apparel",
    priceLabel: "$145",
    badge: "Bestseller",
    image: {
      src: "/images/product-featured-2.jpg",
      alt: "Specimen product imagery — not confirmed inventory",
      width: 600,
      height: 800,
    },
    catalogStatus: "specimen",
  },
  {
    id: "spec_court_tote",
    handle: "specimen-court-tote",
    title: "The Court Tote",
    category: "Accessories",
    priceLabel: "$195",
    image: {
      src: "/images/product-featured-3.jpg",
      alt: "Specimen product imagery — not confirmed inventory",
      width: 600,
      height: 800,
    },
    catalogStatus: "specimen",
  },
  {
    id: "spec_pro_rally",
    handle: "specimen-pro-rally-paddle",
    title: "Pro Rally Paddle",
    category: "Equipment",
    priceLabel: "$295",
    badge: "New",
    image: {
      src: "/images/product-grid-1.jpg",
      alt: "Specimen product imagery — not confirmed inventory",
      width: 600,
      height: 720,
    },
    catalogStatus: "specimen",
  },
  {
    id: "spec_linen_set",
    handle: "specimen-linen-court-set",
    title: "Linen Court Set",
    category: "Apparel",
    priceLabel: "$195",
    image: {
      src: "/images/product-grid-2.jpg",
      alt: "Specimen product imagery — not confirmed inventory",
      width: 600,
      height: 720,
    },
    catalogStatus: "specimen",
  },
  {
    id: "spec_court_bag",
    handle: "specimen-court-bag",
    title: "REZO Court Bag",
    category: "Accessories",
    priceLabel: "$245",
    badge: "Bestseller",
    image: {
      src: "/images/product-grid-3.jpg",
      alt: "Specimen product imagery — not confirmed inventory",
      width: 600,
      height: 720,
    },
    catalogStatus: "specimen",
  },
  {
    id: "spec_grip_kit",
    handle: "specimen-grip-kit",
    title: "Weekend Grip Kit",
    category: "Accessories",
    priceLabel: "$35",
    image: {
      src: "/images/product-grid-4.jpg",
      alt: "Specimen product imagery — not confirmed inventory",
      width: 600,
      height: 720,
    },
    catalogStatus: "specimen",
  },
];

export function getSpecimenProduct(handle: string) {
  return specimenProducts.find((product) => product.handle === handle);
}
