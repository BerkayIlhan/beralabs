import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import copper from "@/assets/copper-wide.webp";
import { contact, type Locale } from "@/lib/home/locales";
import { planNames, plannedSoftware, services, softwareTiers, type Service } from "@/lib/pricing";
import { products } from "@/lib/site";
import { Eyebrow, FlowMark, ProductMark } from "./identity";
import { PricingArt } from "./pricing-art";
import "./pricing.css";

function euros(locale: Locale, price: number) {
  return new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-GB", {
    currency: "EUR",
    style: "currency",
    maximumFractionDigits: 0,
  }).format(price);
}

function ServiceRates({
  service,
  locale,
  number,
}: {
  service: Service;
  locale: Locale;
  number: number;
}) {
  const nl = locale === "nl";
  const once = service.period === "once";
  const period = once ? (nl ? "eenmalig" : "one-time") : nl ? "per maand" : "per month";
  return (
    <section
      id={service.id}
      className="service-rates rail lab-day ticks"
      aria-labelledby={service.id + "-title"}
    >
      <div>
        <Eyebrow>
          0{number}　/　{nl ? "Nu beschikbaar" : "Available now"}
        </Eyebrow>
        <h2 id={service.id + "-title"}>{service.title[locale]}</h2>
        <p className="intro">{service.description[locale]}</p>
      </div>
      <div className="rate-list">
        {service.plans.map(({ id, copy, price, from }, i) => (
          <details key={id} open={i === 0}>
            <summary>
              <span className="rate-name">
                {planNames[id]}
                <small>{copy[locale].scope}</small>
              </span>
              <span className="rate-amount">
                {from && <span>{nl ? "vanaf" : "from"} </span>}
                {euros(locale, price)}
                <small>{period}</small>
              </span>
              <span className="rate-toggle" aria-hidden="true" />
            </summary>
            <div className="rate-inclusions">
              <ul>
                {copy[locale].features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link className="text-link" href={contact(locale, service.id) + "&plan=" + id}>
                {nl ? "Bespreek" : "Discuss"} {planNames[id]}
                <span className="sr-only">{service.title[locale]}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </details>
        ))}
        <p className="rate-tax">
          {nl ? "Alle bedragen zijn exclusief btw." : "All prices exclude VAT."}
        </p>
      </div>
    </section>
  );
}

function SoftwareRates({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  return (
    <section className="software-rates lab-night" id="software" aria-labelledby="software-title">
      <div className="rail ticks">
        <div className="software-heading">
          <div>
            <Eyebrow>
              0{services.length + 1}　/　{nl ? "In ontwikkeling" : "In development"}
            </Eyebrow>
            <h2 id="software-title">Software</h2>
          </div>
          <p className="intro" id="software-note">
            {nl
              ? "Core, Pulse, Echo en Flow zijn nog in ontwikkeling. De verwachte maandprijzen zijn exclusief btw en kunnen voor de lancering veranderen."
              : "Core, Pulse, Echo and Flow are in development. Indicative monthly prices exclude VAT and may change before launch."}
          </p>
        </div>
        <table aria-labelledby="software-title" aria-describedby="software-note">
          <thead>
            <tr>
              <th scope="col" className="mono">
                {nl ? "Richtprijzen · excl. btw" : "Indicative prices · excl. VAT"}
              </th>
              {softwareTiers.map((tier) => (
                <th key={tier} scope="col">
                  {planNames[tier]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plannedSoftware.map(({ id, monthly, description, usage }) => {
              const name = id === "flow" ? "Flow" : products[id].name;
              return (
                <tr key={id}>
                  <th scope="row" aria-label={name}>
                    <span className="rate-product">
                      {id === "flow" ? <FlowMark /> : <ProductMark id={id} />}
                      {name}
                    </span>
                    <span className="rate-description">{description[locale]}</span>
                    {usage && <span className="rate-usage">{usage[locale]}</span>}
                    <Link href={contact(locale, id)} className="text-link">
                      {nl ? "Toon interesse in " : "Express interest in "}
                      {name}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </th>
                  {softwareTiers.map((tier) => (
                    <td key={tier}>
                      <span className="tier-label" aria-hidden="true">
                        {planNames[tier]}
                      </span>
                      {euros(locale, monthly[tier])}
                      <small>{nl ? "per maand" : "per month"}</small>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Pricing({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  const sections = [
    ...services.map((s) => ({ id: s.id, title: s.title[locale] })),
    { id: "software", title: "Software" },
  ];
  const starting = (id: Service["id"]) =>
    euros(locale, Math.min(...services.find((s) => s.id === id)!.plans.map((p) => p.price)));
  return (
    <div className="pricing">
      <section className="pricing-cover lab-night">
        <Image className="pricing-ambient" src={copper} alt="" unoptimized loading="eager" />
        <div className="rail">
          <div className="pricing-lead">
            <div>
              <Eyebrow>{nl ? "Prijzen" : "Pricing"}</Eyebrow>
              <h1>
                {nl ? "Heldere prijzen." : "Clear pricing."}{" "}
                <em>{nl ? "Voor elke fase." : "For every stage."}</em>
              </h1>
              <p className="intro">
                {nl ? (
                  <>
                    Een website op maat vanaf {starting("websites")} eenmalig.{" "}
                    <span>Hosting en onderhoud vanaf {starting("hosting")} per maand.</span>
                  </>
                ) : (
                  <>
                    A custom website from {starting("websites")}, paid once.{" "}
                    <span>Hosting and maintenance from {starting("hosting")} per month.</span>
                  </>
                )}
              </p>
            </div>
            <PricingArt />
          </div>
          <nav aria-label={nl ? "Naar de prijzen voor" : "Jump to pricing for"} className="rate-index">
            {sections.map(({ id, title }, i) => (
              <a key={id} href={"#" + id}>
                <span className="mono" aria-hidden="true">
                  0{i + 1}
                </span>
                {title}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            ))}
            <span className="mono">{nl ? "Exclusief btw" : "Excluding VAT"}</span>
          </nav>
        </div>
      </section>
      {services.map((service, i) => (
        <ServiceRates key={service.id} service={service} locale={locale} number={i + 1} />
      ))}
      <SoftwareRates locale={locale} />
    </div>
  );
}
