"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_CONFIG } from "@/content/site";
import { useAppInteraction } from "@/components/providers/SmoothScrollProvider";

export function Header() {
  const { scrollToSection } = useAppInteraction();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setProgress(ratio);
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

  // Body scroll lock, Esc handling, and focus management for mobile menu
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border-b border-border shadow-[0_8px_28px_-12px_rgba(47,98,161,0.16)] py-2.5"
            : "bg-white/70 backdrop-blur-sm border-b border-transparent py-3.5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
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
              className={`w-auto transition-all duration-300 ${
                scrolled ? "h-7 sm:h-8" : "h-8 sm:h-9"
              }`}
            />
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-7"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink/80 hover:text-brand-600 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={SITE_CONFIG.hotlineHref}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-600" aria-hidden="true" />
              <span>{SITE_CONFIG.hotline}</span>
            </a>

            <a
              href="#lien-he"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <span>{SITE_CONFIG.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Mở menu điều hướng"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border bg-white text-ink hover:bg-brand-50 transition-colors"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Thin scroll progress bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2px] bg-brand-100/60 overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan origin-left will-change-transform"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Accessible mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
              aria-hidden="true"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
            />

            <motion.div
              id="mobile-nav-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu điều hướng di động"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white shadow-2xl border-l border-border flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-border">
                  <Image
                    src="/logo.png"
                    alt="HDQ Solution"
                    width={1646}
                    height={389}
                    className="h-7 w-auto"
                  />
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      toggleBtnRef.current?.focus();
                    }}
                    aria-label="Đóng menu điều hướng"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-border text-ink hover:bg-brand-50"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav
                  aria-label="Menu di động"
                  className="mt-6 flex flex-col gap-2"
                >
                  {SITE_CONFIG.navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="px-4 py-3 rounded-xl text-base font-medium text-ink hover:bg-brand-50 hover:text-brand-600 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-border flex flex-col gap-3">
                <a
                  href={SITE_CONFIG.hotlineHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border text-brand-700 font-semibold hover:bg-brand-50 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Hotline: {SITE_CONFIG.hotline}</span>
                </a>
                <a
                  href="#lien-he"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#lien-he");
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold transition-colors"
                >
                  <span>{SITE_CONFIG.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
