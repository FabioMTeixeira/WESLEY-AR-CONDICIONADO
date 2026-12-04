"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import BoxCarousel, {
  BoxCarouselRef,
  CarouselItem,
} from "@/components/fancy/carousel/box-carousel";
import { BRANDS_SERVICED, BUSINESS_INFO, TECHNICAL_SLIDES } from "@/data/wesley";
import { cn } from "@/lib/utils";

const CAROUSEL_ITEMS: CarouselItem[] = TECHNICAL_SLIDES.map((slide) => ({
  id: slide.id,
  type: "image",
  src: slide.image,
  alt: slide.alt,
}));

export function TechnicalShowcaseSection() {
  const carouselRef = useRef<BoxCarouselRef>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [boxSize, setBoxSize] = useState({ width: 320, height: 240 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);

    const updateSize = () => {
      const vw = window.innerWidth;
      if (vw < 420) {
        setBoxSize({ width: 296, height: 222 });
      } else if (vw < 768) {
        setBoxSize({ width: 360, height: 270 });
      } else if (vw < 1024) {
        setBoxSize({ width: 440, height: 330 });
      } else {
        setBoxSize({ width: 480, height: 360 });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => {
      mq.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const activeSlide = TECHNICAL_SLIDES[activeIndex] ?? TECHNICAL_SLIDES[0];

  return (
    <section id="execucao" className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="font-mono inline-block border border-border bg-white px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Execução Técnica · Padrão Wesley
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ferramenta certa, ambiente limpo e zero improviso
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            Arraste o bloco 3D ou use as setas para inspecionar os equipamentos,
            acabamentos e cuidados presentes em cada atendimento.
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive 3D BoxCarousel */}
          <div className="flex flex-col items-center border border-border bg-white p-5 sm:p-8 lg:col-span-6">
            <div className="mb-4 flex w-full items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-xs font-semibold text-foreground">
                EXIBINDO {activeSlide.code} / 0{TECHNICAL_SLIDES.length}
              </span>
              <span className="font-handwriting text-base text-accent">
                Gire ou arraste o cubo
              </span>
            </div>

            <div className="my-2 flex justify-center">
              <BoxCarousel
                ref={carouselRef}
                items={CAROUSEL_ITEMS}
                width={boxSize.width}
                height={boxSize.height}
                direction="left"
                autoPlay={!reducedMotion}
                autoPlayInterval={4200}
                onIndexChange={setActiveIndex}
                className="border border-border"
              />
            </div>

            <div className="mt-5 flex w-full items-center justify-between gap-4 border-t border-border pt-4">
              <div className="flex items-center gap-2">
                {TECHNICAL_SLIDES.map((slide, idx) => (
                  <span
                    key={slide.id}
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 transition-all",
                      idx === activeIndex
                        ? "w-8 bg-accent"
                        : "w-3 bg-border"
                    )}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => carouselRef.current?.prev()}
                  aria-label="Etapa técnica anterior"
                  className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => carouselRef.current?.next()}
                  aria-label="Próxima etapa técnica"
                  className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 6 columns: Synced specs & PetricorCaligrafia seal */}
          <div className="space-y-6 lg:col-span-6">
            <div className="border border-border bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-accent">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Etapa {activeSlide.code} · {activeSlide.subtitle}
                </span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-bold text-foreground sm:text-3xl">
                {activeSlide.title}
              </h3>

              <ul className="mt-5 space-y-3 border-t border-border pt-5">
                {activeSlide.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-center gap-3 text-sm font-medium text-foreground/90 sm:text-base"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brands serviced */}
            <div className="border border-border bg-white p-5 sm:p-6">
              <p className="font-mono mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Experiência multimarcas em sistemas Inverter & Convencionais
              </p>
              <div className="flex flex-wrap gap-2">
                {BRANDS_SERVICED.map((brand) => (
                  <span
                    key={brand}
                    className="border border-border bg-background px-3 py-1.5 font-display text-xs font-semibold text-foreground sm:text-sm"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* PetricorCaligrafia exclusive signature seal */}
            <div className="flex flex-col gap-3 border border-primary/20 bg-secondary/70 p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Compromisso de Atendimento
                </p>
                <p className="mt-1.5 text-base font-medium text-foreground">
                  “{BUSINESS_INFO.slogan}”
                </p>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-primary/10 pt-3">
                <span className="font-caligrafia text-3xl text-primary sm:text-4xl">
                  Wesley Ar-Condicionado
                </span>
                <span className="font-handwriting text-sm text-muted-foreground">
                  Caraguatatuba · SP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
