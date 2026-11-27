"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Building2, Cpu, Layers, Network } from "lucide-react";
import { OVERVIEW_CONTENT, type OverviewStat } from "@/content/overview";
import {
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

const PILLAR_VISUALS = [Building2, Layers, Network, Cpu] as const;

export function OverviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      // Count-up stats (only when motion is enabled)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        (OVERVIEW_CONTENT.stats as readonly OverviewStat[]).forEach(
          (stat, idx) => {
            const el = statRefs.current[idx];
            if (!el || stat.isStatic || typeof stat.countTo !== "number")
              return;

            const counter = { val: 0 };
            const decimals = stat.decimals ?? 0;

            gsap.to(counter, {
              val: stat.countTo,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
              onUpdate: () => {
                const formatted =
                  decimals > 0
                    ? counter.val.toFixed(decimals)
                    : Math.round(counter.val).toString();
                el.textContent = `${stat.prefix ?? ""}${formatted}${stat.suffix ?? ""}`;
              },
            });
          }
        );
      });

      // Pinned horizontal scroll on desktop (>= 1024px) & no reduced motion
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pinWrap = pinWrapRef.current;
          const track = trackRef.current;
          if (!pinWrap || !track) return;

          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - pinWrap.clientWidth);

          const tween = gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: pinWrap,
              start: "top 88px",
              end: () => `+=${Math.max(900, getScrollDistance())}`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true,
              onUpdate: (self: ScrollTrigger) => {
                const next = Math.min(
                  OVERVIEW_CONTENT.pillars.length - 1,
                  Math.floor(self.progress * OVERVIEW_CONTENT.pillars.length)
                );
                setActiveIndex(next);
              },
            },
          });

          return () => {
            tween.kill();
          };
        }
      );
    },
    { scope: sectionRef }
  );

  const formattedProgress = `0${activeIndex + 1} / 0${OVERVIEW_CONTENT.pillars.length}`;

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
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-ink">
            {OVERVIEW_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            {OVERVIEW_CONTENT.subtitle}
          </p>
        </div>

        {/* Stats Block */}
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
            {OVERVIEW_CONTENT.stats.map((stat, idx) => (
              <div
                key={stat.id}
                className="rounded-2xl bg-bg-alt/80 border border-border/80 p-5 flex flex-col justify-between"
              >
                <div>
                  <span
                    ref={(el) => {
                      statRefs.current[idx] = el;
                    }}
                    className="block text-3xl sm:text-4xl font-bold tracking-tight text-brand-600"
                  >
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

        {/* 4 Pillar Panels (Vertically centered when pinned on >=1024px) */}
        <div
          ref={pinWrapRef}
          className="mt-14 lg:mt-10 overflow-hidden lg:min-h-[calc(100vh-96px)] lg:flex lg:flex-col lg:justify-center"
        >
          <div className="hidden lg:flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 bg-brand-600 hdq-slant"
              />
              <span className="text-sm font-bold uppercase tracking-wider text-ink">
                4 trụ cột giải pháp chuyển đổi số
              </span>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-border text-sm font-bold text-brand-700 shadow-xs">
              <span>{formattedProgress}</span>
            </div>
          </div>

          <div
            ref={trackRef}
            className="grid grid-cols-1 gap-6 lg:flex lg:flex-nowrap lg:gap-8 lg:w-max"
          >
            {OVERVIEW_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_VISUALS[idx] ?? Building2;
              return (
                <article
                  key={pillar.index}
                  className="rounded-3xl bg-white border border-border p-7 sm:p-9 shadow-soft flex flex-col justify-between lg:w-[680px] xl:w-[760px] lg:min-h-[380px] xl:min-h-[410px] lg:shrink-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                        {pillar.eyebrow}
                      </span>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                        {pillar.index}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                      <div className="sm:col-span-8">
                        <h3 className="text-2xl sm:text-3xl font-bold text-ink">
                          {pillar.title}
                        </h3>

                        <p className="mt-2.5 inline-block text-sm sm:text-base font-semibold text-brand-600">
                          {pillar.highlight}
                        </p>

                        <p className="mt-4 text-base text-muted leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>

                      {/* Simple architectural visual per pillar */}
                      <div className="sm:col-span-4 rounded-2xl bg-bg-alt border border-border p-5 flex flex-col items-center justify-center gap-3 min-h-[148px]">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white flex items-center justify-center shadow-sm">
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div className="w-full space-y-1.5">
                          <div className="h-2 w-4/5 mx-auto rounded-full bg-brand-200" />
                          <div className="h-2 w-3/5 mx-auto rounded-full bg-brand-100" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-border">
                    <a
                      href={pillar.ctaHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
