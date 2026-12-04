"use client";

import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/wesley";

function BrandMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M4 16A14 14 0 0 1 32 16H4Z" fill="#DC2626" />
      <path d="M4 20A14 14 0 0 0 32 20H4Z" fill="#0E7490" />
      <rect x="2" y="15.5" width="32" height="5" fill="#0B1F3A" />
      <circle cx="18" cy="10" r="2.2" fill="#FFFFFF" />
      <path
        d="M18 24.5V29.5M15.8 27H20.2"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

const NAV_LINKS = [
  { href: "#valores", label: "Valores" },
  { href: "#execucao", label: "Execução" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#duvidas", label: "Cobertura" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl(
    "Olá, Wesley! Gostaria de solicitar um orçamento de ar-condicionado em Caraguatatuba."
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandMark />
          <div className="leading-tight">
            <span className="font-display block text-sm font-bold tracking-tight text-foreground sm:text-base">
              WESLEY AR CONDICIONADO
            </span>
            <span className="font-mono block text-xs uppercase tracking-wider text-muted-foreground">
              Caraguatatuba · Litoral Norte
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span className="font-mono hidden text-xs text-muted-foreground xl:inline-flex items-center gap-1.5 border border-border bg-white px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 bg-emerald-600" aria-hidden="true" />
            {BUSINESS_INFO.hoursSummary}
          </span>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-border bg-white text-foreground md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border/60 py-2 text-sm font-medium text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
