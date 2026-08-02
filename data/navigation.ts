export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "Shop", href: "/products/rezo-paddle" },
  { label: "Story", href: "/story" },
  { label: "Support", href: "/support" },
];

export const mobileMenuLinks: NavLink[] = [
  { label: "Shop", href: "/products/rezo-paddle" },
  { label: "Our Story", href: "/story" },
  { label: "Support", href: "/support" },
  { label: "Search", href: "#search" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "REZO Paddle", href: "/products/rezo-paddle" },
      { label: "Equipment", href: "/products/rezo-paddle" },
    ],
  },
  {
    title: "Brand",
    links: [
      { label: "Our Story", href: "/story" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/support" },
      { label: "Shipping & Returns", href: "/policies/shipping" },
      { label: "Contact Us", href: "/support#contact" },
    ],
  },
];

export const footerLegalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms of Service", href: "/policies/terms" },
  { label: "Refund Policy", href: "/policies/refund" },
  { label: "Shipping Policy", href: "/policies/shipping" },
];

export const socialLinks: NavLink[] = [
  { label: "IG", href: "#" },
  { label: "TK", href: "#" },
  { label: "TW", href: "#" },
];
