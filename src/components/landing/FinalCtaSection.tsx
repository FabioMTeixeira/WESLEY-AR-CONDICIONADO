"use client";

import { useEffect, useState } from "react";
import { DotOrbit } from "@paper-design/shaders-react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/wesley";

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className="h-4 w-4 text-cyan-300"
    >
      <rect width="20" height="20" x="2" y="2" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FinalCtaSection() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const directWhatsApp = buildWhatsAppUrl(
    "Olá, Wesley! Gostaria de agendar um atendimento de ar-condicionado."
  );

  return (
    <>
      <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true">
          <DotOrbit
            colorBack="#0B1F3A"
            colors={["#0E7490", "#22D3EE", "#1E3A5F"]}
            size={0.14}
            sizeRange={0.3}
            spreading={0.8}
            stepsPerColor={2}
            speed={reducedMotion ? 0 : 0.35}
            style={{ width: "100%", height: "100%" }}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/90"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 border border-white/15 bg-primary/70 p-6 backdrop-blur-sm sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="font-mono inline-block border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-200">
                Orçamento Direto com Wesley
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Pronto para instalar ou higienizar seu ar-condicionado com segurança?
              </h2>
              <p className="max-w-[52ch] text-sm leading-relaxed text-white/80 sm:text-base">
                Envie uma mensagem informando o modelo do aparelho ou local em
                Caraguatatuba e região para confirmarmos o melhor horário de
                atendimento.
              </p>
              <p className="font-caligrafia text-3xl text-cyan-200">
                Qualidade, técnica e segurança em cada serviço.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 bg-accent px-5 py-4 text-sm font-bold text-accent-foreground transition-colors hover:bg-cyan-600"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chamar no WhatsApp · {BUSINESS_INFO.phoneDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <span className="inline-flex items-center gap-2.5">
                  <InstagramIcon />
                  <span>Instagram {BUSINESS_INFO.instagramHandle}</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>Perfil 5,0 ★ (151 avaliações) no Google Maps</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#071529] py-8 text-white/75">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display font-bold text-white">
              WESLEY AR CONDICIONADO · CARAGUATATUBA
            </p>
            <p className="mt-1 font-mono text-xs text-white/70">
              {BUSINESS_INFO.hoursSummary} · Litoral Norte de SP
            </p>
          </div>
          <p className="font-mono text-xs text-white/70">
            {BUSINESS_INFO.phoneDisplay} · {BUSINESS_INFO.instagramHandle}
          </p>
        </div>
      </footer>
    </>
  );
}
