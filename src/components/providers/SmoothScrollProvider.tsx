"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "motion/react";
import {
  ensureGsapRegistered,
  gsap,
  ScrollSmoother,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";
import type { SolutionKey } from "@/content/services";
import { CONTACT_CONTENT } from "@/content/contact";

export interface LiveActivityState {
  id: number;
  type: "info" | "success" | "error";
  text: string;
}

interface AppInteractionContextValue {
  scrollToSection: (href: string) => void;
  selectedSolution: SolutionKey | null;
  setSelectedSolution: (solution: SolutionKey | null) => void;
  timerStarted: boolean;
  startTimer: () => void;
  resetQuoteState: () => void;
  quoteStep: 1 | 2 | 3;
  setQuoteStep: (step: 1 | 2 | 3) => void;
  submittedElapsed: number | null;
  setSubmittedElapsed: (elapsed: number | null) => void;
  requestQuoteWithSolution: (solution?: SolutionKey) => void;
  formInView: boolean;
  setFormInView: (inView: boolean) => void;
  formSecondsLeft: number;
  setFormSecondsLeft: React.Dispatch<React.SetStateAction<number>>;
  liveActivity: LiveActivityState | null;
  triggerLiveActivity: (
    type: LiveActivityState["type"],
    text: string
  ) => void;
}

const AppInteractionContext = createContext<AppInteractionContextValue>({
  scrollToSection: () => {},
  selectedSolution: null,
  setSelectedSolution: () => {},
  timerStarted: false,
  startTimer: () => {},
  resetQuoteState: () => {},
  quoteStep: 1,
  setQuoteStep: () => {},
  submittedElapsed: null,
  setSubmittedElapsed: () => {},
  requestQuoteWithSolution: () => {},
  formInView: false,
  setFormInView: () => {},
  formSecondsLeft: 40,
  setFormSecondsLeft: () => {},
  liveActivity: null,
  triggerLiveActivity: () => {},
});

export function useAppInteraction() {
  return useContext(AppInteractionContext);
}

function SmootherInitializer({
  smootherRef,
  programmaticFocusRef,
}: {
  smootherRef: React.MutableRefObject<ScrollSmoother | null>;
  programmaticFocusRef: React.MutableRefObject<boolean>;
}) {
  useGSAP(() => {
    ensureGsapRegistered();

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktopMotion:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isReducedOrMobile:
          "(max-width: 1023px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktopMotion } = context.conditions ?? {};
        const isTouch = ScrollTrigger.isTouch > 0;
        const wrapper = document.getElementById("smooth-wrapper");
        const content = document.getElementById("smooth-content");

        if (isDesktopMotion && !isTouch && wrapper && content) {
          smootherRef.current = ScrollSmoother.create({
            wrapper,
            content,
            smooth: 1,
            effects: false,
            smoothTouch: 0,
            onFocusIn: () => {
              if (programmaticFocusRef.current) {
                return false;
              }
            },
          });
        } else {
          smootherRef.current = null;
        }

        const rafId = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          window.cancelAnimationFrame(rafId);
          smootherRef.current?.kill();
          smootherRef.current = null;
        };
      }
    );

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
    };
  });

  return null;
}

function focusTargetElement(
  target: HTMLElement,
  programmaticFocusRef: React.MutableRefObject<boolean>
) {
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  programmaticFocusRef.current = true;
  target.focus({ preventScroll: true });
  programmaticFocusRef.current = false;
}

function findSolutionLabel(key: SolutionKey): string {
  for (const group of CONTACT_CONTENT.solutionGroups) {
    const found = group.options.find((opt) => opt.key === key);
    if (found) return found.label;
  }
  return key;
}

export function SmoothScrollProvider({
  children,
  overlay,
}: {
  children: React.ReactNode;
  overlay?: React.ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const smootherRef = useRef<ScrollSmoother | null>(null);
  const programmaticFocusRef = useRef(false);
  const liveTimerRef = useRef<number | null>(null);

  const [selectedSolution, setSelectedSolution] =
    useState<SolutionKey | null>(null);
  const [timerStarted, setTimerStarted] = useState(false);
  const [quoteStep, setQuoteStep] = useState<1 | 2 | 3>(1);
  const [submittedElapsed, setSubmittedElapsed] = useState<number | null>(null);
  const [formInView, setFormInView] = useState(false);
  const [formSecondsLeft, setFormSecondsLeft] = useState(40);
  const [liveActivity, setLiveActivity] = useState<LiveActivityState | null>(
    null
  );

  const triggerLiveActivity = useCallback(
    (type: LiveActivityState["type"], text: string) => {
      if (liveTimerRef.current) {
        window.clearTimeout(liveTimerRef.current);
      }
      setLiveActivity({ id: Date.now(), type, text });
      liveTimerRef.current = window.setTimeout(() => {
        setLiveActivity(null);
      }, 2800);
    },
    []
  );

  const startTimer = useCallback(() => {
    setTimerStarted(true);
  }, []);

  const resetQuoteState = useCallback(() => {
    setSelectedSolution(null);
    setTimerStarted(false);
    setQuoteStep(1);
    setSubmittedElapsed(null);
    setFormSecondsLeft(40);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) {
      if (href === "#top") {
        if (smootherRef.current) {
          smootherRef.current.scrollTo(0, true);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
      return;
    }

    const headerOffset = 84;
    const content =
      contentRef.current ?? document.getElementById("smooth-content");
    if (smootherRef.current && content) {
      const rawY =
        target.getBoundingClientRect().top -
        content.getBoundingClientRect().top -
        headerOffset;
      const maxY = ScrollTrigger.maxScroll(window);
      const y = Math.min(Math.max(0, rawY), maxY);
      smootherRef.current.scrollTo(y, true);
    } else {
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }

    focusTargetElement(target, programmaticFocusRef);
  }, []);

  const requestQuoteWithSolution = useCallback(
    (solution?: SolutionKey) => {
      if (solution) {
        setSelectedSolution(solution);
        setTimerStarted(true);
        setQuoteStep(1);
        setSubmittedElapsed(null);
        triggerLiveActivity("info", `Đã chọn: ${findSolutionLabel(solution)}`);
      }
      scrollToSection("#lien-he");
    },
    [scrollToSection, triggerLiveActivity]
  );

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length <= 1) return;

    let done = false;
    const onRefresh = () => {
      if (done) return;
      done = true;
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      scrollToSection(hash);
    };

    ScrollTrigger.addEventListener("refresh", onRefresh);
    return () => {
      done = true;
      ScrollTrigger.removeEventListener("refresh", onRefresh);
    };
  }, [scrollToSection]);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      e.preventDefault();
      scrollToSection(href);
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [scrollToSection]);

  return (
    <MotionConfig reducedMotion="user">
      <AppInteractionContext.Provider
        value={{
          scrollToSection,
          selectedSolution,
          setSelectedSolution,
          timerStarted,
          startTimer,
          resetQuoteState,
          quoteStep,
          setQuoteStep,
          submittedElapsed,
          setSubmittedElapsed,
          requestQuoteWithSolution,
          formInView,
          setFormInView,
          formSecondsLeft,
          setFormSecondsLeft,
          liveActivity,
          triggerLiveActivity,
        }}
      >
        {overlay}
        <div id="smooth-wrapper" ref={wrapperRef}>
          <div id="smooth-content" ref={contentRef}>
            <SmootherInitializer
              smootherRef={smootherRef}
              programmaticFocusRef={programmaticFocusRef}
            />
            {children}
          </div>
        </div>
      </AppInteractionContext.Provider>
    </MotionConfig>
  );
}
