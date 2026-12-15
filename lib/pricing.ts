import type { Locale, SoftwareId } from "./home/locales";

export const planNames = {
  starter: "Starter",
  essential: "Essential",
  professional: "Professional",
  business: "Business",
} as const;

export type Plan = keyof typeof planNames;
type Localized<T> = Record<Locale, T>;
type ServicePlan = {
  id: Plan;
  price: number;
  from?: boolean;
  copy: Localized<{ scope: string; features: string[] }>;
};

export type Service = {
  id: "websites" | "hosting";
  period: "once" | "monthly";
  title: Localized<string>;
  description: Localized<string>;
  plans: ServicePlan[];
};

// All amounts are in euros, excluding VAT.
export const services: Service[] = [
  {
    id: "websites",
    period: "once",
    title: { nl: "Websites", en: "Websites" },
    description: {
      nl: "Je betaalt één keer voor het ontwerp en de bouw. Kies op basis van het aantal pagina’s en de functies die je nodig hebt.",
      en: "Pay once for design and development. Choose a plan based on the number of pages and the features you need.",
    },
    plans: [
      {
        id: "starter",
        price: 499,
        copy: {
          nl: {
            scope: "Tot 3 pagina’s",
            features: [
              "Responsive ontwerp op maat",
              "Technische SEO-basis",
              "Contactformulier",
              "Optimalisatie van de laadtijd",
            ],
          },
          en: {
            scope: "Up to 3 pages",
            features: [
              "Custom responsive design",
              "Technical SEO foundation",
              "Contact form",
              "Performance optimisation",
            ],
          },
        },
      },
      {
        id: "professional",
        price: 999,
        copy: {
          nl: {
            scope: "Tot 6 pagina’s",
            features: [
              "Uitgebreid ontwerp op maat",
              "Geavanceerde interacties en animaties",
              "Koppelingen met externe diensten",
              "Uitgebreide SEO-basis",
            ],
          },
          en: {
            scope: "Up to 6 pages",
            features: [
              "More extensive custom design",
              "Advanced interactions and animations",
              "Third-party integrations",
              "Extended SEO foundation",
            ],
          },
        },
      },
      {
        id: "business",
        price: 1999,
        from: true,
        copy: {
          nl: {
            scope: "Tot 10 pagina’s",
            features: [
              "Premium ontwerp op maat",
              "Geavanceerde functionaliteit",
              "Integraties op maat",
              "Ontwikkeling afgestemd op je bedrijfsprocessen",
            ],
          },
          en: {
            scope: "Up to 10 pages",
            features: [
              "Premium custom design",
              "Advanced functionality",
              "Custom integrations",
              "Development tailored to your business processes",
            ],
          },
        },
      },
    ],
  },
  {
    id: "hosting",
    period: "monthly",
    title: { nl: "Hosting & onderhoud", en: "Hosting & maintenance" },
    description: {
      nl: "Een apart maandbedrag voor hosting, SSL, technisch onderhoud, monitoring, back-ups en support. Kies hoeveel beheer je wilt uitbesteden.",
      en: "A separate monthly fee covers hosting, SSL, technical maintenance, monitoring, backups and support. Choose how much you’d like us to manage.",
    },
    plans: [
      {
        id: "essential",
        price: 25,
        copy: {
          nl: {
            scope: "Basisbeheer",
            features: [
              "Hosting en SSL-certificaat",
              "Technische updates",
              "Uptime-monitoring en back-ups",
              "Support per e-mail",
            ],
          },
          en: {
            scope: "Essential care",
            features: [
              "Hosting and SSL certificate",
              "Technical updates",
              "Uptime monitoring and backups",
              "Email support",
            ],
          },
        },
      },
      {
        id: "professional",
        price: 49,
        copy: {
          nl: {
            scope: "Actieve monitoring",
            features: [
              "Alles uit Essential",
              "Monitoring van de laadtijd",
              "Extra back-ups vóór updates",
              "Voorrang bij supportvragen",
            ],
          },
          en: {
            scope: "Active monitoring",
            features: [
              "Everything in Essential",
              "Page speed monitoring",
              "Extra backups before updates",
              "Priority support",
            ],
          },
        },
      },
      {
        id: "business",
        price: 99,
        copy: {
          nl: {
            scope: "Beheer op maat",
            features: [
              "Alles uit Professional",
              "Monitoring van kritieke functies",
              "Hersteltests van back-ups",
              "Persoonlijke technische ondersteuning",
            ],
          },
          en: {
            scope: "Tailored care",
            features: [
              "Everything in Professional",
              "Monitoring of critical features",
              "Backup recovery tests",
              "Personalised technical support",
            ],
          },
        },
      },
    ],
  },
];

export const softwareTiers = ["starter", "professional", "business"] as const;
type Software = {
  id: SoftwareId | "flow";
  monthly: Record<(typeof softwareTiers)[number], number>;
  description: Localized<string>;
  usage?: Localized<string>;
};

export const plannedSoftware: Software[] = [
  {
    id: "core",
    monthly: { starter: 19, professional: 49, business: 99 },
    description: {
      nl: "Beheer je website, klantrelaties, planning en team in één modulair systeem. Voeg marketing en werkprocessen toe waar nodig.",
      en: "Manage website content, customer relationships, scheduling and your team in one modular workspace. Add marketing and operational workflows as needed.",
    },
  },
  {
    id: "pulse",
    monthly: { starter: 9, professional: 29, business: 59 },
    description: {
      nl: "Analyseer websitebezoek en conversies. Volg je SEO, technische prestaties en concurrenten met verdiepende analyses.",
      en: "Understand traffic and conversions. Use advanced analytics to monitor search visibility, technical health and competitors.",
    },
  },
  {
    id: "echo",
    monthly: { starter: 49, professional: 99, business: 199 },
    description: {
      nl: "Laat AI vragen beantwoorden, leads vastleggen, afspraken plannen en gesprekken doorverbinden, met een koppeling naar je CRM.",
      en: "Use AI to answer questions, capture leads, schedule appointments and transfer calls, with CRM integration.",
    },
    usage: {
      nl: "Het inbegrepen belvolume en de kosten voor extra gebruik staan nog niet vast.",
      en: "Included call allowances and charges for additional usage are still to be determined.",
    },
  },
  {
    id: "flow",
    monthly: { starter: 29, professional: 59, business: 119 },
    description: {
      nl: "Verbind Core en Pulse. Flow gebruikt AI om kansen te signaleren, acties voor te bereiden en werkprocessen te automatiseren.",
      en: "Connect Core and Pulse. Flow uses AI to spot opportunities, recommend next steps, prepare actions and automate workflows.",
    },
    usage: {
      nl: "Hoeveel AI-gebruik is inbegrepen, staat nog niet vast.",
      en: "Included AI usage is still to be determined.",
    },
  },
];
