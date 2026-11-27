"use client";

import React, { useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  SplitText,
  useGSAP,
} from "@/lib/gsap";

interface MaskedHeadingProps {
  as?: "h2" | "h3";
  className?: string;
  children: React.ReactNode;
}

export function MaskedHeading({
  as = "h2",
  className = "",
  children,
}: MaskedHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = headingRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create(el, {
          type: "lines",
          linesClass: "split-line-mask",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            });
          },
        });
      });
    },
    { scope: headingRef }
  );

  const Tag = as;
  return (
    <Tag ref={headingRef} className={className}>
      {children}
    </Tag>
  );
}
