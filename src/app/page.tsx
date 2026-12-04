"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { HeroSection } from "@/components/landing/HeroSection";
import { PricingCalculatorSection } from "@/components/landing/PricingCalculatorSection";
import { TechnicalShowcaseSection } from "@/components/landing/TechnicalShowcaseSection";
import { ReviewsSection } from "@/components/landing/ReviewsSection";
import { CoverageFaqSection } from "@/components/landing/CoverageFaqSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";

export default function HomePage() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    "instalacao",
  ]);

  const handleSelectFromHero = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
  };

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection onSelectService={handleSelectFromHero} />
        <PricingCalculatorSection
          selectedIds={selectedServiceIds}
          onToggleService={handleToggleService}
        />
        <TechnicalShowcaseSection />
        <ReviewsSection />
        <CoverageFaqSection />
        <FinalCtaSection />
      </main>
    </div>
  );
}
