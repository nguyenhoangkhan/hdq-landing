"use client";

import React, { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

export function CursorCompanion() {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    const rafEnable = window.requestAnimationFrame(() => setEnabled(true));
    return () => window.cancelAnimationFrame(rafEnable);
  }, []);

  useEffect(() => {
    if (!enabled || !pillRef.current || !labelRef.current) return;

    ensureGsapRegistered();

    const pill = pillRef.current;
    const labelEl = labelRef.current;

    const xTo = gsap.quickTo(pill, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(pill, "y", { duration: 0.22, ease: "power3.out" });

    let currentText = "";
    let visible = false;

    const setLabel = (text: string) => {
      if (text === currentText) return;
      currentText = text;
      labelEl.textContent = text;
      const shouldShow = text.length > 0;
      if (shouldShow !== visible) {
        visible = shouldShow;
        gsap.to(pill, {
          opacity: shouldShow ? 1 : 0,
          scale: shouldShow ? 1 : 0.85,
          duration: 0.16,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const resolveContextLabel = (target: EventTarget | null): string => {
      if (!(target instanceof Element)) return "";
      const custom = target.closest<HTMLElement>("[data-cursor]");
      if (custom?.dataset.cursor) return custom.dataset.cursor;
      const tel = target.closest('a[href^="tel:"]');
      if (tel) return "Gọi";
      return "";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      xTo(e.clientX + 16);
      yTo(e.clientY + 16);
      setLabel(resolveContextLabel(e.target));
    };

    const onPointerLeave = () => {
      setLabel("");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] opacity-0 -translate-x-0 -translate-y-0 select-none"
    >
      <span
        ref={labelRef}
        className="inline-flex items-center px-3 py-1 rounded-full bg-brand-800 text-white text-xs font-bold shadow-lg border border-brand-500/40"
      />
    </div>
  );
}
