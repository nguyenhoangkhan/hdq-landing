"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { VALUES_CONTENT } from "@/content/values";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

export function ValuesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="gia-tri"
      className="relative bg-bg py-20 sm:py-24 lg:py-28 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Big headline */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-brand-600 hdq-slant"
              />
              <span>{VALUES_CONTENT.eyebrow}</span>
            </div>

            <MaskedHeading className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink leading-tight">
              {VALUES_CONTENT.heading}
            </MaskedHeading>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {VALUES_CONTENT.subtitle}
            </p>

            <div className="pt-2">
              <a
                href={VALUES_CONTENT.ctaHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-50 border border-brand-200 text-sm font-semibold text-brand-700 hover:bg-brand-100 transition-colors"
              >
                <span>{VALUES_CONTENT.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Stacked numbered rows; active row expands into solid brand-blue card with large faded number */}
          <div className="lg:col-span-7 space-y-4">
            {VALUES_CONTENT.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.number}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`relative overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isActive
                      ? "bg-brand-700 border-brand-700 text-white shadow-card p-7 sm:p-8"
                      : "bg-bg-alt/70 border-border text-ink hover:border-brand-300 p-5 sm:p-6"
                  }`}
                >
                  {/* Large faded background number on active card */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute -bottom-4 right-5 text-7xl sm:text-8xl font-bold tracking-tighter transition-opacity duration-300 ${
                      isActive ? "text-white/15 opacity-100" : "opacity-0"
                    }`}
                  >
                    {item.number}
                  </span>

                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="relative z-10 w-full text-left flex items-start gap-4 cursor-pointer rounded-xl focus-visible:outline-2"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-xl text-sm font-bold shrink-0 transition-colors ${
                        isActive
                          ? "bg-white text-brand-700"
                          : "bg-brand-600 text-white"
                      }`}
                    >
                      {item.number}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-bold leading-snug">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm sm:text-base leading-relaxed transition-colors ${
                          isActive ? "text-brand-50" : "text-muted"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
