"use client";

import React, { useRef } from "react";
import { ArrowRight, Layers, ShieldCheck, Workflow } from "lucide-react";
import { HERO_CONTENT } from "@/content/hero";
import {
  ensureGsapRegistered,
  gsap,
  SplitText,
  useGSAP,
} from "@/lib/gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const visualWrapRef = useRef<HTMLDivElement | null>(null);
  const visualCardRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (headingRef.current) {
          const pill = headingRef.current.querySelector(".hero-pill-bg");
          if (pill) {
            gsap.set(pill, { scaleX: 0, transformOrigin: "left center" });
          }

          SplitText.create(headingRef.current, {
            type: "lines",
            linesClass: "split-line-mask",
            mask: "lines",
            ignore: ".hero-pill-wrap",
            autoSplit: true,
            onSplit(self) {
              const tl = gsap.timeline();
              tl.from(self.lines, {
                yPercent: 110,
                opacity: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
              });
              if (pill) {
                tl.to(
                  pill,
                  {
                    scaleX: 1,
                    duration: 0.45,
                    ease: "power2.out",
                  },
                  "-=0.18"
                );
              }
              return tl;
            },
          });
        }

        if (visualCardRef.current && visualWrapRef.current) {
          gsap.to(visualCardRef.current, {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });

          const xTo = gsap.quickTo(visualWrapRef.current, "x", {
            duration: 0.45,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(visualWrapRef.current, "y", {
            duration: 0.45,
            ease: "power3.out",
          });

          const container = sectionRef.current;
          const onMove = (e: PointerEvent) => {
            if (!container || e.pointerType !== "mouse") return;
            const rect = container.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            xTo(nx * 16);
            yTo(ny * 12);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          container?.addEventListener("pointermove", onMove);
          container?.addEventListener("pointerleave", onLeave);

          return () => {
            container?.removeEventListener("pointermove", onMove);
            container?.removeEventListener("pointerleave", onLeave);
          };
        }
      });
    },
    { scope: sectionRef }
  );

  const marqueeItems = [
    ...HERO_CONTENT.marqueeServices,
    ...HERO_CONTENT.marqueeServices,
  ];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-bg pt-28 sm:pt-32 lg:pt-36 pb-10 border-b border-border"
    >
      {/* Background tech grid + soft blue gradient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-brand-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-[460px] h-[460px] rounded-full bg-gradient-to-br from-brand-200/40 to-accent-cyan/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs sm:text-sm font-semibold">
              <span
                aria-hidden="true"
                className="inline-block w-2.5 h-2.5 bg-gradient-to-r from-brand-600 to-accent-cyan hdq-slant"
              />
              <span>{HERO_CONTENT.badge}</span>
            </div>

            <h1
              ref={headingRef}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.15rem] font-bold tracking-tight text-ink leading-[1.28] py-1"
            >
              Giải pháp công nghệ thông tin &amp;{" "}
              <span className="hero-pill-wrap relative inline-block px-2.5 py-0.5 mx-0.5 rounded-xl bg-brand-600 text-white overflow-hidden align-baseline">
                <span
                  aria-hidden="true"
                  className="hero-pill-bg absolute inset-0 bg-brand-600"
                />
                <span className="relative z-10">Chuyển đổi số</span>
              </span>{" "}
              doanh nghiệp
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              {HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={HERO_CONTENT.primaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base shadow-soft transition-colors"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 font-semibold text-sm sm:text-base transition-colors"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Right column: Abstract ERP Product Visual */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div ref={visualWrapRef} className="relative mx-auto max-w-xl">
              <div
                ref={visualCardRef}
                className="relative rounded-3xl border border-border bg-white/95 backdrop-blur-sm p-5 sm:p-6 shadow-card"
              >
                {/* Top window bar */}
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block w-16 h-2 rounded-full bg-brand-100" />
                    <span className="inline-block w-3 h-2 bg-brand-500 hdq-slant" />
                  </div>
                </div>

                {/* Abstract dashboard layout */}
                <div className="mt-5 grid grid-cols-12 gap-4">
                  {/* Left mini sidebar */}
                  <div className="col-span-3 space-y-2.5 rounded-2xl bg-bg-alt p-3 border border-border">
                    <div className="h-2.5 w-3/4 rounded-full bg-brand-500/80" />
                    <div className="h-2 w-full rounded-full bg-brand-200" />
                    <div className="h-2 w-5/6 rounded-full bg-brand-100" />
                    <div className="h-2 w-2/3 rounded-full bg-brand-100" />
                    <div className="pt-2 border-t border-border space-y-2">
                      <div className="h-6 rounded-lg bg-white border border-border" />
                      <div className="h-6 rounded-lg bg-white border border-border" />
                    </div>
                  </div>

                  {/* Main workspace SVG/HTML */}
                  <div className="col-span-9 space-y-3.5">
                    {/* Top abstract cards */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl bg-bg-alt border border-border p-3 space-y-2">
                        <div className="w-6 h-6 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <div className="h-2 w-2/3 rounded-full bg-brand-200" />
                        <div className="h-1.5 w-1/2 rounded-full bg-brand-100" />
                      </div>
                      <div className="rounded-xl bg-bg-alt border border-border p-3 space-y-2">
                        <div className="w-6 h-6 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                          <Workflow className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <div className="h-2 w-2/3 rounded-full bg-brand-200" />
                        <div className="h-1.5 w-1/2 rounded-full bg-brand-100" />
                      </div>
                      <div className="rounded-xl bg-bg-alt border border-border p-3 space-y-2">
                        <div className="w-6 h-6 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                          <ShieldCheck
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="h-2 w-2/3 rounded-full bg-brand-200" />
                        <div className="h-1.5 w-1/2 rounded-full bg-brand-100" />
                      </div>
                    </div>

                    {/* Abstract chart SVG */}
                    <div className="rounded-2xl border border-border bg-bg-alt/70 p-3.5">
                      <svg
                        viewBox="0 0 320 110"
                        className="w-full h-24 sm:h-28"
                        role="img"
                        aria-label="Minh họa giao diện tổng quan hệ thống ERP"
                      >
                        <defs>
                          <linearGradient
                            id="heroAreaGrad"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#417CBF"
                              stopOpacity="0.28"
                            />
                            <stop
                              offset="100%"
                              stopColor="#2BB8D6"
                              stopOpacity="0.02"
                            />
                          </linearGradient>
                          <linearGradient
                            id="heroLineGrad"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="0"
                          >
                            <stop offset="0%" stopColor="#417CBF" />
                            <stop offset="100%" stopColor="#2BB8D6" />
                          </linearGradient>
                        </defs>

                        {/* Horizontal grid lines */}
                        <line
                          x1="8"
                          y1="22"
                          x2="312"
                          y2="22"
                          stroke="#E2EAF5"
                          strokeDasharray="4 4"
                        />
                        <line
                          x1="8"
                          y1="54"
                          x2="312"
                          y2="54"
                          stroke="#E2EAF5"
                          strokeDasharray="4 4"
                        />
                        <line
                          x1="8"
                          y1="86"
                          x2="312"
                          y2="86"
                          stroke="#E2EAF5"
                          strokeDasharray="4 4"
                        />

                        {/* Area + smooth curve */}
                        <path
                          d="M12 88 C 52 84, 72 60, 108 62 C 144 64, 168 38, 204 42 C 240 46, 268 18, 308 16 L 308 98 L 12 98 Z"
                          fill="url(#heroAreaGrad)"
                        />
                        <path
                          d="M12 88 C 52 84, 72 60, 108 62 C 144 64, 168 38, 204 42 C 240 46, 268 18, 308 16"
                          fill="none"
                          stroke="url(#heroLineGrad)"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <circle cx="108" cy="62" r="4" fill="#417CBF" />
                        <circle cx="204" cy="42" r="4" fill="#417CBF" />
                        <circle
                          cx="308"
                          cy="16"
                          r="5"
                          fill="#2BB8D6"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Floating solution chips (ERP, DMS, E.Commerce, WMS) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border">
                  {HERO_CONTENT.coreChips.map((chip, idx) => (
                    <div
                      key={chip}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
                        idx === 0
                          ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                          : "bg-white text-brand-700 border-brand-200 shadow-xs"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full ${
                          idx === 0 ? "bg-accent-cyan" : "bg-brand-500"
                        }`}
                      />
                      <span>{chip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Infinite marquee of 6 service names */}
        <div className="mt-14 pt-6 border-t border-border/80">
          <div className="marquee-wrap relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-bg to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-bg to-transparent z-10"
            />
            <div className="animate-marquee flex w-max items-center gap-8 sm:gap-12">
              {marqueeItems.map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-3 shrink-0 text-sm sm:text-base font-medium text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 bg-brand-500/70 hdq-slant"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
