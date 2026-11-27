"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

export function FloatingContact() {
  const [hiddenOnInput, setHiddenOnInput] = useState(false);
  const [hiddenOnSection, setHiddenOnSection] = useState(false);

  // Hide floating bar on mobile when typing in form controls
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        setHiddenOnInput(true);
      }
    };
    const onFocusOut = () => {
      setHiddenOnInput(false);
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  // Hide floating bar while #lien-he, closing CTA, or footer is in view
  useEffect(() => {
    const ids = ["lien-he", "closing-cta", "site-footer"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target, entry.isIntersecting);
        });
        const anyVisible = Array.from(visibleMap.values()).some(Boolean);
        setHiddenOnSection(anyVisible);
      },
      { threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (hiddenOnInput || hiddenOnSection) return null;

  return (
    <div
      aria-label="Liên hệ nhanh trên di động"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 lg:hidden"
    >
      <a
        href={SITE_CONFIG.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-brand-200 text-brand-700 font-semibold text-xs shadow-card hover:bg-brand-50 transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-brand-600" aria-hidden="true" />
        <span>Zalo</span>
      </a>

      <a
        href={SITE_CONFIG.hotlineHref}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-600 text-white font-semibold text-xs shadow-card hover:bg-brand-700 transition-colors"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        <span>Gọi ngay</span>
      </a>
    </div>
  );
}
