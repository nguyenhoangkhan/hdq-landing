"use client";

import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { VALUES_CONTENT } from "@/content/values";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";

export function ValuesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".value-card", {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".values-grid",
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="gia-tri"
      ref={sectionRef}
      className="relative bg-bg py-20 sm:py-24 lg:py-28 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-brand-600 hdq-slant"
              />
              <span>{VALUES_CONTENT.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-ink">
              {VALUES_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              {VALUES_CONTENT.subtitle}
            </p>
          </div>

          <a
            href={VALUES_CONTENT.ctaHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors shrink-0"
          >
            <span>{VALUES_CONTENT.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="values-grid mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {VALUES_CONTENT.items.map((item) => (
            <article
              key={item.number}
              className="value-card rounded-3xl border border-border bg-bg-alt/65 p-7 sm:p-8 shadow-soft flex items-start gap-5"
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-600 text-white font-bold text-base shrink-0 shadow-xs">
                {item.number}
              </span>
              <div>
                <h3 className="text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
