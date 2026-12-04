"use client";

import { useState } from "react";
import { ChevronDown, Clock, MapPin } from "lucide-react";
import { BUSINESS_INFO, FAQ_ITEMS } from "@/data/wesley";
import { cn } from "@/lib/utils";

export function CoverageFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 5 columns: Service Area & Hours */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <span className="font-mono inline-block border border-border bg-white px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                Área de Atuação & Horários
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Caraguatatuba e todo o Litoral Norte
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Atendimento presencial diretamente no imóvel ou empresa do
                cliente, com horário agendado e pontualidade.
              </p>
            </div>

            <div className="divide-y divide-border border border-border bg-white">
              {BUSINESS_INFO.serviceCities.map((item) => (
                <div
                  key={item.city}
                  className="flex items-start justify-between gap-4 p-4"
                >
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-bold text-foreground">
                        {item.city}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.note}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono shrink-0 border border-border bg-background px-2.5 py-1 text-xs font-semibold uppercase text-foreground">
                    {item.role}
                  </span>
                </div>
              ))}
            </div>

            <div className="border border-border bg-white p-5">
              <div className="flex items-center gap-2 text-accent">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Horário de Funcionamento
                </span>
              </div>
              <dl className="mt-3 divide-y divide-border/60 text-sm">
                {BUSINESS_INFO.hoursDetail.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between py-2"
                  >
                    <dt className="text-muted-foreground">{row.day}</dt>
                    <dd className="font-mono font-semibold text-foreground">
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right 7 columns: FAQ */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <span className="font-mono inline-block border border-border bg-white px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                Dúvidas Frequentes
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Perguntas sobre valores e atendimento
              </h2>
            </div>

            <div className="divide-y divide-border border border-border bg-white">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-background/60 sm:p-6"
                    >
                      <span className="font-display text-base font-bold text-foreground sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-accent transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-border/60 bg-background/50 px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:py-5 sm:text-base">
                        <p className="max-w-[56ch]">{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
