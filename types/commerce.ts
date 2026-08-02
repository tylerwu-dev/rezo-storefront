export type ContentStatus = "confirmed" | "unconfirmed" | "specimen";

export type Money = {
  amount: number;
  currencyCode: "USD" | "CAD";
  /** Unconfirmed until client sets price */
  status: ContentStatus;
};

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Logo treatment options for the black paddle.
 * Labels and HEX values are intentionally unset until client confirmation.
 * Selector UI stays hidden until options are confirmed.
 */
export type LogoTreatmentOption = {
  id: string;
  /** Unconfirmed — do not invent display labels */
  label: string | null;
  /** Unconfirmed — do not invent HEX values */
  swatchHex: string | null;
  status: "unconfirmed";
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  productType: string;
  description: string;
  descriptionStatus: ContentStatus;
  price: Money;
  editionName: string | null;
  editionStatus: ContentStatus;
  availabilityLabel: string;
  availabilityStatus: ContentStatus;
  shippingNote: string | null;
  shippingNoteStatus: ContentStatus;
  images: ProductImage[];
  logoTreatments: LogoTreatmentOption[];
  /** Keep false until logo treatments are confirmed */
  showLogoTreatmentSelector: boolean;
  materials: string[];
  materialsStatus: ContentStatus;
  specifications: { label: string; value: string }[];
  specificationsStatus: ContentStatus;
  care: string[];
  careStatus: ContentStatus;
  faq: { question: string; answer: string }[];
  faqStatus: ContentStatus;
  relatedHandles: string[];
  relatedStatus: ContentStatus;
  catalogStatus: "confirmed" | "specimen";
  badges?: string[];
};

export type SpecimenProduct = {
  id: string;
  handle: string;
  title: string;
  category: string;
  priceLabel: string;
  image: ProductImage;
  badge?: string;
  /** Always specimen — never treated as catalog inventory */
  catalogStatus: "specimen";
};

export type CartLine = {
  id: string;
  productHandle: string;
  title: string;
  meta: string;
  priceLabel: string;
  quantity: number;
  image: ProductImage;
  /** Specimen lines used only for filled-cart UI demos */
  source: "catalog" | "specimen";
};

export type SearchResult =
  | {
      kind: "product";
      id: string;
      title: string;
      href: string;
      meta: string;
      priceLabel?: string;
      image?: ProductImage;
      catalogStatus: ContentStatus;
    }
  | {
      kind: "page";
      id: string;
      title: string;
      href: string;
      meta: string;
    };
