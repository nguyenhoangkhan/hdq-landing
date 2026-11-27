"use client";

import React, { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PROCESS_CONTENT } from "@/content/process";
import {
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

const STEP_COUNT = PROCESS_CONTENT.steps.length;
const STEP_ANGLE_DEG = 26; // spacing between badges on the arc
const DIAL_CENTER = 240;
const DIAL_RADIUS = 190;
const BADGE_RADIUS = 156;

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const dialGroupRef = useRef<SVGGElement | null>(null);
  const dialTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [dialEnabled, setDialEnabled] = useState(false);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pinEl = pinContainerRef.current;
          const dialGroup = dialGroupRef.current;
          if (!pinEl || !dialGroup) return;

          setDialEnabled(true);

          const totalSpanDeg = (STEP_COUNT - 1) * STEP_ANGLE_DEG;
          const badges = dialGroup.querySelectorAll<SVGGElement>(".dial-badge");

          // Set initial upright orientation
          gsap.set(dialGroup, {
            rotation: 0,
            svgOrigin: `${DIAL_CENTER} ${DIAL_CENTER}`,
          });
          badges.forEach((badge) => {
            const cx = Number(badge.dataset.cx ?? 0);
            const cy = Number(badge.dataset.cy ?? 0);
            gsap.set(badge, { rotation: 0, svgOrigin: `${cx} ${cy}` });
          });

          const tween = gsap.to(dialGroup, {
            rotation: -totalSpanDeg,
            ease: "none",
            svgOrigin: `${DIAL_CENTER} ${DIAL_CENTER}`,
            scrollTrigger: {
              trigger: pinEl,
              start: "top 88px",
              end: () => `+=${Math.round(window.innerHeight * 2.4)}`, // ~60vh per step transition (4 * 0.6vh)
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              snap: {
                snapTo: 1 / (STEP_COUNT - 1),
                duration: { min: 0.2, max: 0.45 },
                ease: "power2.out",
              },
              onUpdate: (self: ScrollTrigger) => {
                dialTriggerRef.current = self;
                const currentRot = -self.progress * totalSpanDeg;
                badges.forEach((badge) => {
                  const cx = Number(badge.dataset.cx ?? 0);
                  const cy = Number(badge.dataset.cy ?? 0);
                  gsap.set(badge, {
                    rotation: -currentRot,
                    svgOrigin: `${cx} ${cy}`,
                  });
                });
                const idx = Math.min(
                  STEP_COUNT - 1,
                  Math.round(self.progress * (STEP_COUNT - 1))
                );
                setActiveStep(idx);
              },
            },
          });

          dialTriggerRef.current = tween.scrollTrigger ?? null;

          return () => {
            setDialEnabled(false);
            dialTriggerRef.current = null;
            tween.kill();
          };
        }
      );
    },
    { scope: sectionRef }
  );

  const handleJumpToStep = (targetIdx: number) => {
    const st = dialTriggerRef.current;
    if (!st) {
      setActiveStep(targetIdx);
      return;
    }
    const progress = targetIdx / (STEP_COUNT - 1);
    const targetY = st.start + (st.end - st.start) * progress;
    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  const currentStep = PROCESS_CONTENT.steps[activeStep];
  const nextStep =
    activeStep < STEP_COUNT - 1 ? PROCESS_CONTENT.steps[activeStep + 1] : null;

  // Tick marks along the arc
  const ticks = Array.from({ length: 25 }, (_, i) => {
    const deg = -60 + i * 7.5;
    const rad = (deg * Math.PI) / 180;
    const isMajor = i % 3 === 0;
    const r1 = DIAL_RADIUS - (isMajor ? 14 : 7);
    const r2 = DIAL_RADIUS;
    return {
      x1: DIAL_CENTER + r1 * Math.cos(rad),
      y1: DIAL_CENTER + r1 * Math.sin(rad),
      x2: DIAL_CENTER + r2 * Math.cos(rad),
      y2: DIAL_CENTER + r2 * Math.sin(rad),
      isMajor,
    };
  });

  return (
    <section
      id="quy-trinh"
      ref={sectionRef}
      className="relative bg-bg-alt py-20 sm:py-24 lg:py-24 border-b border-border overflow-x-clip"
    >
      <div
        ref={pinContainerRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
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

        {/* Desktop Scroll Dial (only rendered visibly when dialEnabled is true on >=1024px & >=680px height & motion allowed) */}
        <div
          className={
            dialEnabled
              ? "mt-10 grid grid-cols-12 gap-10 items-center"
              : "hidden"
          }
        >
          {/* Left: Partial SVG circle dial with ticks & 5 upright badges */}
          <div className="col-span-5 relative -ml-16 flex items-center justify-start">
            <svg
              viewBox="0 0 460 480"
              className="w-[420px] h-[440px] overflow-visible"
              aria-hidden="true"
            >
              {/* Static outer arc */}
              <circle
                cx={DIAL_CENTER}
                cy={DIAL_CENTER}
                r={DIAL_RADIUS}
                fill="#FFFFFF"
                stroke="#E2EAF5"
                strokeWidth="2"
              />
              <circle
                cx={DIAL_CENTER}
                cy={DIAL_CENTER}
                r={BADGE_RADIUS - 32}
                fill="#F5F9FE"
                stroke="#E2EAF5"
                strokeWidth="1.5"
              />

              {/* Rotating dial group */}
              <g ref={dialGroupRef}>
                {ticks.map((t, idx) => (
                  <line
                    key={idx}
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    stroke={t.isMajor ? "#417CBF" : "#C5DCF3"}
                    strokeWidth={t.isMajor ? 2 : 1.5}
                    strokeLinecap="round"
                  />
                ))}

                {PROCESS_CONTENT.steps.map((step, idx) => {
                  const angleDeg = idx * STEP_ANGLE_DEG;
                  const rad = (angleDeg * Math.PI) / 180;
                  const cx = DIAL_CENTER + BADGE_RADIUS * Math.cos(rad);
                  const cy = DIAL_CENTER + BADGE_RADIUS * Math.sin(rad);
                  const isActive = idx === activeStep;
                  return (
                    <g
                      key={step.number}
                      className="dial-badge"
                      data-cx={cx}
                      data-cy={cy}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={20}
                        fill={isActive ? "#2F62A1" : "#FFFFFF"}
                        stroke={isActive ? "#2F62A1" : "#99C0EA"}
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y={cy + 5}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="700"
                        fill={isActive ? "#FFFFFF" : "#264F83"}
                      >
                        {step.number}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Fixed 3-o'clock pointer */}
              <polygon
                points={`${DIAL_CENTER + DIAL_RADIUS + 26},${DIAL_CENTER - 8} ${
                  DIAL_CENTER + DIAL_RADIUS + 8
                },${DIAL_CENTER} ${DIAL_CENTER + DIAL_RADIUS + 26},${
                  DIAL_CENTER + 8
                }`}
                fill="#2F62A1"
              />
            </svg>
          </div>

          {/* Right: Active step card with masked line rise & 01-05 stepper */}
          <div className="col-span-7 rounded-3xl bg-white border border-border p-9 shadow-card space-y-7">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700">
                Bước {currentStep.number} / 0{STEP_COUNT}
              </span>
            </div>

            <div className="min-h-[156px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStep.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="space-y-3"
                >
                  <div className="overflow-hidden split-line-mask">
                    <h3 className="text-3xl font-bold text-ink leading-snug">
                      {currentStep.title}
                    </h3>
                  </div>
                  <div className="overflow-hidden split-line-mask">
                    <p className="text-base text-muted leading-relaxed">
                      {currentStep.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 01-05 interactive stepper */}
            <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex items-center gap-2"
                role="group"
                aria-label="Chọn bước quy trình"
              >
                {PROCESS_CONTENT.steps.map((step, idx) => {
                  const isCurrent = idx === activeStep;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => handleJumpToStep(idx)}
                      aria-current={isCurrent ? "step" : undefined}
                      aria-label={`Bước ${step.number}: ${step.title}`}
                      className={`w-10 h-10 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        isCurrent
                          ? "bg-brand-600 text-white shadow-xs"
                          : "bg-bg-alt text-brand-700 border border-border hover:border-brand-300"
                      }`}
                    >
                      {step.number}
                    </button>
                  );
                })}
              </div>

              {nextStep ? (
                <button
                  type="button"
                  onClick={() => handleJumpToStep(activeStep + 1)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-600 transition-colors cursor-pointer"
                >
                  <span>Tiếp theo → {nextStep.title}</span>
                </button>
              ) : (
                <a
                  href="#lien-he"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-600 transition-colors"
                >
                  <span>Bắt đầu tư vấn</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Fallback / Accessible 5-step list: visible on mobile/short/reduced-motion/no-JS, sr-only when dial is active */}
        <ol
          className={
            dialEnabled
              ? "sr-only"
              : "mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5"
          }
        >
          {PROCESS_CONTENT.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-3xl border border-border bg-white p-6 shadow-soft flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-600 text-white text-sm font-bold">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
