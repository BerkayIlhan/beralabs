import type { Locale, SoftwareId } from "./home/locales";
import type { HomeCopy } from "./home/nl";

export type Content = { t: HomeCopy; locale: Locale };
export type Module = {
  label: string;
  title: string;
  description: string;
  example: string;
  rows: string[][];
};
export const headlines: Record<Locale, Record<SoftwareId, string>> = {
  nl: {
    core: "Je hele onderneming. Eén platform.",
    pulse: "Begrijp wat jouw bedrijf laat groeien.",
    "voice-ai": "Je bedrijf blijft bereikbaar. Ook als jij bezig bent.",
  },
  en: {
    core: "Your whole business. One platform.",
    pulse: "See what makes your business grow.",
    "voice-ai": "Stay available, even when you’re busy.",
  },
};

export const coreModules: Record<Locale, Module[]> = {
  nl: [
    {
      label: "Website",
      title: "Pas je aanbod op één plek aan.",
      description:
        "Beheer teksten, foto’s en de vormgeving vanuit je mediabibliotheek. Publiceer wijzigingen, koppel formulieren en houd SEO, snelheid en de technische staat van je website in de gaten.",
      example: "Behandelingen",
      rows: [
        ["Knippen & stylen", "45 min"],
        ["Balayage", "90 min"],
        ["Kleuradvies", "30 min"],
      ],
    },
    {
      label: "Merk",
      title: "Eén herkenbare stijl, tot in je e-mails.",
      description:
        "Bewaar logo’s, kleuren, lettertypen en campagnemateriaal bij je merkrichtlijnen. Geef aan hoe je klanten aanspreekt, zodat ook teksten die je met AI opstelt bij je merk passen.",
      example: "Huisstijl",
      rows: [
        ["Logo", "Salon Lune"],
        ["Lettertype", "Instrument Serif"],
        ["Schrijfstijl", "Warm en persoonlijk"],
      ],
    },
    {
      label: "Klanten",
      title: "Ken de voorkeuren van elke klant.",
      description:
        "Je klantenbestand verbindt afspraken met behandelgeschiedenis, berichten en herinneringen. Geef klanten in een eigen portaal inzicht in boekingen, spaarpunten en reviews.",
      example: "Noor de Wit",
      rows: [
        ["Laatste bezoek", "14 mei"],
        ["Voorkeur", "Lengte behouden"],
        ["Vervolgafspraak", "Nog te plannen"],
      ],
    },
    {
      label: "Bedrijfsvoering",
      title: "Van personeelsrooster tot factuur.",
      description:
        "Plan medewerkers, werkplekken en materialen voor elke opdracht. Houd voorraad bij en volg offertes, facturen en betalingen binnen de werkwijze van jouw branche.",
      example: "Werkdag · 14 mei",
      rows: [
        ["Stylist", "Lina"],
        ["Werkplek", "Stoel 02"],
        ["Reservering", "09:00 – 09:45"],
      ],
    },
    {
      label: "Marketing",
      title: "Geef een eerste bezoek een vervolg.",
      description:
        "Volg aanvragen op en plan lokale campagnes en acties. Ontdek waar bezoekers afhaken, verbeter de stap naar boeken en nodig klanten op het juiste moment uit om terug te komen.",
      example: "Terugkomcampagne",
      rows: [
        ["Doelgroep", "Na zes weken"],
        ["Toestemming", "Gecontroleerd"],
        ["Uitnodiging", "Concept"],
      ],
    },
    {
      label: "Automatisering",
      title: "Laat Core vooruitkijken.",
      description:
        "Met inzichten van Pulse en informatie uit actieve modules kan een persoonlijke AI-assistent kansen signaleren. Voice AI en automatische processen voeren alleen taken uit waarvoor jij toestemming geeft.",
      example: "Opvolging",
      rows: [
        ["Signaal", "Agenda vrij"],
        ["Voorstel", "Klant uitnodigen"],
        ["Actie", "Wacht op akkoord"],
      ],
    },
  ],
  en: [
    {
      label: "Website",
      title: "Update your services in one place.",
      description:
        "Edit pages, adjust the design and choose photos from your media library. Publish changes, connect forms and keep track of search visibility, site health and speed.",
      example: "Services",
      rows: [
        ["Cut & style", "45 min"],
        ["Balayage", "90 min"],
        ["Colour consultation", "30 min"],
      ],
    },
    {
      label: "Brand",
      title: "A familiar look, right down to your emails.",
      description:
        "Keep logos, colours, type and campaign assets alongside your brand guidelines. Set your tone of voice so even AI-assisted drafts sound like you.",
      example: "Brand guidelines",
      rows: [
        ["Logo", "Salon Lune"],
        ["Typeface", "Instrument Serif"],
        ["Voice", "Warm and personal"],
      ],
    },
    {
      label: "Customers",
      title: "Remember each customer’s preferences.",
      description:
        "A shared CRM links appointments to treatment history, messages and reminders. Give customers a portal for bookings, loyalty rewards and reviews.",
      example: "Noor de Wit",
      rows: [
        ["Last visit", "14 May"],
        ["Preference", "Keep the length"],
        ["Next visit", "To be arranged"],
      ],
    },
    {
      label: "Operations",
      title: "From the staff rota to the invoice.",
      description:
        "Assign team members, space and equipment to a job. Manage stock and track quotes, invoices and payments in a workflow tailored to your industry.",
      example: "Workday · 14 May",
      rows: [
        ["Stylist", "Lina"],
        ["Station", "Chair 02"],
        ["Booking", "09:00 – 09:45"],
      ],
    },
    {
      label: "Marketing",
      title: "Give first-time visitors a reason to return.",
      description:
        "Follow up leads, run local campaigns and plan promotions. Find where people drop out, improve your booking flow and invite customers back at the right moment.",
      example: "Return visits",
      rows: [
        ["Audience", "After six weeks"],
        ["Consent", "Checked"],
        ["Invitation", "Draft"],
      ],
    },
    {
      label: "Automation",
      title: "Help your team plan ahead.",
      description:
        "A personal AI assistant can use Pulse insights and active modules to spot opportunities. Only the actions you authorise can be carried out by Voice AI or automated workflows.",
      example: "Follow-up",
      rows: [
        ["Signal", "Open slots"],
        ["Suggestion", "Invite a client"],
        ["Action", "Awaiting approval"],
      ],
    },
  ],
};

export const pulseViews: Record<Locale, Module[]> = {
  nl: [
    {
      label: "Bezoek",
      title: "Van zoekopdracht tot boeking.",
      description:
        "Vergelijk bezoekers, paginaweergaven, verkeersbronnen en apparaten. Volg de route langs populaire pagina’s en zie welke kanalen leiden tot een aanvraag of boeking.",
      example: "Boekingsroute",
      rows: [
        ["Websitebezoeken", "1.260"],
        ["Behandeling bekeken", "720"],
        ["Boeking gestart", "180"],
        ["Afspraak bevestigd", "63"],
      ],
    },
    {
      label: "Zoeken",
      title: "Weet waarop klanten je vinden.",
      description:
        "Volg vertoningen, klikken en posities per zoekterm. Vergelijk je lokale zichtbaarheid met concurrenten en krijg suggesties voor indexeerbaarheid, metadata, techniek en ontbrekende inhoud.",
      example: "Zoekprestaties",
      rows: [
        ["Kapper in de buurt", "4.280", "214", "3,2"],
        ["Balayage lang haar", "2.650", "106", "5,7"],
        ["Kleuradvies", "1.890", "57", "8,1"],
      ],
    },
    {
      label: "Techniek",
      title: "Merk problemen op voordat ze je klanten kosten.",
      description:
        "Volg laadtijden, Core Web Vitals en beschikbaarheid door de tijd. Ontvang meldingen bij kapotte links, storingen en technische veranderingen.",
      example: "Websitecontrole",
      rows: [
        ["Uptime", "99,98%"],
        ["Laadtijd · LCP", "1,8 s"],
        ["Interactie · INP", "142 ms"],
        ["Visuele stabiliteit · CLS", "0,04"],
        ["Kapotte links", "2"],
      ],
    },
    {
      label: "Bedrijf",
      title: "Zie wat er na de boeking gebeurt.",
      description:
        "Verbind omzet en afspraken met de prestaties van diensten, medewerkers en campagnes. Kijk naar klantbehoud en de totale waarde van een klantrelatie.",
      example: "Behandelingen",
      rows: [
        ["Knippen & stylen", "31", "€ 1.705", "67%"],
        ["Balayage", "18", "€ 2.610", "52%"],
        ["Kleuradvies", "14", "€ 420", "36%"],
      ],
    },
  ],
  en: [
    {
      label: "Traffic",
      title: "From search to appointment.",
      description:
        "Compare visitors, page views, traffic sources and devices. Follow journeys across popular pages and see which channels deliver leads and bookings.",
      example: "Booking funnel",
      rows: [
        ["Website visits", "1,260"],
        ["Viewed treatment", "720"],
        ["Booking started", "180"],
        ["Booking confirmed", "63"],
      ],
    },
    {
      label: "Search",
      title: "Find out what customers search for.",
      description:
        "Track impressions, clicks and ranking by keyword. Compare local visibility with competitors and uncover opportunities in technical SEO, indexing, metadata and content.",
      example: "Search performance",
      rows: [
        ["Hairdresser near me", "4,280", "214", "3.2"],
        ["Balayage long hair", "2,650", "106", "5.7"],
        ["Colour consultation", "1,890", "57", "8.1"],
      ],
    },
    {
      label: "Health",
      title: "Catch issues before they cost you bookings.",
      description:
        "Monitor loading speed, Core Web Vitals and uptime over time. Get alerts for broken links, outages and technical changes.",
      example: "Website checks",
      rows: [
        ["Uptime", "99.98%"],
        ["Load time · LCP", "1.8 s"],
        ["Interaction · INP", "142 ms"],
        ["Layout shift · CLS", "0.04"],
        ["Broken links", "2"],
      ],
    },
    {
      label: "Business",
      title: "See what happens after a booking.",
      description:
        "Connect revenue and bookings to services, staff and campaign performance. Track customer retention and the lifetime value of each customer relationship.",
      example: "Services",
      rows: [
        ["Cut & style", "31", "€1,705", "67%"],
        ["Balayage", "18", "€2,610", "52%"],
        ["Colour consultation", "14", "€420", "36%"],
      ],
    },
  ],
};
export const calls: Record<Locale, { label: string; lines: string[]; result: string }[]> = {
  nl: [
    {
      label: "Boeken",
      lines: [
        "Goedemiddag, Salon Lune. Wat kan ik voor je doen?",
        "Kan ik donderdag terecht voor knippen en stylen?",
        "Om negen uur is er plek. Mag ik die tijd voor je reserveren?",
        "Ja graag, op naam van Noor de Wit.",
      ],
      result: "Noor de Wit · Do 14 mei · 09:00 · 45 min",
    },
    {
      label: "Verplaatsen",
      lines: [
        "Waarmee kan ik je helpen, Noor?",
        "Kan mijn afspraak van donderdag een uur later?",
        "Om tien uur is Lina bezet. Vrijdag om tien uur kan wel. Past dat?",
        "Vrijdag is prima, dank je.",
      ],
      result: "Noor de Wit · Vr 15 mei · 10:00 · 45 min",
    },
    {
      label: "Doorverbinden",
      lines: [
        "Welkom bij Salon Lune. Hoe kan ik je helpen?",
        "Ik heb een vraag over mijn laatste kleurbehandeling.",
        "Ik kan je doorverbinden met de stylist. Zal ik je vraag meegeven?",
        "Ja, graag.",
      ],
      result: "Naar de stylist · Vraag over kleurbehandeling",
    },
  ],
  en: [
    {
      label: "Book",
      lines: [
        "Good afternoon, Salon Lune. How can I help?",
        "Do you have time for a cut and style on Thursday?",
        "We have a slot at nine. Shall I hold it for you?",
        "Yes please, it’s Noor de Wit.",
      ],
      result: "Noor de Wit · Thu 14 May · 09:00 · 45 min",
    },
    {
      label: "Reschedule",
      lines: [
        "How can I help, Noor?",
        "Could I come an hour later on Thursday?",
        "Lina’s booked at ten. Would Friday at ten work instead?",
        "Friday is great, thank you.",
      ],
      result: "Noor de Wit · Fri 15 May · 10:00 · 45 min",
    },
    {
      label: "Transfer",
      lines: [
        "Welcome to Salon Lune. How can I help?",
        "I have a question about my last colour treatment.",
        "I can put you through to your stylist. May I pass on your question?",
        "Yes, please.",
      ],
      result: "To stylist · Question about colour treatment",
    },
  ],
};
