import type { Metadata } from "next";
import localFont from "next/font/local";
import Study from "./study";
import "@/app/home.css";
import "./study.css";

export const metadata: Metadata = {
  title: { absolute: "Bera — Identiteitsstudie" },
  description: "Een tijdelijke verkenning van zes beeldmerken en woordmerken voor Bera.",
  robots: { index: false, follow: false, nocache: true },
};

const serif = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      style: "italic",
    },
  ],
  weight: "400",
  variable: "--editorial",
});

export default function Brand() {
  return (
    <div className={"labs study " + serif.variable}>
      <Study />
    </div>
  );
}
