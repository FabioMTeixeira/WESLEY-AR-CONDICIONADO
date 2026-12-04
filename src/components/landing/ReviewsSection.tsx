"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageSquareQuote, Star } from "lucide-react";
import MarqueeAlongSvgPath from "@/components/fancy/blocks/marquee-along-svg-path";
import NumberTicker from "@/components/fancy/text/basic-number-ticker";
import { BUSINESS_INFO, REAL_REVIEWS, REVIEW_TOPICS } from "@/data/wesley";

const WAVE_PATH =
  "M -220,90 C 160,25 560,155 960,90 C 1360,25 1740,145 2140,85";

const MARQUEE_TOPICS = REVIEW_TOPICS.slice(0, 6);

export function ReviewsSection() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="avaliacoes" className="border-b border-border bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Rating Summary */}
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-7">
            <span className="font-mono inline-block border border-border bg-background px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Reputação Verificada no Google
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              151 clientes. 151 notas cinco estrelas.
            </h2>
            <p className="max-w-[54ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Avaliações reais publicadas por moradores e empresas de
              Caraguatatuba e região destacando pontualidade, preço justo,
              honestidade e limpeza após o serviço.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 border border-border bg-background p-5 lg:col-span-5">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  5,0
                </span>
                <div className="flex items-center gap-1 text-amber-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {reducedMotion ? (
                  BUSINESS_INFO.totalReviews
                ) : (
                  <NumberTicker
                    from={0}
                    target={BUSINESS_INFO.totalReviews}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                )}{" "}
                avaliações reais · 100% 5 estrelas
              </p>
            </div>

            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-primary bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span>Ver no Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* SVG Curved Marquee of real Google review topics */}
        <div className="my-8 overflow-hidden border border-border bg-background px-4 py-5">
          {reducedMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {REVIEW_TOPICS.map((topic) => (
                <span
                  key={topic.label}
                  className="inline-flex items-center gap-2 border border-border bg-white px-3.5 py-2 font-mono text-xs font-medium text-foreground"
                >
                  <span>{topic.label}</span>
                  <span className="text-accent font-bold">({topic.count})</span>
                </span>
              ))}
            </div>
          ) : (
            <div className="relative h-36 w-full [&_[style*='offset-path']]:[offset-rotate:0deg]">
              <MarqueeAlongSvgPath
                path={WAVE_PATH}
                viewBox="0 0 1920 160"
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                showPath={false}
                className="h-full w-full"
                baseVelocity={3.8}
                slowdownOnHover
                slowDownFactor={0.15}
                repeat={1}
                enableRollingZIndex={false}
              >
                {MARQUEE_TOPICS.map((topic) => (
                  <div
                    key={topic.label}
                    className="inline-flex items-center gap-2 border border-border bg-white px-3.5 py-2 font-mono text-xs font-semibold text-foreground whitespace-nowrap"
                  >
                    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    <span>{topic.label}</span>
                    <span className="text-accent">({topic.count})</span>
                  </div>
                ))}
              </MarqueeAlongSvgPath>
            </div>
          )}
        </div>

        {/* Architectural Grid of Verbatim Google Reviews */}
        <div className="grid gap-0 border border-border md:grid-cols-2 lg:grid-cols-3">
          {REAL_REVIEWS.map((review, index) => (
            <article
              key={review.id}
              className={`flex flex-col justify-between border-b border-border bg-white p-6 sm:p-7 md:border-r ${
                index === 0 ? "lg:col-span-2 bg-background/60" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {review.author}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground">
                      {review.badge ? `${review.badge} · ` : ""}
                      {review.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 de 5 estrelas">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>

                {(review.priceTag || review.priceRange) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {review.priceTag && (
                      <span className="font-mono border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
                        {review.priceTag}
                      </span>
                    )}
                    {review.priceRange && (
                      <span className="font-mono border border-border bg-background px-2.5 py-1 text-xs text-foreground">
                        Faixa informada: {review.priceRange}
                      </span>
                    )}
                  </div>
                )}

                <blockquote className="mt-4 max-w-[54ch] text-sm leading-relaxed text-foreground/90 sm:text-base">
                  “{review.text}”
                </blockquote>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                <MessageSquareQuote className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-foreground">Resposta de Wesley:</strong>{" "}
                  “{review.ownerReply}”
                </span>
              </div>
            </article>
          ))}

          {/* 6th architectural summary cell balancing the 3-column grid */}
          <div className="flex flex-col justify-between bg-primary p-6 text-primary-foreground sm:p-7">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                Índice de Satisfação
              </span>
              <p className="font-display mt-3 text-2xl font-bold leading-snug text-white">
                Transparência no preço e capricho do orçamento à entrega.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Todas as 151 avaliações públicas registradas no Google Maps possuem
                nota máxima 5 estrelas.
              </p>
            </div>

            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-between border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-primary"
            >
              <span>Ler todas as 151 avaliações</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
