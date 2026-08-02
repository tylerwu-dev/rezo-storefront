import type { Product } from "@/types/commerce";

/**
 * Confirmed V1 catalog: one black pickleball paddle.
 * Price, edition, specs, materials, care, inventory, shipping,
 * certification, warranty, and related products remain unconfirmed.
 */
export const catalogProducts: Product[] = [
  {
    id: "prod_rezo_paddle",
    handle: "rezo-paddle",
    title: "REZO Paddle",
    productType: "black pickleball paddle",
    description:
      "A considered black pickleball paddle finished with the REZO mark. Full product copy pending client confirmation.",
    descriptionStatus: "unconfirmed",
    price: {
      amount: 0,
      currencyCode: "USD",
      status: "unconfirmed",
    },
    editionName: null,
    editionStatus: "unconfirmed",
    availabilityLabel: "Availability to be confirmed",
    availabilityStatus: "unconfirmed",
    shippingNote: null,
    shippingNoteStatus: "unconfirmed",
    images: [
      {
        src: "/images/pdp-gallery-1.jpg",
        alt: "REZO Paddle — full product view",
        width: 700,
        height: 900,
      },
      {
        src: "/images/product-featured-1.jpg",
        alt: "REZO Paddle — construction detail",
        width: 700,
        height: 900,
      },
      {
        src: "/images/editorial-athlete.jpg",
        alt: "REZO Paddle — lifestyle scale",
        width: 1400,
        height: 1800,
      },
    ],
    logoTreatments: [
      {
        id: "logo-treatment-a",
        label: null,
        swatchHex: null,
        status: "unconfirmed",
      },
      {
        id: "logo-treatment-b",
        label: null,
        swatchHex: null,
        status: "unconfirmed",
      },
    ],
    showLogoTreatmentSelector: false,
    materials: [],
    materialsStatus: "unconfirmed",
    specifications: [],
    specificationsStatus: "unconfirmed",
    care: [],
    careStatus: "unconfirmed",
    faq: [],
    faqStatus: "unconfirmed",
    relatedHandles: [],
    relatedStatus: "unconfirmed",
    catalogStatus: "confirmed",
  },
];

export function getCatalogProduct(handle: string) {
  return catalogProducts.find((product) => product.handle === handle);
}

export function getConfirmedCatalog() {
  return catalogProducts.filter((product) => product.catalogStatus === "confirmed");
}
