import type { Concept, Locale } from "./home/locales";

type IndustryCopy = {
  title: string;
  lead: string;
  action: string;
  challenge: string;
  text: string;
  design: string;
  workflow: [string, string, string, string][];
  questions: [string, string][];
};
export const industries: Record<Locale, Record<Concept, IndustryCopy>> = {
  nl: {
    salon: {
      title: "De eerste indruk van je salon begint online.",
      lead: "Laat zien wat je stylisten kunnen. Geef klanten de rust om thuis een behandeling te kiezen en de juiste afspraak te maken.",
      action: "Bespreek je salonwebsite",
      challenge: "Minder vragen tussen twee behandelingen.",
      text: "Hoe lang duurt een balayage? Is een intake nodig? Die vragen komen vaak binnen terwijl je iemand in de stoel hebt. Laat op je site per behandeling zien wat erbij hoort, wat het kost en hoeveel tijd je reserveert.",
      design:
        "Voor Salon Lune combineren we warme portretten met rustige letters. Naast elk resultaat staat de bijbehorende behandeling, met een directe route naar de agenda.",
      workflow: [
        [
          "Websites",
          "Een behandeling kiezen",
          "Noor vergelijkt knippen en kleuren en kiest een stylist. Een koppeling met je huidige boekingssysteem kan haar direct naar de juiste behandeling leiden.",
          "Knippen & stylen · 45 min",
        ],
        [
          "Voice AI",
          "Een vraag tussendoor",
          "Als Noor liever belt, kan de receptionist straks de duur toelichten, een plek zoeken en twijfel over een kleurbehandeling aan de stylist doorgeven.",
          "Donderdag · 09:00",
        ],
        [
          "Core",
          "Een vertrouwde stoel",
          "De stylist krijgt de planning, kleurformule en bezoekgeschiedenis bij elkaar. Na afloop kan ze een passende termijn voor het volgende bezoek vastleggen.",
          "Noor · Vervolg na 6 weken",
        ],
        [
          "Pulse",
          "Terugkeer begrijpen",
          "Bekijk welke behandeling klanten online vinden en of ze binnen de geadviseerde termijn terugkomen. Gebruik dat inzicht voor je herinneringen.",
          "Behandeling → Herhaalbezoek",
        ],
      ],
      questions: [
        [
          "Kan mijn bestaande boekingssysteem blijven?",
          "Ja. We bekijken of je systeem een boekingslink, widget of koppeling biedt en kiezen de eenvoudigste route voor je klanten.",
        ],
        [
          "Kunnen jullie het werk van meerdere stylisten tonen?",
          "We kunnen per stylist een profiel met specialisaties en eigen werk ontwerpen. Jij bepaalt welke beelden worden gebruikt.",
        ],
        [
          "Kan ik straks kleurformules bewaren?",
          "Behandelgeschiedenis en persoonlijke voorkeuren maken deel uit van de plannen voor Core. Die functies zijn nog in ontwikkeling.",
        ],
      ],
    },
    motor: {
      title: "Laat het verschil in de lak zien.",
      lead: "Geef elke behandeling een eigen plek. Van een eerste lakinspectie tot een keramische coating begint een goede offerte met de juiste informatie.",
      action: "Bespreek je detailingwebsite",
      challenge: "Een aanvraag die bij de auto past.",
      text: "Een prijs zonder informatie over de lak zegt weinig. Leg de verschillen tussen polijsten, lakcorrectie en bescherming uit. Vraag bij de intake naar het model, de staat van de lak en het gewenste resultaat.",
      design:
        "AXIS zet de reflectie in de lak centraal. Een donkere beeldreeks laat het verschil tussen behandelingen zien. De intake vraagt gericht naar de auto en de gewenste afwerking.",
      workflow: [
        [
          "Websites",
          "Van resultaat naar aanvraag",
          "Een eigenaar ziet een lakcorrectie op een vergelijkbare coupé en stuurt een aanvraag met foto’s van lichte krasjes.",
          "Coupé · Lakcorrectie",
        ],
        [
          "Voice AI",
          "De werkplaats blijft bereikbaar",
          "Tijdens het polijsten kan de agent straks het model en de wensen vastleggen. Een specialist beoordeelt de schade en bepaalt de prijs.",
          "Terugbellen · Lakinspectie",
        ],
        [
          "Core",
          "Plan ook de droogtijd",
          "Verbind inspectiefoto’s, offerte en factuur aan één voertuig. Reserveer de werkplek tot de coating is uitgehard.",
          "Werkplek 02 · Tot 16:00",
        ],
        [
          "Pulse",
          "Van aanvraag naar opdracht",
          "Vergelijk aanvragen en geaccepteerde offertes per behandeling. Zie waar klanten vaak eerst nog extra uitleg nodig hebben.",
          "Offertes → Opdrachten",
        ],
      ],
      questions: [
        [
          "Moeten alle prijzen op de site staan?",
          "Nee. We kunnen vaste pakketten tonen en voor maatwerk een inspectie of offerteaanvraag aanbieden.",
        ],
        [
          "Kan ik voor- en nafoto’s laten zien?",
          "We kunnen beeldparen op dezelfde uitsnede presenteren en per project de stappen toelichten. We gebruiken materiaal dat je mag publiceren.",
        ],
        [
          "Kan de planning rekening houden met uitharden?",
          "We voorzien in Core tijd voor personeel en werkplekken apart. Deze planning is nog in ontwikkeling.",
        ],
      ],
    },
    coach: {
      title: "Maak de stap naar de eerste training kleiner.",
      lead: "Geef toekomstige sporters een beeld van je aanpak en laat ze ontdekken welke begeleiding bij hun doel en agenda past.",
      action: "Bespreek je coachingwebsite",
      challenge: "Een intake begint met vertrouwen.",
      text: "Wie wil starten, vraagt zich af welk niveau nodig is, hoe vaak je traint en wat een traject kost. Leg in gewone taal uit hoe een eerste sessie verloopt en welke opties er daarna zijn.",
      design:
        "STRIDE. combineert fotografie in beweging met stevige letters en een helder kleuraccent. De bezoeker kiest een trainingsdoel en kan zonder omweg een kennismaking aanvragen.",
      workflow: [
        [
          "Websites",
          "Een passend traject",
          "Mila vergelijkt individuele coaching met trainen in een kleine groep en vraagt een intake aan voor krachttraining.",
          "Intake · Krachttraining",
        ],
        [
          "Voice AI",
          "Ook tijdens de sessie",
          "Een beller kan straks beschikbare intaketijden opvragen en een kennismaking laten inplannen terwijl jij training geeft.",
          "Kennismaking · 30 min",
        ],
        [
          "Core",
          "Van doel naar programma",
          "Leg iemands doel vast, boek trainingen uit een rittenkaart en plan een evaluatie voordat de laatste sessie is gebruikt.",
          "Mila · Training 6 van 10",
        ],
        [
          "Pulse",
          "Kijk verder dan de intake",
          "Zie welke programma’s van een kennismaking tot een vervolgtraject leiden. Pas de uitleg op je aanbodpagina aan als mensen afhaken.",
          "Intake → Vervolgtraject",
        ],
      ],
      questions: [
        [
          "Kan ik zowel groepslessen als privétraining tonen?",
          "Ja. We kunnen capaciteit, tijden en de opbouw van verschillende trainingsvormen apart uitleggen.",
        ],
        [
          "Kan mijn huidige agenda gekoppeld worden?",
          "We bekijken of je planningssysteem een link of integratie ondersteunt. Een nieuwe agenda is geen vereiste voor een website.",
        ],
        [
          "Kunnen sporters hun sessietegoed zien?",
          "Een klantportaal met inzicht in resterende sessies hoort bij de plannen voor Core. Dat is nog geen beschikbare functie.",
        ],
      ],
    },
  },
  en: {
    salon: {
      title: "Your salon starts before the first visit.",
      lead: "Let people explore your stylists’ work at home, choose a treatment and find an appointment that fits.",
      action: "Discuss your salon website",
      challenge: "Fewer interruptions between treatments.",
      text: "How long does balayage take? Do I need a consultation? These questions often come in while someone is in the chair. Give each service a clear description, price and time estimate on your website.",
      design:
        "For Salon Lune, warm portraits and quiet typography set the tone. Each look leads to the treatment behind it and a direct route to book.",
      workflow: [
        [
          "Websites",
          "Choose a treatment",
          "Noor compares a cut and a colour service and chooses a stylist. An integration can take her straight to the right service in your current booking system.",
          "Cut & style · 45 min",
        ],
        [
          "Voice AI",
          "A quick question",
          "If Noor calls, the planned receptionist could explain timings, find an opening and pass a colour question to the stylist.",
          "Thursday · 09:00",
        ],
        [
          "Core",
          "A familiar chair",
          "Keep the schedule, colour formula and visit history together. After the treatment, note when to suggest the next visit.",
          "Noor · Follow up in 6 weeks",
        ],
        [
          "Pulse",
          "Understand return visits",
          "See which services people discover online and whether they return within the recommended interval. Use that insight to time reminders.",
          "Treatment → Return visit",
        ],
      ],
      questions: [
        [
          "Can I keep my booking system?",
          "Yes. We check whether it supports a link, widget or integration and choose the simplest route for your clients.",
        ],
        [
          "Can you show work by different stylists?",
          "Each stylist can have a profile with their specialities and portfolio. You choose the images.",
        ],
        [
          "Will I be able to save colour formulas?",
          "Treatment history and individual preferences are planned for Core. They are still in development.",
        ],
      ],
    },
    motor: {
      title: "Show the difference in the finish.",
      lead: "Give each service room to shine. From a paint inspection to a ceramic coating, a good quote starts with the right information.",
      action: "Discuss your detailing website",
      challenge: "A request tailored to the vehicle.",
      text: "A price alone means little without knowing the condition of the paint. Explain polishing, correction and protection, then ask for the model, condition and finish the owner wants.",
      design:
        "AXIS puts the reflection in the paint centre stage. A dark photo sequence shows what each treatment achieves. The enquiry form focuses on the car and the finish.",
      workflow: [
        [
          "Websites",
          "From finish to enquiry",
          "An owner sees paint correction on a similar coupé and shares photos of light scratches with a quote request.",
          "Coupé · Paint correction",
        ],
        [
          "Voice AI",
          "Keep the workshop reachable",
          "While you polish, the agent could take the vehicle details and brief. Your specialist inspects the damage and sets the price.",
          "Call back · Paint inspection",
        ],
        [
          "Core",
          "Allow for curing time",
          "Keep inspection photos, a quote and an invoice with the vehicle. Reserve the bay until the coating has cured.",
          "Bay 02 · Until 16:00",
        ],
        [
          "Pulse",
          "From quote to job",
          "Compare enquiries and accepted quotes by treatment. Identify services that might need a clearer explanation.",
          "Quotes → Confirmed jobs",
        ],
      ],
      questions: [
        [
          "Do I need to list fixed prices?",
          "No. We can show standard packages and direct custom work to an inspection or a quote request.",
        ],
        [
          "Can I show before and after photos?",
          "We can align paired images and explain each stage of the job. We use material you have permission to publish.",
        ],
        [
          "Can the schedule allow for curing time?",
          "Separate scheduling for staff and work bays is part of the plan for Core. It is still in development.",
        ],
      ],
    },
    coach: {
      title: "Make the first session feel possible.",
      lead: "Show future clients how you coach and help them find a programme that fits their goals and schedule.",
      action: "Discuss your coaching website",
      challenge: "Trust starts before the consultation.",
      text: "People want to know what level to start at, how often to train and what it costs. Walk them through a first session and explain the options that follow.",
      design:
        "STRIDE. pairs movement photography with heavy type and a sharp colour accent. Visitors can choose a training goal and go straight to an introductory session.",
      workflow: [
        [
          "Websites",
          "Choose a programme",
          "Mila compares personal coaching with a small group and requests a strength training consultation.",
          "Consultation · Strength",
        ],
        [
          "Voice AI",
          "Stay focused on the session",
          "A caller could ask for available times and arrange a consultation while you coach.",
          "Introduction · 30 min",
        ],
        [
          "Core",
          "From goal to programme",
          "Save the client’s goal, deduct sessions from a pack and book a review before the last session.",
          "Mila · Session 6 of 10",
        ],
        [
          "Pulse",
          "Look beyond the first meeting",
          "See which programmes lead from an introduction to ongoing coaching. Improve the explanation where people drop out.",
          "Consultation → Programme",
        ],
      ],
      questions: [
        [
          "Can I feature group and private training?",
          "Yes. We can explain class sizes, times and the structure of each training format separately.",
        ],
        [
          "Can my current calendar connect?",
          "We check whether your scheduling tool offers a link or integration. You can keep your calendar when commissioning a website.",
        ],
        [
          "Will athletes be able to check their balance?",
          "A customer portal showing remaining sessions is planned for Core. That feature is still in development.",
        ],
      ],
    },
  },
};
