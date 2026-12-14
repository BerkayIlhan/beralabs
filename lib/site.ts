export const company = {
  name: "Bera",
  fullName: "Bera Labs",
  description: "Websites en bedrijfssoftware voor ondernemers.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  origin: process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : null,
};

export type Availability =
  | { state: "in-development" }
  | { state: "early-access"; url: string }
  | { state: "available"; url: string };

export const products = {
  websites: {
    name: "Websites",
    mark: "M2 9 10 1h21l-8 8H2Zm0 10 8-8h16l-8 8H2Zm0 12V21h10L2 31Z",
    availability: { state: "available", url: "/contact?product=websites" },
  },
  core: {
    name: "Core",
    mark: "M1 8a7 7 0 0 1 7-7h6.8v13.8H1V8Zm16.2-7H24a7 7 0 0 1 7 7v6.8H17.2V1ZM1 17.2h13.8V31H8a7 7 0 0 1-7-7v-6.8Zm16.2 0H31V24a7 7 0 0 1-7 7h-6.8V17.2Z",
    availability: { state: "in-development" },
  },
  pulse: {
    name: "Pulse",
    mark: "M0 15 6 9v14l-6 6V15Zm8-6 6-6v22l-6 6V9Zm8 0 6-6v20l-6 6V9Zm8 4 6-6v10l-6 6V13Z",
    availability: { state: "in-development" },
  },
  "voice-ai": {
    name: "Voice AI",
    mark: "M1 14h4v8H1zM7.5 8h4v19h-4zM14 2h4v28h-4zM20.5 6h4v19h-4zM27 11h4v9h-4z",
    availability: { state: "in-development" },
  },
} satisfies Record<string, { name: string; mark: string; availability: Availability }>;
export type ProductId = keyof typeof products;
export const productIds = Object.keys(products) as ProductId[];
export const availability = (id: ProductId): Availability => products[id].availability;
