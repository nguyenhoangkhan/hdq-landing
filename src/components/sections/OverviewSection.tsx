"use client";

import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { OVERVIEW_CONTENT } from "@/content/overview";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";

export function OverviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".overview-pillar-card", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".overview-pillars-grid",
            start: "top 84%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="tong-quan"
      ref={sectionRef}
      className="relative bg-bg-alt py-20 sm:py-24 lg:py-28 border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
            <span
              aria-hidden="true"
              className="w-2 h-2 bg-brand-600 hdq-slant"
            />
            <span>{OVERVIEW_CONTENT.eyebrow}</span>
          </div>
          <MaskedHeading className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-ink">
            {OVERVIEW_CONTENT.heading}
          </MaskedHeading>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            {OVERVIEW_CONTENT.subtitle}
          </p>
        </div>

        {/* Stats Block (static exact values, no count-up) */}
        <div className="mt-12 rounded-3xl bg-white border border-border p-6 sm:p-8 shadow-soft">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-border">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                {OVERVIEW_CONTENT.statsEyebrow}
              </p>
              <h3 className="mt-1 text-lg sm:text-xl font-bold text-ink">
                {OVERVIEW_CONTENT.statsHeading}
              </h3>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OVERVIEW_CONTENT.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl bg-bg-alt/80 border border-border/80 p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="block text-3xl sm:text-4xl font-bold tracking-tight text-brand-600">
                    {stat.display}
                  </span>
                  <p className="mt-2 text-sm sm:text-base font-semibold text-ink">
                    {stat.title}
                  </p>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillar Panels: Static responsive 2x2 on desktop, stacked on mobile */}
        <div className="overview-pillars-grid mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {OVERVIEW_CONTENT.pillars.map((pillar) => (
            <article
              key={pillar.index}
              className="overview-pillar-card rounded-3xl bg-white border border-border p-7 sm:p-8 shadow-soft flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                  {pillar.eyebrow}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-ink">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-sm sm:text-base font-semibold text-brand-600">
                  {pillar.highlight}
                </p>

                <p className="mt-3.5 text-sm sm:text-base text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <a
                  href={pillar.ctaHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
