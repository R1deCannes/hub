// Shared words of the SaaS catalog. See CONTEXT.md.
export const CATEGORIES = {
  communication: "Communication",
  productivity: "Productivity",
  delivery: "Delivery",
  design: "Design",
  engineering: "Engineering",
  data: "Data",
  ai: "AI",
  security: "Security",
} as const;
export type Category = keyof typeof CATEGORIES;

export const REQUEST_STATUSES = ["pending", "approved", "rejected", "cancelled"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];
