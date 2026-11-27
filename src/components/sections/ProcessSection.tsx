"use client";

import React, { useRef, useState } from "react";
import { PROCESS_CONTENT } from "@/content/process";
import {
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopPathRef = useRef<SVGPathElement | null>(null);
  const mobilePathRef = useRef<SVGPathElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      // Desktop horizontal DrawSVG line
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const path = desktopPathRef.current;
          if (!path) return;

          gsap.fromTo(
            path,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              ease: "none",
              scrollTrigger: {
                trigger: ".process-desktop-wrap",
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.6,
                onUpdate: (self: ScrollTrigger) => {
                  const total = PROCESS_CONTENT.steps.length;
                  const current = Math.min(
                    total - 1,
                    Math.floor(self.progress * total)
                  );
                  setActiveStep(current);
                },
              },
            }
          );
        }
      );

      // Mobile vertical DrawSVG line
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const path = mobilePathRef.current;
          if (!path) return;

          gsap.fromTo(
            path,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              ease: "none",
              scrollTrigger: {
                trigger: ".process-mobile-wrap",
                start: "top 78%",
                end: "bottom 60%",
                scrub: 0.6,
                onUpdate: (self: ScrollTrigger) => {
                  const total = PROCESS_CONTENT.steps.length;
                  const current = Math.min(
                    total - 1,
                    Math.floor(self.progress * total)
                  );
                  setActiveStep(current);
                },
              },
            }
          );
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="quy-trinh"
      ref={sectionRef}
      className="relative bg-bg-alt py-20 sm:py-24 lg:py-28 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
            <span
              aria-hidden="true"
              className="w-2 h-2 bg-brand-600 hdq-slant"
            />
            <span>{PROCESS_CONTENT.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-ink">
            {PROCESS_CONTENT.heading}
          </h2>
        </div>

        {/* Desktop 5-step horizontal timeline with DrawSVG */}
        <div className="process-desktop-wrap hidden lg:block mt-14 relative">
          <div className="relative h-8 flex items-center px-10">
            <svg
              viewBox="0 0 1000 8"
              preserveAspectRatio="none"
              className="w-full h-2 overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M 0 4 L 1000 4"
                stroke="#E2EAF5"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <path
                ref={desktopPathRef}
                d="M 0 4 L 1000 4"
                stroke="#2F62A1"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-5">
            {PROCESS_CONTENT.steps.map((step, idx) => {
              const isActive = idx <= activeStep;
              return (
                <article
                  key={step.number}
                  className={`rounded-3xl border p-6 transition-all duration-300 ${
                    isActive
                      ? "bg-white border-brand-300 shadow-soft"
                      : "bg-white/75 border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-xl text-sm font-bold transition-colors ${
                        isActive
                          ? "bg-brand-600 text-white"
                          : "bg-brand-50 text-brand-700 border border-brand-200"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        isActive ? "bg-accent-cyan" : "bg-brand-200"
                      }`}
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet vertical timeline with DrawSVG */}
        <div className="process-mobile-wrap lg:hidden mt-10 relative pl-10">
          <div
            aria-hidden="true"
            className="absolute left-3.5 top-3 bottom-3 w-2 flex justify-center"
          >
            <svg
              viewBox="0 0 8 1000"
              preserveAspectRatio="none"
              className="w-2 h-full overflow-visible"
            >
              <path
                d="M 4 0 L 4 1000"
                stroke="#E2EAF5"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <path
                ref={mobilePathRef}
                d="M 4 0 L 4 1000"
                stroke="#2F62A1"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          <div className="space-y-5">
            {PROCESS_CONTENT.steps.map((step, idx) => {
              const isActive = idx <= activeStep;
              return (
                <article
                  key={step.number}
                  className={`relative rounded-2xl border p-5 transition-colors ${
                    isActive
                      ? "bg-white border-brand-300 shadow-soft"
                      : "bg-white/80 border-border"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] top-6 w-4 h-4 rounded-full border-2 border-white transition-colors ${
                      isActive ? "bg-brand-600" : "bg-brand-200"
                    }`}
                  />
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 border border-brand-200">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                  </div>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
