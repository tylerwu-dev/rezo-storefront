export type PolicySlug = "privacy" | "terms" | "refund" | "shipping";

export type PolicyDocument = {
  slug: PolicySlug;
  title: string;
  lastUpdated: string;
  reviewStatus: string;
  introduction: string;
  sections: {
    heading: string;
    paragraphs: string[];
    list?: { ordered?: boolean; items: string[] };
  }[];
};

const sharedPlaceholder =
  "[UNCONFIRMED] This section is placeholder structural content for the approved Legal Page Template. Replace with counsel-approved copy before launch.";

export const policies: Record<PolicySlug, PolicyDocument> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    lastUpdated: "Last updated: pending confirmation",
    reviewStatus: "DRAFT — AWAITING LEGAL REVIEW",
    introduction:
      "[UNCONFIRMED] This Privacy Policy template establishes page structure only. Do not publish as final legal advice.",
    sections: [
      {
        heading: "1 Scope and purpose",
        paragraphs: [sharedPlaceholder],
        list: {
          items: [
            "[UNCONFIRMED] Types of information collected — pending",
            "[UNCONFIRMED] How information is used — pending",
            "[UNCONFIRMED] Retention practices — pending",
          ],
        },
      },
      {
        heading: "2 Information and interactions",
        paragraphs: [sharedPlaceholder],
        list: {
          ordered: true,
          items: [
            "[UNCONFIRMED] Site interactions — pending",
            "[UNCONFIRMED] Checkout interactions — pending",
            "[UNCONFIRMED] Communications — pending",
          ],
        },
      },
      {
        heading: "3 How the policy applies",
        paragraphs: [sharedPlaceholder, sharedPlaceholder],
      },
      {
        heading: "4 Requests and contact",
        paragraphs: ["[UNCONFIRMED] Contact channel for privacy requests pending confirmation."],
      },
      {
        heading: "5 Changes to this policy",
        paragraphs: ["[UNCONFIRMED] Change-notification process pending confirmation."],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    lastUpdated: "Last updated: pending confirmation",
    reviewStatus: "DRAFT — AWAITING LEGAL REVIEW",
    introduction:
      "[UNCONFIRMED] Terms of Service template for layout only. Replace with counsel-approved terms before launch.",
    sections: [
      {
        heading: "1 Scope and purpose",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "2 Information and interactions",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "3 How the policy applies",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "4 Requests and contact",
        paragraphs: ["[UNCONFIRMED] Contact channel pending confirmation."],
      },
      {
        heading: "5 Changes to this policy",
        paragraphs: ["[UNCONFIRMED] Change-notification process pending confirmation."],
      },
    ],
  },
  refund: {
    slug: "refund",
    title: "Refund Policy",
    lastUpdated: "Last updated: pending confirmation",
    reviewStatus: "DRAFT — AWAITING LEGAL REVIEW",
    introduction:
      "[UNCONFIRMED] Refund Policy template for layout only. No refund timelines or conditions are confirmed.",
    sections: [
      {
        heading: "1 Scope and purpose",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "2 Information and interactions",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "3 How the policy applies",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "4 Requests and contact",
        paragraphs: ["[UNCONFIRMED] Refund request channel pending confirmation."],
      },
      {
        heading: "5 Changes to this policy",
        paragraphs: ["[UNCONFIRMED] Change-notification process pending confirmation."],
      },
    ],
  },
  shipping: {
    slug: "shipping",
    title: "Shipping Policy",
    lastUpdated: "Last updated: pending confirmation",
    reviewStatus: "DRAFT — AWAITING LEGAL REVIEW",
    introduction:
      "[UNCONFIRMED] Shipping Policy template for layout only. No shipping regions, carriers, or ETAs are confirmed.",
    sections: [
      {
        heading: "1 Scope and purpose",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "2 Information and interactions",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "3 How the policy applies",
        paragraphs: [sharedPlaceholder],
      },
      {
        heading: "4 Requests and contact",
        paragraphs: ["[UNCONFIRMED] Shipping inquiry channel pending confirmation."],
      },
      {
        heading: "5 Changes to this policy",
        paragraphs: ["[UNCONFIRMED] Change-notification process pending confirmation."],
      },
    ],
  },
};

export function getPolicy(slug: string) {
  if (slug in policies) {
    return policies[slug as PolicySlug];
  }
  return null;
}

export const policySlugs = Object.keys(policies) as PolicySlug[];
