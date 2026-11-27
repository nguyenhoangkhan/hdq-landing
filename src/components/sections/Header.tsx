"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/content/site";
import { useAppInteraction } from "@/components/providers/SmoothScrollProvider";

const SECTION_NAMES: Record<string, string> = {
  "#top": "Trang chủ",
  "#tong-quan": "Tổng quan",
  "#dich-vu": "Dịch vụ",
  "#du-an": "Dự án",
  "#quy-trinh": "Quy trình",
  "#lien-he": "Liên hệ",
};

const RING_RADIUS = 10;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function RollingText({ text }: { text: string }) {
  return (
    <span className="roll-link">
      <span className="roll-link-inner">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </span>
  );
}

export function Header() {
  const {
    scrollToSection,
    timerStarted,
    quoteStep,
    submittedElapsed,
    formInView,
    formSecondsLeft,
    liveActivity,
  } = useAppInteraction();

  const shouldReduceMotion = useReducedMotion();

  const [isIsland, setIsIsland] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#top");

  const barProgressRef = useRef<HTMLDivElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const isIslandRef = useRef(false);

  // Scroll listener: updates progress DOM refs directly (zero React re-render per scroll frame)
  // and applies hysteresis (enter island > 56, exit island < 28)
  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (barProgressRef.current) {
        barProgressRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (ringCircleRef.current) {
        ringCircleRef.current.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE * (1 - ratio)
        );
      }

      if (!isIslandRef.current && scrollY > 56) {
        isIslandRef.current = true;
        setIsIsland(true);
      } else if (isIslandRef.current && scrollY < 28) {
        isIslandRef.current = false;
        setIsIsland(false);
        setExpanded(false);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Active-section tracking via IntersectionObserver
  useEffect(() => {
    const ids = [
      "top",
      ...SITE_CONFIG.navLinks.map((link) => link.href.slice(1)),
    ];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const closeExpanded = useCallback(() => {
    setExpanded(false);
  }, []);

  // Handle Esc, outside tap, and mobile body scroll lock + focus management when expanded
  useEffect(() => {
    if (!expanded) return;

    const isMobile = window.innerWidth < 1024;
    const prevOverflow = document.body.style.overflow;
    if (isMobile) {
      document.body.style.overflow = "hidden";
      window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 30);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
        toggleBtnRef.current?.focus();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        islandRef.current &&
        e.target instanceof Node &&
        !islandRef.current.contains(e.target)
      ) {
        setExpanded(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      if (isMobile) {
        document.body.style.overflow = prevOverflow;
      }
    };
  }, [expanded]);

  const handleNavClick = (href: string) => {
    setExpanded(false);
    scrollToSection(href);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isIsland || e.pointerType !== "mouse") return;
    if (hoverCloseTimerRef.current) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    setExpanded(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isIsland || e.pointerType !== "mouse") return;
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setExpanded(false);
    }, 180);
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (
      isIsland &&
      expanded &&
      e.relatedTarget instanceof Node &&
      !e.currentTarget.contains(e.relatedTarget)
    ) {
      setExpanded(false);
    }
  };

  // Determine live activity banner inside collapsed island
  const showFormProgress =
    !liveActivity &&
    formInView &&
    timerStarted &&
    submittedElapsed === null;
  const formCountdownLabel = `${String(Math.floor(formSecondsLeft / 60)).padStart(
    2,
    "0"
  )}:${String(formSecondsLeft % 60).padStart(2, "0")}`;

  const activeSectionLabel = SECTION_NAMES[activeHref] ?? "HDQ Solution";
  const isWideActivity = Boolean(liveActivity || showFormProgress);

  const springTransition = shouldReduceMotion
    ? { duration: 0.15 }
    : { type: "spring" as const, stiffness: 320, damping: 26, mass: 0.9 };

  // State A ("bar") when at top and not mobile-expanded; State B ("island") or State C ("expanded") when scrolled or mobile-expanded
  const showIslandShell = isIsland || expanded;

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none flex justify-center">
      <motion.div
        ref={islandRef}
        layout
        transition={springTransition}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={() => {
          if (isIsland && window.innerWidth >= 1024) setExpanded(true);
        }}
        onBlur={handleBlur}
        className={`pointer-events-auto relative overflow-hidden transition-colors duration-200 ${
          showIslandShell
            ? expanded
              ? "mt-[10px] w-[min(540px,calc(100vw-24px))] rounded-[28px] bg-[#0E1C30] text-white border border-white/15 shadow-[0_20px_50px_-12px_rgba(14,28,48,0.45)]"
              : isWideActivity
                ? "mt-[10px] w-[min(460px,calc(100vw-24px))] h-[52px] rounded-full bg-[#0E1C30] text-white border border-white/15 shadow-[0_16px_40px_-10px_rgba(14,28,48,0.38)]"
                : "mt-[10px] w-[min(380px,calc(100vw-24px))] sm:w-[min(410px,calc(100vw-24px))] h-[52px] rounded-full bg-[#0E1C30] text-white border border-white/15 shadow-[0_16px_40px_-10px_rgba(14,28,48,0.38)]"
            : "mt-0 w-full rounded-none bg-white text-ink border-b border-border"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {!showIslandShell ? (
            /* STATE A: Full-width white bar */
            <motion.div
              key="state-bar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="relative"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#top");
                  }}
                  className="inline-flex items-center shrink-0 rounded-lg focus-visible:outline-2"
                  aria-label="HDQ Solution - Về đầu trang"
                >
                  <Image
                    src="/logo.png"
                    alt="HDQ Solution"
                    width={1646}
                    height={389}
                    priority
                    className="h-7 sm:h-8 w-auto"
                  />
                </a>

                <nav
                  aria-label="Điều hướng chính"
                  className="hidden lg:flex items-center gap-1"
                >
                  {SITE_CONFIG.navLinks.map((link) => {
                    const isActive = activeHref === link.href;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        aria-current={isActive ? "location" : undefined}
                        className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-brand-50 text-brand-700 font-semibold"
                            : "text-ink/80 hover:text-brand-600"
                        }`}
                      >
                        <RollingText text={link.label} />
                      </a>
                    );
                  })}
                </nav>

                <div className="hidden lg:flex items-center gap-2.5">
                  <a
                    href={SITE_CONFIG.hotlineHref}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors"
                  >
                    <Phone
                      className="w-4 h-4 text-brand-600"
                      aria-hidden="true"
                    />
                    <RollingText text={SITE_CONFIG.hotline} />
                  </a>

                  <a
                    href="#lien-he"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    <RollingText text={SITE_CONFIG.ctaLabel} />
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <button
                  ref={toggleBtnRef}
                  type="button"
                  onClick={() => setExpanded(true)}
                  aria-expanded={expanded}
                  aria-label="Mở menu điều hướng"
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border bg-white text-ink hover:bg-brand-50 transition-colors cursor-pointer"
                >
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Thin bottom progress line */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-[2px] bg-brand-100/70 overflow-hidden"
              >
                <div
                  ref={barProgressRef}
                  className="h-full bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan origin-left will-change-transform"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </motion.div>
          ) : !expanded ? (
            /* STATE B: Compact Dynamic Island */
            <motion.div
              key="state-island"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => {
                if (window.innerWidth < 1024) setExpanded(true);
              }}
              className="h-[52px] px-2.5 flex items-center justify-between gap-2.5"
            >
              {/* Left: Cropped HDQ monogram inside white circle */}
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleNavClick("#top");
                }}
                aria-label="HDQ Solution - Về đầu trang"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs"
              >
                <span className="w-[24px] h-[16px] overflow-hidden relative block">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={1646}
                    height={389}
                    className="h-[16px] w-auto max-w-none object-left"
                  />
                </span>
              </a>

              {/* Center: Live activity OR current section name */}
              <div
                aria-live="polite"
                className="flex-1 min-w-0 flex items-center justify-center px-1"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {liveActivity ? (
                    <motion.span
                      key={`live-${liveActivity.id}`}
                      initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold truncate"
                    >
                      {liveActivity.type === "success" && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-accent-cyan shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {liveActivity.type === "error" && (
                        <AlertCircle
                          className="w-3.5 h-3.5 text-amber-300 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="truncate">{liveActivity.text}</span>
                    </motion.span>
                  ) : showFormProgress ? (
                    <motion.span
                      key={`form-step-${quoteStep}`}
                      initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2 text-xs font-semibold whitespace-nowrap"
                    >
                      <span>Bước {quoteStep}/3</span>
                      <span className="text-brand-200 tabular-nums">
                        {formCountdownLabel}
                      </span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key={activeSectionLabel}
                      initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.2 }}
                      className="text-xs sm:text-sm font-semibold text-white truncate"
                    >
                      {activeSectionLabel}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Circular progress ring + compact CTA (desktop) or menu button (mobile) */}
              <div className="flex items-center gap-2 shrink-0">
                <svg
                  viewBox="0 0 26 26"
                  className="w-6 h-6 -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="13"
                    cy="13"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="2.5"
                  />
                  <circle
                    ref={ringCircleRef}
                    cx="13"
                    cy="13"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#2BB8D6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={RING_CIRCUMFERENCE}
                  />
                </svg>

                <a
                  href="#lien-he"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="hidden lg:inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition-colors"
                >
                  Báo giá
                </a>

                <button
                  ref={toggleBtnRef}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpanded(true);
                  }}
                  aria-expanded={expanded}
                  aria-label="Mở menu điều hướng"
                  className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                >
                  <Menu className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ) : (
            /* STATE C: Expanded Dynamic Island */
            <motion.div
              key="state-expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/15">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
                    <span className="w-[26px] h-[17px] overflow-hidden relative block">
                      <Image
                        src="/logo.png"
                        alt=""
                        width={1646}
                        height={389}
                        className="h-[17px] w-auto max-w-none object-left"
                      />
                    </span>
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">
                      HDQ Solution
                    </p>
                    <p className="text-xs text-brand-200">{activeSectionLabel}</p>
                  </div>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeExpanded}
                  aria-label="Đóng menu điều hướng"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Điều hướng mở rộng"
                className="grid grid-cols-1 sm:grid-cols-2 gap-1.5"
              >
                {SITE_CONFIG.navLinks.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-brand-600 text-white font-semibold"
                          : "text-white/90 hover:bg-white/10"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2.5">
                <a
                  href={SITE_CONFIG.hotlineHref}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-cyan" aria-hidden="true" />
                  <span>{SITE_CONFIG.hotline}</span>
                </a>

                <a
                  href="#lien-he"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#lien-he");
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-600 hover:bg-brand-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>{SITE_CONFIG.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
