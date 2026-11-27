"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Code2,
  Compass,
  Database,
  FlaskConical,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { SERVICES_CONTENT, type ServiceItem } from "@/content/services";
import { useAppInteraction } from "@/components/providers/SmoothScrollProvider";

const ICON_MAP: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  "shopping-bag": ShoppingBag,
  database: Database,
  compass: Compass,
  flask: FlaskConical,
  sparkles: Sparkles,
};

function ServiceBentoCard({
  item,
  spanClass,
}: {
  item: ServiceItem;
  spanClass: string;
}) {
  const { requestQuoteWithSolution } = useAppInteraction();
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const Icon = ICON_MAP[item.icon];

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`group relative rounded-3xl border border-border bg-white p-7 sm:p-8 shadow-soft overflow-hidden flex flex-col justify-between ${spanClass}`}
    >
      {/* Pointer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(65, 124, 191, 0.11), transparent 70%)`,
        }}
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
            {item.indexLabel}
          </span>
        </div>

        <h3 className="mt-6 text-xl sm:text-2xl font-bold text-ink leading-snug">
          {item.title}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="relative mt-7 pt-5 border-t border-border/80 flex items-center justify-between">
        <button
          type="button"
          onClick={() => requestQuoteWithSolution(item.preselectSolution)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors cursor-pointer"
        >
          <span>
            {item.preselectSolution
              ? `Nhận báo giá ${item.preselectSolution}`
              : SERVICES_CONTENT.ctaLabel}
          </span>
          <ArrowRight
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}

export function ServicesSection() {
  return (
    <section
      id="dich-vu"
      className="relative bg-bg py-20 sm:py-24 lg:py-28 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
            <span
              aria-hidden="true"
              className="w-2 h-2 bg-brand-600 hdq-slant"
            />
            <span>{SERVICES_CONTENT.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-ink">
            {SERVICES_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            {SERVICES_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_CONTENT.items.map((item, idx) => {
            // Asymmetric 3-column bento: Row 1 (2+1), Row 2 (1+2), Row 3 (2+1) — zero holes
            const isWide = idx === 0 || idx === 3 || idx === 4;
            return (
              <ServiceBentoCard
                key={item.id}
                item={item}
                spanClass={isWide ? "lg:col-span-2" : "lg:col-span-1"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
