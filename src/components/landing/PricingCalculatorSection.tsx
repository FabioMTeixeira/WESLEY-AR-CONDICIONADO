"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Info, MessageCircle, Minus, Plus } from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES_PRICING,
  buildWhatsAppUrl,
} from "@/data/wesley";
import { cn } from "@/lib/utils";

interface PricingCalculatorSectionProps {
  selectedIds: string[];
  onToggleService: (id: string) => void;
}

const BTU_OPTIONS = [
  "9.000 / 12.000 BTUs",
  "18.000 / 24.000 BTUs",
  "Outro / A confirmar",
];

const CITY_OPTIONS = [
  "Caraguatatuba",
  "São Sebastião",
  "Ubatuba",
  "Ilhabela",
];

export function PricingCalculatorSection({
  selectedIds,
  onToggleService,
}: PricingCalculatorSectionProps) {
  const [infraMeters, setInfraMeters] = useState(3);
  const [btuCapacity, setBtuCapacity] = useState(BTU_OPTIONS[0]);
  const [selectedCity, setSelectedCity] = useState(CITY_OPTIONS[0]);

  const selectedServices = SERVICES_PRICING.filter((s) =>
    selectedIds.includes(s.id)
  );

  const estimatedTotal = selectedServices.reduce((acc, service) => {
    if (service.perMeter) {
      return acc + service.startingPrice * infraMeters;
    }
    return acc + service.startingPrice;
  }, 0);

  const whatsappMessage = (() => {
    if (selectedServices.length === 0) {
      return `Olá, Wesley! Gostaria de solicitar um orçamento em ${selectedCity} (${btuCapacity}).`;
    }
    const itemsText = selectedServices
      .map((s) =>
        s.perMeter
          ? `• ${s.name} (${infraMeters}m lineares — a partir de R$ ${s.startingPrice * infraMeters})`
          : `• ${s.name} (a partir de R$ ${s.startingPrice})`
      )
      .join("\n");

    return `Olá, Wesley! Vi a tabela de valores iniciais no site e gostaria de um orçamento:\n\n${itemsText}\n\n• Capacidade: ${btuCapacity}\n• Cidade: ${selectedCity}\n• Estimativa inicial somada: a partir de R$ ${estimatedTotal}\n\nPoderia confirmar os detalhes para o meu atendimento?`;
  })();

  return (
    <section id="valores" className="border-b border-border bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="font-mono inline-block border border-border bg-background px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Tabela Oficial · Valores Iniciais
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Preços claros antes mesmo da visita técnica
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Selecione abaixo os serviços que você precisa para montar uma prévia
            personalizada e enviar direto para o WhatsApp do Wesley.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 7 columns: Interactive pricing rows */}
          <div className="divide-y divide-border border border-border bg-background lg:col-span-7">
            {SERVICES_PRICING.map((service, index) => {
              const isSelected = selectedIds.includes(service.id);

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className={cn(
                    "p-5 transition-colors sm:p-6",
                    isSelected ? "bg-white" : "bg-background/60 hover:bg-white/80"
                  )}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-lg font-bold text-foreground sm:text-xl">
                          {service.name}
                        </h3>
                        {service.highlight && (
                          <span className="font-mono border border-accent/30 bg-accent/10 px-2 py-0.5 text-xs font-semibold uppercase text-accent">
                            Mais procurado
                          </span>
                        )}
                      </div>
                      <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                        {service.summary}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-foreground/85 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-border pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                      <div className="sm:text-right">
                        <span className="font-mono block text-xs uppercase tracking-wider text-muted-foreground">
                          {service.unitLabel}
                        </span>
                        <span className="font-mono text-2xl font-bold tracking-tight text-foreground">
                          {service.priceLabel}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        aria-pressed={isSelected}
                        className={cn(
                          "inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                          isSelected
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-primary bg-white text-primary hover:bg-secondary"
                        )}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Incluído</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Incluir</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Stepper for linear meters when Infraestrutura is selected */}
                  {service.perMeter && isSelected && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-accent/30 bg-secondary/60 px-4 py-3">
                      <div>
                        <p className="text-xs font-semibold text-foreground">
                          Metragem estimada de infraestrutura
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {infraMeters}m × R$ {service.startingPrice} = a partir de R${" "}
                          {infraMeters * service.startingPrice}
                        </p>
                      </div>
                      <div className="flex items-center border border-border bg-white">
                        <button
                          type="button"
                          onClick={() => setInfraMeters((m) => Math.max(1, m - 1))}
                          aria-label="Diminuir metragem"
                          className="flex h-9 w-9 items-center justify-center border-r border-border text-foreground hover:bg-secondary"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono w-14 text-center text-sm font-bold text-foreground">
                          {infraMeters}m
                        </span>
                        <button
                          type="button"
                          onClick={() => setInfraMeters((m) => Math.min(25, m + 1))}
                          aria-label="Aumentar metragem"
                          className="flex h-9 w-9 items-center justify-center border-l border-border text-foreground hover:bg-secondary"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right 5 columns: Sticky Summary & WhatsApp Sender */}
          <div className="border border-primary bg-primary p-6 text-primary-foreground lg:sticky lg:top-24 lg:col-span-5 sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Simulador de Atendimento
                </span>
                <h3 className="font-display mt-1 text-xl font-bold text-white">
                  Seu orçamento prévio
                </h3>
              </div>
              <span className="font-handwriting text-lg text-cyan-200">
                Resposta rápida
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {/* Equipment Capacity */}
              <div>
                <p className="font-mono mb-2 text-xs uppercase tracking-wider text-white/75">
                  Capacidade do aparelho
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {BTU_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setBtuCapacity(option)}
                      className={cn(
                        "border px-2.5 py-2 text-left text-xs font-medium transition-colors",
                        btuCapacity === option
                          ? "border-cyan-300 bg-white text-primary font-semibold"
                          : "border-white/20 bg-white/5 text-white/85 hover:bg-white/10"
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* City Selection */}
              <div>
                <p className="font-mono mb-2 text-xs uppercase tracking-wider text-white/75">
                  Cidade no Litoral Norte
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CITY_OPTIONS.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={cn(
                        "border px-3 py-2 text-left text-xs font-medium transition-colors",
                        selectedCity === city
                          ? "border-cyan-300 bg-white text-primary font-semibold"
                          : "border-white/20 bg-white/5 text-white/85 hover:bg-white/10"
                      )}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected services list */}
              <div className="border-t border-white/15 pt-4">
                <p className="font-mono mb-2 text-xs uppercase tracking-wider text-white/75">
                  Serviços selecionados ({selectedServices.length})
                </p>
                {selectedServices.length === 0 ? (
                  <p className="border border-dashed border-white/25 p-3 text-xs text-white/75">
                    Clique em “Incluir” em qualquer serviço ao lado para somar os
                    valores iniciais.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {selectedServices.map((s) => {
                      const rowPrice = s.perMeter
                        ? s.startingPrice * infraMeters
                        : s.startingPrice;
                      return (
                        <li
                          key={s.id}
                          className="flex items-center justify-between gap-2 text-sm"
                        >
                          <span className="text-white/90">
                            {s.shortName}
                            {s.perMeter ? ` (${infraMeters}m)` : ""}
                          </span>
                          <span className="font-mono font-semibold text-cyan-300">
                            R$ {rowPrice}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Total estimate */}
              <div className="border border-white/20 bg-white/10 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-white/80">
                    Total inicial estimado
                  </span>
                  <span className="font-mono text-3xl font-bold text-white">
                    {estimatedTotal > 0 ? `R$ ${estimatedTotal}` : "Sob consulta"}
                  </span>
                </div>
                <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-white/80">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span>{BUSINESS_INFO.pricingDisclaimer}</span>
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 bg-accent px-5 py-4 text-sm font-bold text-accent-foreground transition-colors hover:bg-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enviar orçamento no WhatsApp</span>
              </a>

              <p className="text-center font-mono text-xs text-white/75">
                {BUSINESS_INFO.installmentNote} · {BUSINESS_INFO.hoursSummary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
