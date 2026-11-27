"use client";

import React, { useRef } from "react";
import {
  ArrowRight,
  Boxes,
  Cpu,
  ShoppingCart,
  Sparkles,
  Truck,
  Workflow,
} from "lucide-react";
import { HERO_CONTENT } from "@/content/hero";
import {
  Draggable,
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
  SplitText,
  useGSAP,
} from "@/lib/gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Masked line-by-line rise + pill wipe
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

        // 2. Pop-in + gentle float on stickers, paused when hero is off-screen
        const stickers = gsap.utils.toArray<HTMLElement>(".hero-sticker");
        if (stickers.length > 0) {
          gsap.from(stickers, {
            scale: 0.6,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "back.out(1.7)",
            delay: 0.25,
          });

          const floatTweens = stickers.map((el, idx) =>
            gsap.to(el, {
              y: idx % 2 === 0 ? -10 : 10,
              rotation: idx % 2 === 0 ? 3 : -3,
              duration: 2.8 + idx * 0.35,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            })
          );

          // Rotating circular badge
          const badgeSpin = gsap.to(".hero-circular-badge", {
            rotation: 360,
            duration: 24,
            repeat: -1,
            ease: "none",
          });

          // Team cursors gliding along dashed SVG paths
          const cursorLoops = [
            gsap.to(".team-cursor-erp", {
              motionPath: {
                path: "#cursor-path-erp",
                align: "#cursor-path-erp",
                alignOrigin: [0.1, 0.1],
              },
              duration: 7,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
            gsap.to(".team-cursor-dms", {
              motionPath: {
                path: "#cursor-path-dms",
                align: "#cursor-path-dms",
                alignOrigin: [0.1, 0.1],
              },
              duration: 8.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
            gsap.to(".team-cursor-ai", {
              motionPath: {
                path: "#cursor-path-ai",
                align: "#cursor-path-ai",
                alignOrigin: [0.1, 0.1],
              },
              duration: 6.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
          ];

          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            onLeave: () => {
              floatTweens.forEach((t) => t.pause());
              badgeSpin.pause();
              cursorLoops.forEach((t) => t.pause());
            },
            onEnterBack: () => {
              floatTweens.forEach((t) => t.play());
              badgeSpin.play();
              cursorLoops.forEach((t) => t.play());
            },
          });

          // Draggable springy stickers on desktop
          if (window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) {
            stickers.forEach((sticker) => {
              Draggable.create(sticker, {
                type: "x,y",
                bounds: stageRef.current ?? undefined,
                onDragEnd() {
                  gsap.to(this.target, {
                    x: 0,
                    y: 0,
                    duration: 0.65,
                    ease: "elastic.out(1, 0.45)",
                  });
                },
              });
            });
          }
        }

        // 3. Light pointer parallax on sticker layer
        const parallaxLayer = sectionRef.current?.querySelector<HTMLElement>(
          ".hero-parallax-layer"
        );
        const container = sectionRef.current;
        if (parallaxLayer && container) {
          const xTo = gsap.quickTo(parallaxLayer, "x", {
            duration: 0.5,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(parallaxLayer, "y", {
            duration: 0.5,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const rect = container.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            xTo(nx * 22);
            yTo(ny * 16);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          container.addEventListener("pointermove", onMove);
          container.addEventListener("pointerleave", onLeave);
          return () => {
            container.removeEventListener("pointermove", onMove);
            container.removeEventListener("pointerleave", onLeave);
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
      {/* Soft drifting light-blue cloud shadows (CSS transform only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-brand-200/45 blur-3xl animate-cloud-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 w-[540px] h-[540px] rounded-full bg-gradient-to-br from-brand-200/40 to-accent-cyan/20 blur-3xl animate-cloud-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
      />

      {/* Stage container */}
      <div
        ref={stageRef}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* Decorative floating stickers, dashed paths, and team cursors (desktop/tablet margins, never overlapping text) */}
        <div
          aria-hidden="true"
          className="hero-parallax-layer hidden md:block pointer-events-none absolute inset-0 z-10"
        >
          {/* Dashed paths for decorative team cursors */}
          <svg
            viewBox="0 0 1200 520"
            className="w-full h-full opacity-55"
            fill="none"
          >
            <path
              id="cursor-path-erp"
              d="M 55 110 Q 125 65 165 135"
              stroke="#99C0EA"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              id="cursor-path-dms"
              d="M 1040 115 Q 1125 185 1070 275"
              stroke="#99C0EA"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              id="cursor-path-ai"
              d="M 140 340 Q 240 390 290 310"
              stroke="#2BB8D6"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
          </svg>

          {/* Team cursor pills */}
          <div className="team-cursor-erp pointer-events-none absolute top-0 left-0 inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-brand-600 rotate-12 rounded-xs" />
            <span className="px-2 py-0.5 rounded-full bg-brand-600 text-white text-xs font-bold shadow-xs">
              ERP
            </span>
          </div>
          <div className="team-cursor-dms pointer-events-none absolute top-0 left-0 inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-brand-700 -rotate-12 rounded-xs" />
            <span className="px-2 py-0.5 rounded-full bg-brand-700 text-white text-xs font-bold shadow-xs">
              DMS
            </span>
          </div>
          <div className="team-cursor-ai pointer-events-none absolute top-0 left-0 inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-accent-cyan rotate-12 rounded-xs" />
            <span className="px-2 py-0.5 rounded-full bg-brand-800 text-white text-xs font-bold shadow-xs">
              AI
            </span>
          </div>

          {/* Draggable HDQ SVG Stickers in outer margins */}
          <div className="hero-sticker pointer-events-auto cursor-grab active:cursor-grabbing absolute top-4 left-4 lg:left-6 rounded-2xl bg-white border border-brand-200 shadow-card px-3.5 py-2.5 flex items-center gap-2 -rotate-6">
            <span className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <Workflow className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-brand-800">ERP</span>
          </div>

          <div className="hero-sticker pointer-events-auto cursor-grab active:cursor-grabbing absolute top-4 right-4 lg:right-8 rounded-2xl bg-brand-700 text-white border border-brand-600 shadow-card px-3.5 py-2.5 flex items-center gap-2 rotate-6">
            <span className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold">E.Commerce</span>
          </div>

          <div className="hero-sticker pointer-events-auto cursor-grab active:cursor-grabbing absolute bottom-24 left-4 lg:left-10 rounded-2xl bg-white border border-brand-200 shadow-card px-3.5 py-2.5 flex items-center gap-2 rotate-3">
            <span className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <Boxes className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-brand-800">WMS</span>
          </div>

          <div className="hero-sticker pointer-events-auto cursor-grab active:cursor-grabbing absolute bottom-24 right-4 lg:right-10 rounded-2xl bg-white border border-brand-200 shadow-card px-3.5 py-2.5 flex items-center gap-2 -rotate-3">
            <span className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <Truck className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-brand-800">DMS</span>
          </div>

          <div className="hero-sticker pointer-events-auto cursor-grab active:cursor-grabbing hidden xl:flex absolute top-44 left-4 rounded-2xl bg-brand-50 border border-brand-200 shadow-soft px-3 py-2 items-center gap-2 -rotate-3">
            <Cpu className="w-4 h-4 text-brand-600" />
            <span className="text-xs font-bold text-brand-800">AI</span>
          </div>

          {/* 4-point sparkle SVG */}
          <div className="hero-sticker pointer-events-none absolute top-48 right-6 hidden xl:block">
            <Sparkles className="w-7 h-7 text-brand-500" />
          </div>

          {/* Rotating circular slogan badge (clear of DMS sticker & marquee) */}
          <div className="hero-circular-badge pointer-events-none hidden lg:flex absolute top-24 right-14 xl:right-20 w-24 h-24 items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <defs>
                <path
                  id="hero-slogan-circle"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                fill="#2F62A1"
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="1.6"
              >
                <textPath href="#hero-slogan-circle">
                  HDQ SOLUTION · CHUYỂN ĐỔI SỐ ·
                </textPath>
              </text>
            </svg>
          </div>
        </div>

        {/* Centered Hero Composition */}
        <div className="relative z-20 mx-auto max-w-4xl text-center space-y-6 pt-2 pb-12 sm:pb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs sm:text-sm font-semibold">
            <span
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 bg-gradient-to-r from-brand-600 to-accent-cyan hdq-slant"
            />
            <span>{HERO_CONTENT.badge}</span>
          </div>

          <h1
            ref={headingRef}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.24] py-1"
          >
            Giải pháp công nghệ thông tin &amp;{" "}
            <span className="hero-pill-wrap relative inline-block px-3 py-0.5 mx-0.5 rounded-2xl bg-brand-600 text-white overflow-hidden align-baseline">
              <span
                aria-hidden="true"
                className="hero-pill-bg absolute inset-0 bg-brand-600"
              />
              <span className="relative z-10">Chuyển đổi số</span>
            </span>{" "}
            doanh nghiệp
          </h1>

          <p className="mx-auto text-base sm:text-lg lg:text-xl text-muted leading-relaxed max-w-2xl">
            {HERO_CONTENT.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base shadow-soft transition-colors"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 font-semibold text-sm sm:text-base transition-colors"
            >
              <span>{HERO_CONTENT.secondaryCta.label}</span>
            </a>
          </div>
        </div>

        {/* Partial dial peeking at bottom of Hero, unclipped apex & flush on divider */}
        <div
          aria-hidden="true"
          className="relative z-10 mx-auto max-w-md flex flex-col items-center pointer-events-none"
        >
          <span className="mb-1 px-3.5 py-1 rounded-full bg-brand-800 text-white text-xs font-bold tracking-wider">
            CUỘN XUỐNG
          </span>
          <svg
            viewBox="0 0 360 96"
            className="w-72 sm:w-96 h-20 sm:h-24 block"
          >
            <path
              d="M 41.436 96 A 160 160 0 0 1 318.564 96"
              fill="#F5F9FE"
              stroke="#C5DCF3"
              strokeWidth="2"
            />
            {/* Symmetric ticks inside the arc centered at (180, 176), r=160 */}
            <line
              x1="180"
              y1="26"
              x2="180"
              y2="40"
              stroke="#2F62A1"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="147.5"
              y1="29.5"
              x2="150.5"
              y2="43"
              stroke="#99C0EA"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="212.5"
              y1="29.5"
              x2="209.5"
              y2="43"
              stroke="#99C0EA"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="116.6"
              y1="40"
              x2="122.5"
              y2="52.5"
              stroke="#99C0EA"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="243.4"
              y1="40"
              x2="237.5"
              y2="52.5"
              stroke="#99C0EA"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Infinite marquee of 6 service names (flush under dial) */}
        <div className="relative z-20 pt-6 border-t border-border/80 bg-bg">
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
