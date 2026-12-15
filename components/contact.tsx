import { Suspense } from "react";
import Message from "@/app/contact/message";
import { company } from "@/lib/site";
import { planNames, services } from "@/lib/pricing";
import { Eyebrow } from "./identity";
import type { Content } from "@/lib/products";

const servicePlans = services.flatMap((service) =>
  service.plans.map(({ id }) => ({
    product: service.id,
    id,
    name: planNames[id],
  })),
);

export default function Contact({ locale, t }: Content) {
  const nl = locale === "nl";
  return (
    <section className="rail pad-lab contact">
      <div>
        <Eyebrow>{t.footer.contact} · Bera Labs</Eyebrow>
        <h1>{nl ? "Waar wil je aan werken?" : "What are you working on?"}</h1>
        <p className="intro">
          {nl
            ? "Vertel ons over je bedrijf en wat er beter kan. Je kunt een website bespreken of aangeven welk product je wilt volgen."
            : "Tell us about your business and what you’d like to improve. Discuss a website or tell us which product you’d like to follow."}
        </p>
        {company.email ? (
          <a className="text-link" href={"mailto:" + company.email}>
            {company.email}
          </a>
        ) : (
          <p className="contact-status">
            {nl
              ? "Ons e-mailadres is nog niet gekoppeld. Je kunt een bericht opstellen, kopiëren of bewaren. Er wordt niets verzonden en je wordt nergens voor aangemeld."
              : "Our inbox isn’t connected yet. You can draft, copy or save your message here. Nothing is sent and you won’t be subscribed."}
          </p>
        )}
      </div>
      <Suspense fallback={<p>{nl ? "Formulier laden…" : "Loading form…"}</p>}>
        <Message locale={locale} email={company.email} plans={servicePlans} />
      </Suspense>
    </section>
  );
}
