"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS_CONTENT } from "@/content/projects";
import {
  CaseStudyMockup,
  TemplateThumbnail,
} from "@/components/sections/ProjectMockups";
import { Draggable, ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";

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
    card: "bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 border-brand-700 text-white",
    badge: "bg-[#1B314E] border-[#3D6599] text-white",
    partner: "text-brand-50",
    desc: "text-brand-50",
    metricBox: "bg-[#1B314E] border-[#3D6599]",
    metricVal: "text-white",
    metricLabel: "text-brand-50",
    techLabel: "text-brand-50",
    techTag: "bg-[#1B314E] border-[#3D6599] text-white",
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
  const railRef = useRef<HTMLDivElement | null>(null);
  const dragPillRef = useRef<HTMLDivElement | null>(null);
  const wasDraggedRef = useRef(false);
  const draggableRef = useRef<Draggable | null>(null);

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
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [showDragPill, setShowDragPill] = useState(false);

  const filteredTemplates = useMemo(() => {
    if (activeCategory === PROJECTS_CONTENT.templatesSection.allCategoryLabel) {
      return PROJECTS_CONTENT.templatesSection.items;
    }
    return PROJECTS_CONTENT.templatesSection.items.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const updateRailBounds = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    setCanScrollPrev(rail.scrollLeft > 4);
    setCanScrollNext(rail.scrollLeft < maxScroll - 4);
  }, []);

  // Case study stacking & mockup entrance (NO count-up animations)
  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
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

  // Drag gallery with GSAP Draggable (scrollLeft + Inertia) on fine pointers
  useGSAP(
    () => {
      ensureGsapRegistered();
      const rail = railRef.current;
      if (!rail) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const instances = Draggable.create(rail, {
            type: "scrollLeft",
            inertia: true,
            edgeResistance: 0.75,
            dragClickables: false,
            onPress() {
              wasDraggedRef.current = false;
            },
            onDragStart() {
              wasDraggedRef.current = true;
              rail.style.scrollSnapType = "none";
            },
            onDragEnd() {
              updateRailBounds();
            },
            onThrowUpdate() {
              updateRailBounds();
            },
            onThrowComplete() {
              rail.style.scrollSnapType = "";
              updateRailBounds();
              window.setTimeout(() => {
                wasDraggedRef.current = false;
              }, 40);
            },
            onRelease() {
              if (!this.isThrowing) {
                rail.style.scrollSnapType = "";
                window.setTimeout(() => {
                  wasDraggedRef.current = false;
                }, 40);
              }
            },
          });

          draggableRef.current = instances[0] ?? null;

          return () => {
            draggableRef.current?.kill();
            draggableRef.current = null;
            rail.style.scrollSnapType = "";
          };
        }
      );
    },
    { scope: sectionRef, dependencies: [filteredTemplates.length] }
  );

  // Reset rail to start and update bounds when filter changes or window resizes
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const rafId = window.requestAnimationFrame(() => {
      updateRailBounds();
      draggableRef.current?.update(true);
    });

    const onResize = () => {
      updateRailBounds();
      draggableRef.current?.update(true);
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [activeCategory, filteredTemplates.length, updateRailBounds]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  };

  const scrollRailBy = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(360, rail.clientWidth * 0.85);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    rail.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !dragPillRef.current || !railRef.current) {
      return;
    }
    const rect = railRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    dragPillRef.current.style.transform = `translate3d(${x + 14}px, ${y + 14}px, 0)`;
  };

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
                      <span
                        className={`text-xs sm:text-sm font-medium ${theme.partner}`}
                      >
                        {study.partner}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                      {study.title}
                    </h3>

                    <p
                      className={`text-sm sm:text-base leading-relaxed ${theme.desc}`}
                    >
                      {study.description}
                    </p>

                    {/* 3 Exact Static Metrics (fit cleanly at 360-390px) */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                      {study.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className={`rounded-2xl border p-3 sm:p-4 min-w-0 ${theme.metricBox}`}
                        >
                          <span
                            className={`block text-lg sm:text-2xl lg:text-[1.9rem] font-bold tracking-tight ${theme.metricVal}`}
                          >
                            {metric.display}
                          </span>
                          <span
                            className={`mt-1.5 block text-xs leading-snug ${theme.metricLabel}`}
                          >
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Tech tags */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span
                        className={`text-xs font-semibold mr-1 ${theme.techLabel}`}
                      >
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

        {/* Part B: 8 Templates Drag Gallery */}
        <div className="mt-20 sm:mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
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

            {/* Prev / Next rail controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollRailBy(-1)}
                disabled={!canScrollPrev}
                aria-label="Mẫu giao diện trước"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-white text-ink hover:bg-brand-50 hover:border-brand-300 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRailBy(1)}
                disabled={!canScrollNext}
                aria-label="Mẫu giao diện tiếp theo"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-white text-ink hover:bg-brand-50 hover:border-brand-300 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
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
                  onClick={() => handleCategoryChange(category)}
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

          {/* Horizontal Drag Rail */}
          <div className="relative mt-8">
            <div
              ref={railRef}
              tabIndex={0}
              role="region"
              aria-label="Danh sách mẫu giao diện thiết kế"
              onScroll={updateRailBounds}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setShowDragPill(true);
              }}
              onPointerLeave={() => setShowDragPill(false)}
              onPointerMove={handleRailPointerMove}
              onClickCapture={(e) => {
                if (wasDraggedRef.current) {
                  e.preventDefault();
                  e.stopPropagation();
                }
              }}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 select-none cursor-grab active:cursor-grabbing focus-visible:outline-2"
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
                    className="w-[290px] sm:w-[340px] shrink-0 snap-start rounded-2xl border border-border bg-white p-5 shadow-soft flex flex-col justify-between"
                  >
                    <div>
                      <TemplateThumbnail variant={tpl.variant} />
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
                        <span className="font-semibold text-brand-700">
                          {tpl.industry}
                        </span>
                        <span className="text-muted">·</span>
                        <span className="font-medium text-muted">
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
                          className="px-2.5 py-0.5 rounded-md bg-bg-alt border border-border text-xs font-medium text-brand-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>

            {/* Cursor-following "Kéo" label only over rail (never hides system cursor) */}
            <div
              ref={dragPillRef}
              aria-hidden="true"
              className={`pointer-events-none hidden lg:inline-flex items-center px-2.5 py-1 rounded-full bg-brand-800 text-white text-xs font-semibold shadow-md absolute top-0 left-0 z-30 transition-opacity duration-150 ${
                showDragPill ? "opacity-95" : "opacity-0"
              }`}
            >
              Kéo
            </div>
          </div>

          <p className="mt-3 text-xs sm:text-sm italic text-muted">
            {PROJECTS_CONTENT.templatesSection.disclaimer}
          </p>
        </div>

        {/* Part C: Bottom CTA (AA contrast >= 4.5:1 across entire gradient) */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 p-8 sm:p-10 text-white shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
              {PROJECTS_CONTENT.bottomCta.heading}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-brand-50 leading-relaxed">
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
