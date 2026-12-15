"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Copy, Download } from "lucide-react";
import { productIds, products } from "@/lib/site";
import type { Locale } from "@/lib/home/locales";

export default function Message({
  email,
  locale,
  plans,
}: {
  email: string | null;
  locale: Locale;
  plans: { product: string; id: string; name: string }[];
}) {
  const nl = locale === "nl";
  const params = useSearchParams();
  const requested = params.get("product");
  const product =
    requested === "voice-ai"
      ? "echo"
      : requested === "hosting" || requested === "flow"
        ? requested
        : productIds.find((id) => id === requested);
  const plan = params.get("plan");
  const selectedPlan = plans.find((item) => item.product === product && item.id === plan)?.name;
  const key = product || "general";
  const topics = [
    { id: "general", label: nl ? "Algemene vraag" : "General enquiry" },
    { id: "hosting", label: nl ? "Hosting en onderhoud" : "Hosting and maintenance" },
    ...productIds.map((id) => ({
      id,
      label:
        id === "websites"
          ? nl
            ? "Een website op maat"
            : "A custom website"
          : (nl ? "Interesse in " : "Interest in ") + products[id].name,
    })),
    { id: "flow", label: nl ? "Interesse in Flow" : "Interest in Flow" },
  ].map((item) =>
    item.id === product && selectedPlan ? { ...item, label: item.label + " · " + selectedPlan } : item,
  );
  const [topic, setTopic] = useState(key);
  const software = productIds.find((id) => id === topic && id !== "websites");
  const activeName = topic === "flow" ? "Flow" : software && products[software].name;
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [manualDraft, setManualDraft] = useState("");

  async function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setManualDraft("");
    const data = new FormData(e.currentTarget);
    const subject = topics.find((item) => item.id === data.get("topic"))!.label;
    const updates =
      activeName && data.has("updates")
        ? (nl ? "\nHoud me op de hoogte van " : "\nPlease send me updates about ") + activeName + "."
        : "";
    const body =
      message.trim() + updates + "\n\n" + String(data.get("name")).trim() + "\n" + data.get("email");
    const text = subject + "\n\n" + body;
    if (!message.trim() || !String(data.get("name")).trim()) {
      setStatus(nl ? "Vul je naam en een bericht in." : "Enter a name and a message to continue.");
      return;
    }
    const action = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (action === "mail" && email) {
      window.location.href =
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      setStatus(
        nl
          ? "Verstuur je bericht in je e-mailapp. Opent die niet? Kopieer dan het concept."
          : "Finish sending in your email app. If it didn’t open, copy the draft instead.",
      );
    } else if (action === "save") {
      const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
      const link = document.createElement("a");
      link.download = "enquiry.txt";
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      setStatus(
        nl
          ? "Download aangevraagd. Er is niets verstuurd."
          : "Download requested. Nothing has been sent.",
      );
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setStatus(
          nl ? "Concept gekopieerd. Er is niets verstuurd." : "Draft copied. Nothing has been sent.",
        );
      } catch {
        setManualDraft(text);
        setStatus(
          nl
            ? "Selecteer en kopieer het concept hieronder."
            : "Automatic copying is unavailable. Select the full draft below to copy it manually.",
        );
      }
    }
  }

  return (
    <form
      className="message"
      onSubmit={prepare}
      onInput={() => {
        setStatus("");
        setManualDraft("");
      }}
      autoComplete="on"
    >
      <label>
        {nl ? "Waar gaat je bericht over?" : "What’s your message about?"}
        <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((option) => (
            <option value={option.id} key={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <div className="contact-fields">
        <label>
          {nl ? "Je naam" : "Your name"}
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          {nl ? "E-mailadres" : "Email address"}
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
      </div>
      <label>
        {nl ? "Bericht" : "Message"}
        <textarea
          name="message"
          placeholder={
            activeName
              ? nl
                ? "Wat zou " + activeName + " voor je kunnen doen?"
                : "What would you like " + activeName + " to help with?"
              : topic === "hosting"
                ? nl
                  ? "Welke website wil je laten beheren?"
                  : "Which website would you like us to manage?"
                : nl
                  ? "Wat wil je met je website bereiken?"
                  : "What should your website help you achieve?"
          }
          rows={6}
          required
          maxLength={1200}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      {activeName && (
        <label className="updates">
          <input type="checkbox" key={activeName} name="updates" />
          <span>
            {nl
              ? "Zet in mijn bericht dat ik updates wil over "
              : "Include a request for updates about "}
            {activeName}.
          </span>
        </label>
      )}
      <div className="actions">
        {email ? (
          <button className="action accent" type="submit" value="mail">
            {nl ? "Open e-mailapp" : "Open email app"} <ArrowUpRight size={17} />
          </button>
        ) : (
          <button className="action accent" type="submit" value="save">
            {nl ? "Bewaar concept" : "Save draft"} <Download size={17} />
          </button>
        )}
        <button className="text-link" type="submit" value="copy">
          {nl ? "Kopieer concept" : "Copy draft"} <Copy size={16} />
        </button>
      </div>
      <p role="status">{status}</p>
      {manualDraft && (
        <label>
          {nl ? "Volledig concept" : "Full draft"}
          <textarea readOnly rows={6} onFocus={(e) => e.target.select()} value={manualDraft} />
        </label>
      )}
    </form>
  );
}
