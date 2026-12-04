"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { DotOrbit } from "@paper-design/shaders-react";
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Star } from "lucide-react";
import MediaBetweenText from "@/components/fancy/blocks/media-between-text";
import ScrambleIn from "@/components/fancy/text/scramble-in";
import NumberTicker from "@/components/fancy/text/basic-number-ticker";
import { BUSINESS_INFO, SERVICES_PRICING, buildWhatsAppUrl } from "@/data/wesley";

interface HeroSectionProps {
  onSelectService: (serviceId: string) => void;
}

export function HeroSection({ onSelectService }: HeroSectionProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const whatsappHeroHref = buildWhatsAppUrl(
    "Olá, Wesley! Vi os valores iniciais no site e gostaria de agendar um orçamento em Caraguatatuba."
  );

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Paper Shaders animated orbital background */}
      <div className="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">
        <DotOrbit
          colorBack="#F3F6FA"
          colors={["#0E7490", "#0B1F3A", "#94A3B8"]}
          size={0.14}
          sizeRange={0.35}
          spreading={0.85}
          stepsPerColor={2}
          speed={reducedMotion ? 0 : 0.45}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Contrast scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background/95"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8 lg:pt-14">
        {/* Top architectural status bar */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-border bg-white/90 px-3.5 py-2.5 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!reducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-60" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 bg-accent" />
            </span>
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-foreground">
              {reducedMotion ? (
                "CARAGUATATUBA & LITORAL NORTE · SEG A SÁB 08H–18H"
              ) : (
                <ScrambleIn
                  text="CARAGUATATUBA & LITORAL NORTE · SEG A SÁB 08H–18H"
                  scrambleSpeed={28}
                  scrambledLetterCount={3}
                  scrambledClassName="text-accent"
                />
              )}
            </span>
          </div>

          <div className="flex items-center gap-2 border-l border-border pl-3">
            <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="font-mono text-xs font-semibold text-foreground">
              {BUSINESS_INFO.ratingDisplay} ·{" "}
              {reducedMotion ? (
                BUSINESS_INFO.totalReviews
              ) : (
                <NumberTicker
                  from={0}
                  target={BUSINESS_INFO.totalReviews}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                />
              )}{" "}
              avaliações no Google
            </span>
          </div>
        </motion.div>

        {/* Kinetic Hero Headline with MediaBetweenText */}
        <div className="space-y-6">
          <div className="hidden md:block">
            <h1 className="sr-only">
              Wesley Ar Condicionado em Caraguatatuba: Qualidade, técnica e segurança em cada serviço
            </h1>
            <MediaBetweenText
              firstText="Qualidade, técnica"
              secondText="e segurança."
              mediaUrl="/images/hero-instalacao-split.jpg"
              mediaType="image"
              alt="Ambiente residencial em Caraguatatuba climatizado com split inverter instalado pela Wesley Ar Condicionado"
              triggerType="inView"
              as="span"
              className="flex items-center gap-3 lg:gap-5"
              leftTextClassName="font-display text-3xl font-bold tracking-tight text-foreground lg:text-5xl xl:text-[3.75rem] whitespace-nowrap"
              rightTextClassName="font-display text-3xl font-bold tracking-tight text-accent lg:text-5xl xl:text-[3.75rem] whitespace-nowrap"
              mediaContainerClassName="h-20 lg:h-28 overflow-hidden border border-border bg-white shrink-0"
              animationVariants={{
                initial: reducedMotion ? { width: 180, opacity: 1 } : { width: 0, opacity: 0 },
                animate: {
                  width: 180,
                  opacity: 1,
                  transition: reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.75, type: "spring", bounce: 0.15, delay: 0.15 },
                },
              }}
            />
          </div>

          {/* Mobile responsive kinetic headline + expanding frame */}
          <div className="space-y-4 md:hidden">
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl"
            >
              Qualidade, técnica{" "}
              <span className="text-accent">e segurança</span> em cada serviço.
            </motion.h1>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative aspect-[16/10] w-full overflow-hidden border border-border bg-white"
            >
              <Image
                src="/images/hero-instalacao-split.jpg"
                alt="Sala residencial climatizada com split inverter instalado em Caraguatatuba"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Subtitle & Primary CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid gap-6 border-t border-border pt-6 lg:grid-cols-12 lg:items-end"
          >
            <div className="space-y-3 lg:col-span-7">
              <p className="font-handwriting text-xl font-medium text-accent sm:text-2xl">
                Valores iniciais transparentes desde o primeiro contato
              </p>
              <p className="max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Instalação, higienização, infraestrutura em cobre, recarga de gás e
                desinstalação com recolhimento em Caraguatatuba e Litoral Norte —
                execução limpa, vácuo digital e{" "}
                <strong className="font-semibold text-foreground">
                  151 avaliações 5 estrelas
                </strong>
                .
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href="#valores"
                className="inline-flex items-center justify-center gap-2 bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Simular meu orçamento</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappHeroHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-primary bg-white px-5 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Chamar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Animated Live Price Strip right on the Home screen */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-8 border border-border bg-white/95 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/70 px-4 py-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Valores iniciais dos serviços · Clique para incluir no orçamento
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS_INFO.installmentNote}
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {SERVICES_PRICING.map((service, index) => (
              <motion.button
                key={service.id}
                type="button"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: reducedMotion ? 0 : 0.35 + index * 0.07,
                }}
                onClick={() => {
                  onSelectService(service.id);
                  document
                    .getElementById("valores")
                    ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
                }}
                className="group flex flex-col justify-between border-b border-border/70 p-4 text-left transition-colors hover:bg-secondary/60 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent sm:border-r lg:border-b-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-semibold leading-snug text-foreground">
                    {service.shortName}
                  </p>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-mono text-xs text-muted-foreground">
                    a partir de
                  </span>
                </div>
                <p className="font-mono text-2xl font-bold tracking-tight text-accent">
                  R${" "}
                  {reducedMotion ? (
                    service.startingPrice
                  ) : (
                    <NumberTicker
                      from={Math.max(50, service.startingPrice - 120)}
                      target={service.startingPrice}
                      transition={{
                        duration: 1.1,
                        delay: 0.35 + index * 0.08,
                        ease: "easeOut",
                      }}
                    />
                  )}
                  {service.perMeter && (
                    <span className="ml-1 text-xs font-medium text-muted-foreground">
                      /m linear
                    </span>
                  )}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
