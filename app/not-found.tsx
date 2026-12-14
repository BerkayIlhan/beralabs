"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "@/components/identity";
export default function NotFound() {
  const english = usePathname().startsWith("/en/");
  return (
    <main className="rail pad ticks">
      <Eyebrow>404</Eyebrow>
      <h1 className="my-9">{english ? "Page not found." : "Pagina niet gevonden."}</h1>
      <Link href={english ? "/en" : "/"} className="action dark">
        <ArrowLeft size={18} />
        {english ? "Back home" : "Terug naar de startpagina"}
      </Link>
    </main>
  );
}
