"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUp, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { SectionNotch } from "@/components/ui/SectionNotch";
import { ensureGsapRegistered, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useAppInteraction } from "@/components/providers/SmoothScrollProvider";

const TECH_TILES = [
  "Astro.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Redis",
  "FastAPI",
  "React",
  "Docker",
  "MySQL HA",
  "Elasticsearch",
  "Prometheus",
] as const;

const FOOTER_WORDMARK = "HDQ SOLUTION".split("");

export function FooterSection() {
  const { scrollToSection } = useAppInteraction();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Orbiting/floating tech tiles around Final CTA, paused when off-screen
        const tiles = gsap.utils.toArray<HTMLElement>(".cta-tech-tile");
        const tileTweens = tiles.map((tile, idx) =>
          gsap.to(tile, {
            y: idx % 2 === 0 ? -9 : 9,
            x: idx % 3 === 0 ? 6 : -6,
            rotation: idx % 2 === 0 ? 2 : -2,
            duration: 2.6 + (idx % 4) * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          })
        );

        ScrollTrigger.create({
          trigger: "#closing-cta",
          start: "top bottom",
          end: "bottom top",
          onLeave: () => tileTweens.forEach((t) => t.pause()),
          onEnterBack: () => tileTweens.forEach((t) => t.play()),
        });

        // Giant footer letters bounce in on scroll
        const letters = gsap.utils.toArray<HTMLElement>(".footer-wordmark-char");
        if (letters.length > 0) {
          gsap.from(letters, {
            y: 44,
            opacity: 0,
            duration: 0.55,
            stagger: 0.035,
            ease: "back.out(1.6)",
            scrollTrigger: {
              trigger: ".footer-wordmark",
              start: "top 92%",
              once: true,
            },
          });
        }
      });
    },
    { scope: wrapperRef }
  );

  const handleLetterHover = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      e.currentTarget,
      { rotation: -8, y: -6 },
      {
        rotation: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.35)",
        overwrite: "auto",
      }
    );
  };

  return (
    <div ref={wrapperRef}>
      {/* Closing CTA with floating tech tiles (only technologies from project data) */}
      <section
        id="closing-cta"
        className="relative bg-[#EBF3FC] py-16 sm:py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 w-96 h-96 rounded-full bg-brand-200/35 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-border p-8 sm:p-12 shadow-card">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
                  {SITE_CONFIG.closingCta.eyebrow}
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink">
                  {SITE_CONFIG.closingCta.heading}
                </h2>
                <p className="mt-3 text-base text-muted leading-relaxed">
                  {SITE_CONFIG.closingCta.description}
                </p>
              </div>

              <a
                href={SITE_CONFIG.closingCta.buttonHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base shrink-0 shadow-soft transition-colors"
              >
                <span>{SITE_CONFIG.closingCta.buttonLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Floating tech tiles */}
            <div
              aria-hidden="true"
              className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
              {TECH_TILES.map((tech) => (
                <span
                  key={tech}
                  className="cta-tech-tile inline-flex items-center px-3.5 py-1.5 rounded-full bg-bg-alt border border-brand-200 text-xs font-semibold text-brand-800 shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curved notch transition above footer */}
      <SectionNotch topColor="#EBF3FC" bottomColor="#FFFFFF" />

      {/* Footer */}
      <footer
        id="site-footer"
        className="relative bg-white pt-12 pb-24 lg:pb-10 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-border">
            <div className="md:col-span-5 space-y-4">
              <Image
                src="/logo.png"
                alt="HDQ Solution"
                width={1646}
                height={389}
                className="h-9 w-auto"
              />
              <p className="text-sm text-muted leading-relaxed max-w-md">
                {SITE_CONFIG.footer.description}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-ink">
                Dịch vụ chính
              </h3>
              <ul className="space-y-2.5">
                {SITE_CONFIG.footer.serviceLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-muted hover:text-brand-600 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink">
                  Liên hệ trực tiếp
                </h3>
                <button
                  type="button"
                  onClick={() => scrollToSection("#top")}
                  aria-label="Về đầu trang"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-600 hover:bg-brand-700 text-white shadow-soft transition-colors cursor-pointer shrink-0"
                >
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.hotlineHref}
                    className="inline-flex items-center gap-2.5 text-ink hover:text-brand-600 font-semibold transition-colors"
                  >
                    <Phone
                      className="w-4 h-4 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>Hotline: {SITE_CONFIG.hotline}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-ink hover:text-brand-600 font-semibold transition-colors"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>Zalo: Nhắn tin ngay</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 text-muted">
                  <MapPin
                    className="w-4 h-4 text-brand-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-muted">
            <p>{SITE_CONFIG.footer.copyright}</p>
            <p>{SITE_CONFIG.footer.legalNote}</p>
          </div>

          {/* Giant full-width HDQ SOLUTION wordmark (aria-hidden, no horizontal overflow) */}
          <div
            aria-hidden="true"
            className="footer-wordmark mt-8 select-none overflow-hidden flex items-center justify-between w-full font-bold tracking-tighter text-brand-600/15 leading-none"
          >
            {FOOTER_WORDMARK.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                onMouseEnter={handleLetterHover}
                className="footer-wordmark-char inline-block text-[clamp(2.2rem,9.8vw,8.5rem)] hover:text-brand-600/40 transition-colors cursor-default"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
