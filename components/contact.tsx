import { Suspense } from "react";
import Message from "@/app/contact/message";
import { company } from "@/lib/site";
import { Eyebrow } from "./identity";
import type { Content } from "@/lib/products";

export default function Contact({ locale, t }: Content) {
  const nl = locale === "nl";
  return (
    <section className="rail pad-lab contact">
      <div>
        <Eyebrow>{t.footer.contact} · Bera Labs</Eyebrow>
        <h1 className="display">{nl ? "Waar wil je aan werken?" : "What are you working on?"}</h1>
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
        <Message locale={locale} sectors={t.sectors} email={company.email} />
      </Suspense>
    </section>
  );
}
