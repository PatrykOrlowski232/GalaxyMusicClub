"use client";

import { VenueInquiryForm } from "@/components/VenueInquiryForm";
import { useLocale } from "@/hooks/useLocale";

export function VenueHireSection() {
  const { t } = useLocale();

  return (
    <section className="mt-16 border-t border-white/10 pt-10">
      <p className="text-xs tracking-[0.3em] text-galaxy-magenta uppercase">
        {t.venue.hireEyebrow}
      </p>
      <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl tracking-wide">
        {t.venue.hireTitle}
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-galaxy-muted">
        {t.venue.hireBody}
      </p>
      <div className="mt-8">
        <VenueInquiryForm />
      </div>
    </section>
  );
}
