"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS_CONTENT, type CaseStudyMetric } from "@/content/projects";
import {
  CaseStudyMockup,
  TemplateThumbnail,
} from "@/components/sections/ProjectMockups";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";

const CARD_THEMES = [
  {
    card: "bg-white border-border text-ink",
    badge: "bg-brand-50 border-brand-200 text-brand-700",
    partner: "text-muted",
    desc: "text-muted",
    metricBox: "bg-bg-alt border-border",
    metricVal: "text-brand-600",
    metricLabel: "text-muted",
    techLabel: "text-muted",
    techTag: "bg-brand-50/80 border-border text-brand-800",
  },
  {
    card: "bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 border-brand-600 text-white",
    badge: "bg-white/15 border-white/25 text-white",
    partner: "text-brand-100",
    desc: "text-white/90",
    metricBox: "bg-white/10 border-white/20 backdrop-blur-xs",
    metricVal: "text-white",
    metricLabel: "text-brand-100",
    techLabel: "text-brand-100",
    techTag: "bg-white/15 border-white/20 text-white",
  },
  {
    card: "bg-gradient-to-br from-[#F2F7FC] to-[#E3EEF9] border-brand-200 text-ink",
    badge: "bg-white border-brand-200 text-brand-700",
    partner: "text-muted",
    desc: "text-muted",
    metricBox: "bg-white border-brand-200",
    metricVal: "text-brand-700",
    metricLabel: "text-muted",
    techLabel: "text-muted",
    techTag: "bg-white border-brand-200 text-brand-800",
  },
] as const;

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const metricRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        PROJECTS_CONTENT.templatesSection.items.map((item) => item.category)
      )
    );
    return [PROJECTS_CONTENT.templatesSection.allCategoryLabel, ...unique];
  }, []);

  const [activeCategory, setActiveCategory] = useState<string>(
    PROJECTS_CONTENT.templatesSection.allCategoryLabel
  );

  const filteredTemplates = useMemo(() => {
    if (activeCategory === PROJECTS_CONTENT.templatesSection.allCategoryLabel) {
      return PROJECTS_CONTENT.templatesSection.items;
    }
    return PROJECTS_CONTENT.templatesSection.items.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      // Count-up metrics & mockup entrance animations
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        PROJECTS_CONTENT.caseStudies.forEach((study) => {
          (study.metrics as readonly CaseStudyMetric[]).forEach(
            (metric, mIdx) => {
              const key = `${study.id}-${mIdx}`;
              const el = metricRefs.current[key];
              if (!el) return;

              const counter = { val: 0 };
              const decimals = metric.decimals ?? 0;

              gsap.to(counter, {
                val: metric.value,
                duration: 1.35,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                },
                onUpdate: () => {
                  const formatted =
                    decimals > 0
                      ? counter.val.toFixed(decimals)
                      : Math.round(counter.val).toString();
                  el.textContent = `${metric.prefix ?? ""}${formatted}${metric.suffix ?? ""}`;
                },
              });
            }
          );
        });

        cardRefs.current.forEach((card) => {
          if (!card) return;
          const stage = card.querySelector(".mockup-stage");
          if (!stage) return;
          gsap.from(stage, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          });
        });
      });

      // Stacking cards pin on desktop only when viewport height fits the card
      mm.add(
        "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = cardRefs.current.filter(
            (el): el is HTMLElement => el !== null
          );
          if (cards.length < 2) return;

          const maxCardHeight = Math.max(...cards.map((c) => c.offsetHeight));
          const availableHeight = window.innerHeight - 100;
          if (maxCardHeight > availableHeight) {
            return;
          }

          const lastCard = cards[cards.length - 1];

          cards.forEach((card, index) => {
            if (index === cards.length - 1) return;

            const nextCard = cards[index + 1];
            const scrim = card.querySelector(".stack-scrim");

            // Scale only on the card itself (never reduce card opacity so text underneath never bleeds through)
            gsap.to(card, {
              scale: 0.94,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 82%",
                end: "top 110px",
                scrub: true,
              },
            });

            if (scrim) {
              gsap.to(scrim, {
                opacity: 0.14,
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top 82%",
                  end: "top 110px",
                  scrub: true,
                },
              });
            }

            gsap.timeline({
              scrollTrigger: {
                trigger: card,
                start: "top 92px",
                endTrigger: lastCard,
                end: "top 92px",
                pin: true,
                pinSpacing: false,
                invalidateOnRefresh: true,
              },
            });
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="du-an"
      ref={sectionRef}
      className="relative bg-bg-alt py-20 sm:py-24 lg:py-28 border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: Case Studies */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
            <span
              aria-hidden="true"
              className="w-2 h-2 bg-brand-600 hdq-slant"
            />
            <span>{PROJECTS_CONTENT.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink">
            {PROJECTS_CONTENT.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted">
            {PROJECTS_CONTENT.subtitle}
          </p>
        </div>

        <div ref={stackRef} className="mt-12 space-y-8 lg:space-y-12">
          {PROJECTS_CONTENT.caseStudies.map((study, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            return (
              <article
                key={study.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ zIndex: idx + 1 }}
                className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 lg:p-9 shadow-card will-change-transform lg:min-h-[min(72vh,640px)] lg:flex lg:items-center ${theme.card}`}
              >
                {/* Opaque-safe tinted overlay when covered by the next card */}
                <div
                  aria-hidden="true"
                  className="stack-scrim pointer-events-none absolute inset-0 rounded-3xl bg-brand-900 opacity-0 z-20"
                />

                <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`px-3 py-1 rounded-full border text-xs font-semibold ${theme.badge}`}
                      >
                        {study.category}
                      </span>
                      <span className={`text-xs sm:text-sm font-medium ${theme.partner}`}>
                        {study.partner}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                      {study.title}
                    </h3>

                    <p className={`text-sm sm:text-base leading-relaxed ${theme.desc}`}>
                      {study.description}
                    </p>

                    {/* 3 Larger Metrics */}
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      {study.metrics.map((metric, mIdx) => (
                        <div
                          key={metric.label}
                          className={`rounded-2xl border p-3.5 sm:p-4 ${theme.metricBox}`}
                        >
                          <span
                            ref={(el) => {
                              metricRefs.current[`${study.id}-${mIdx}`] = el;
                            }}
                            className={`block text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight ${theme.metricVal}`}
                          >
                            {metric.display}
                          </span>
                          <span
                            className={`mt-1.5 block text-[11px] sm:text-xs leading-snug ${theme.metricLabel}`}
                          >
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Tech tags */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className={`text-xs font-semibold mr-1 ${theme.techLabel}`}>
                        Công nghệ:
                      </span>
                      {study.tech.map((t) => (
                        <span
                          key={t}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-medium ${theme.techTag}`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-6 h-full">
                    <CaseStudyMockup type={study.mockupType} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Part B: 8 Templates Showcase */}
        <div className="mt-20 sm:mt-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-brand-600 hdq-slant"
              />
              <span>{PROJECTS_CONTENT.templatesSection.eyebrow}</span>
            </div>
            <h3 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink">
              {PROJECTS_CONTENT.templatesSection.heading}
            </h3>
            <p className="mt-3 text-base text-muted leading-relaxed">
              {PROJECTS_CONTENT.templatesSection.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Lọc mẫu giao diện theo danh mục"
            className="mt-8 flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "bg-white text-muted border border-border hover:text-brand-700 hover:border-brand-200"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="template-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-brand-600"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Templates Grid */}
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredTemplates.map((tpl) => (
                <motion.article
                  key={tpl.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl border border-border bg-white p-5 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <TemplateThumbnail variant={tpl.variant} />
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-brand-600">
                        {tpl.industry}
                      </span>
                      <span className="text-muted text-[11px]">·</span>
                      <span className="text-[11px] font-medium text-muted">
                        {tpl.category}
                      </span>
                    </div>

                    <h4 className="mt-2 text-base font-bold text-ink leading-snug">
                      {tpl.title}
                    </h4>

                    <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                      {tpl.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border flex flex-wrap gap-1.5">
                    {tpl.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-bg-alt border border-border text-[11px] font-medium text-brand-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="mt-5 text-xs sm:text-sm italic text-muted">
            {PROJECTS_CONTENT.templatesSection.disclaimer}
          </p>
        </div>

        {/* Part C: Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 p-8 sm:p-10 text-white shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
              {PROJECTS_CONTENT.bottomCta.heading}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed">
              {PROJECTS_CONTENT.bottomCta.description}
            </p>
          </div>
          <a
            href={PROJECTS_CONTENT.bottomCta.buttonHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-brand-700 hover:bg-brand-50 font-semibold text-sm sm:text-base shrink-0 shadow-sm transition-colors"
          >
            <span>{PROJECTS_CONTENT.bottomCta.buttonLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
