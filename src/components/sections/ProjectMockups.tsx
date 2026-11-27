"use client";

import React from "react";
import type { CaseStudyItem, TemplateItem } from "@/content/projects";

export function CaseStudyMockup({
  type,
}: {
  type: CaseStudyItem["mockupType"];
}) {
  if (type === "storefront") {
    return (
      <div className="mockup-stage rounded-2xl border border-border bg-bg-alt p-5 sm:p-6 min-h-[290px] lg:min-h-[370px] h-full flex flex-col justify-between shadow-inner">
        {/* Browser chrome */}
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
          </div>
          <div className="h-4 w-36 rounded-full bg-white border border-border" />
          <div className="w-5 h-5 rounded-md bg-brand-100 border border-brand-200" />
        </div>

        {/* Storefront hero banner */}
        <div className="mt-3 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 p-4 text-white flex items-center justify-between gap-3">
          <div className="space-y-1.5 flex-1">
            <div className="h-2.5 w-20 rounded-full bg-white/40" />
            <div className="h-3.5 w-3/4 rounded-full bg-white/90" />
            <div className="h-2 w-1/2 rounded-full bg-white/60" />
          </div>
          <div className="w-14 h-12 rounded-lg bg-white/15 border border-white/25 shrink-0 flex items-center justify-center">
            <div className="w-6 h-6 rounded-md bg-accent-cyan/80 hdq-slant" />
          </div>
        </div>

        {/* Product grid + Cart sync */}
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white border border-border p-2.5 space-y-2"
            >
              <div className="h-12 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center">
                <div className="w-6 h-6 rounded-md bg-brand-200/80" />
              </div>
              <div className="h-2 w-4/5 rounded-full bg-brand-200" />
              <div className="flex items-center justify-between">
                <div className="h-2 w-1/2 rounded-full bg-brand-500/70" />
                <div className="w-4 h-4 rounded-full bg-brand-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Payment & Inventory Sync Bar */}
        <div className="mt-3 rounded-xl bg-white border border-border px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan" />
            <span className="h-2 w-24 rounded-full bg-brand-200" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-10 rounded-md bg-brand-50 border border-brand-200" />
            <span className="h-4 w-10 rounded-md bg-brand-600" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "ai-crm") {
    return (
      <div className="mockup-stage rounded-2xl border border-white/25 bg-white/95 text-ink p-5 sm:p-6 min-h-[290px] lg:min-h-[370px] h-full flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <span className="text-xs font-semibold text-brand-700">
            AI Assistant → CRM Pipeline
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-600 bg-white px-2.5 py-0.5 rounded-full border border-border">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            24/7
          </span>
        </div>

        {/* Chat bubbles -> Classification -> CRM card */}
        <div className="mt-3 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-full bg-brand-100 border border-brand-200 shrink-0" />
            <div className="rounded-2xl rounded-tl-sm bg-white border border-border p-2.5 flex-1 space-y-1.5">
              <div className="h-2 w-4/5 rounded-full bg-brand-200" />
              <div className="h-2 w-3/5 rounded-full bg-brand-100" />
            </div>
          </div>

          <div className="flex items-start justify-end gap-2.5">
            <div className="rounded-2xl rounded-tr-sm bg-brand-600 p-2.5 w-3/4 space-y-1.5">
              <div className="h-2 w-5/6 rounded-full bg-white/85" />
              <div className="h-2 w-1/2 rounded-full bg-white/55" />
            </div>
          </div>
        </div>

        {/* Flow arrow */}
        <div className="my-2.5 flex items-center justify-center">
          <svg
            viewBox="0 0 180 28"
            className="w-44 h-7"
            aria-hidden="true"
          >
            <path
              d="M12 14 H164"
              stroke="#417CBF"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <polygon points="164,9 174,14 164,19" fill="#2BB8D6" />
            <circle cx="90" cy="14" r="9" fill="#FFFFFF" stroke="#417CBF" strokeWidth="2" />
            <circle cx="90" cy="14" r="3.5" fill="#2BB8D6" />
          </svg>
        </div>

        {/* CRM Record Output */}
        <div className="rounded-xl bg-white border border-brand-200 p-3 space-y-2 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-24 rounded-full bg-brand-600/80" />
            <div className="h-4 w-14 rounded-full bg-brand-50 border border-brand-200" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="h-6 rounded-lg bg-bg-alt border border-border" />
            <div className="h-6 rounded-lg bg-bg-alt border border-border" />
            <div className="h-6 rounded-lg bg-bg-alt border border-border" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup-stage rounded-2xl border border-brand-200 bg-white p-5 sm:p-6 min-h-[290px] lg:min-h-[370px] h-full flex flex-col justify-between shadow-soft">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <span className="text-xs font-semibold text-brand-700">
          HA Cluster & Query Latency
        </span>
        <span className="h-2 w-14 rounded-full bg-brand-200" />
      </div>

      {/* Cluster nodes SVG */}
      <div className="mt-3 rounded-xl bg-white border border-border p-3">
        <svg
          viewBox="0 0 280 90"
          className="w-full h-20"
          role="img"
          aria-label="Minh họa kiến trúc cụm cơ sở dữ liệu phân tán"
        >
          <line
            x1="140"
            y1="22"
            x2="58"
            y2="68"
            stroke="#99C0EA"
            strokeWidth="2"
          />
          <line
            x1="140"
            y1="22"
            x2="140"
            y2="68"
            stroke="#417CBF"
            strokeWidth="2"
          />
          <line
            x1="140"
            y1="22"
            x2="222"
            y2="68"
            stroke="#99C0EA"
            strokeWidth="2"
          />

          <rect
            x="104"
            y="6"
            width="72"
            height="26"
            rx="8"
            fill="#2F62A1"
          />
          <circle cx="118" cy="19" r="3.5" fill="#2BB8D6" />
          <rect x="128" y="16" width="36" height="6" rx="3" fill="#FFFFFF" opacity="0.85" />

          {[32, 114, 196].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="58"
                width="52"
                height="24"
                rx="7"
                fill="#F5F9FE"
                stroke="#417CBF"
                strokeWidth="1.5"
              />
              <circle
                cx={x + 12}
                cy="70"
                r="3"
                fill={idx === 1 ? "#2BB8D6" : "#417CBF"}
              />
              <rect
                x={x + 20}
                y="67"
                width="22"
                height="6"
                rx="3"
                fill="#99C0EA"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Latency comparison bars */}
      <div className="mt-3 rounded-xl bg-white border border-border p-3 space-y-2.5">
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-medium text-muted">
            <span>Legacy Query</span>
            <span>Index & Cache</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-brand-100 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-brand-300" />
          </div>
        </div>
        <div className="h-2.5 w-full rounded-full bg-brand-100 overflow-hidden">
          <div className="h-full w-1/4 rounded-full bg-gradient-to-r from-brand-600 to-accent-cyan" />
        </div>
      </div>
    </div>
  );
}

export function TemplateThumbnail({
  variant,
}: {
  variant: TemplateItem["variant"];
}) {
  return (
    <div className="relative h-28 rounded-2xl border border-border bg-bg-alt p-3 overflow-hidden">
      <div className="flex items-center gap-1 mb-2">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-600" />
      </div>

      {variant === "intranet" && (
        <div className="grid grid-cols-4 gap-2 h-16">
          <div className="col-span-1 rounded-lg bg-brand-600/90 p-1.5 space-y-1">
            <div className="h-1.5 w-full rounded bg-white/70" />
            <div className="h-1.5 w-2/3 rounded bg-white/40" />
          </div>
          <div className="col-span-3 grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-white border border-border" />
            <div className="rounded-lg bg-white border border-border" />
            <div className="col-span-2 rounded-lg bg-white border border-border" />
          </div>
        </div>
      )}

      {variant === "ecommerce" && (
        <div className="space-y-2">
          <div className="h-6 rounded-lg bg-gradient-to-r from-brand-600 to-accent-cyan/80" />
          <div className="grid grid-cols-3 gap-1.5 h-9">
            <div className="rounded-md bg-white border border-border" />
            <div className="rounded-md bg-white border border-border" />
            <div className="rounded-md bg-white border border-border" />
          </div>
        </div>
      )}

      {variant === "dashboard" && (
        <div className="grid grid-cols-3 gap-2 h-16 items-end">
          <div className="col-span-2 rounded-lg bg-white border border-border p-2 h-full flex items-end gap-1.5">
            <div className="w-1/4 h-4 rounded-t bg-brand-200" />
            <div className="w-1/4 h-8 rounded-t bg-brand-400" />
            <div className="w-1/4 h-6 rounded-t bg-brand-300" />
            <div className="w-1/4 h-11 rounded-t bg-brand-600" />
          </div>
          <div className="col-span-1 rounded-lg bg-white border border-border h-full flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-4 border-brand-500 border-t-accent-cyan" />
          </div>
        </div>
      )}

      {variant === "wms" && (
        <div className="space-y-1.5">
          {[0, 1, 2].map((r) => (
            <div
              key={r}
              className="h-4 rounded-md bg-white border border-border px-2 flex items-center justify-between"
            >
              <span className="h-1.5 w-16 rounded-full bg-brand-300" />
              <span className="h-2 w-6 rounded-full bg-brand-600/80" />
            </div>
          ))}
        </div>
      )}

      {variant === "saas" && (
        <div className="flex flex-col items-center justify-center h-16 space-y-2">
          <div className="h-2.5 w-2/3 rounded-full bg-brand-600" />
          <div className="h-2 w-1/2 rounded-full bg-brand-200" />
          <div className="h-5 w-16 rounded-full bg-gradient-to-r from-brand-600 to-accent-cyan" />
        </div>
      )}

      {variant === "search" && (
        <div className="space-y-2">
          <div className="h-6 rounded-full bg-white border border-brand-300 px-2.5 flex items-center justify-between">
            <span className="h-1.5 w-20 rounded-full bg-brand-200" />
            <span className="w-3 h-3 rounded-full bg-brand-600" />
          </div>
          <div className="h-8 rounded-lg bg-white border border-border" />
        </div>
      )}

      {variant === "corporate" && (
        <div className="grid grid-cols-12 gap-2 h-16">
          <div className="col-span-7 rounded-lg bg-white border border-border p-2 space-y-1.5">
            <div className="h-2 w-3/4 rounded-full bg-brand-600" />
            <div className="h-1.5 w-full rounded-full bg-brand-100" />
            <div className="h-1.5 w-4/5 rounded-full bg-brand-100" />
          </div>
          <div className="col-span-5 rounded-lg bg-brand-100 border border-brand-200 flex items-center justify-center">
            <div className="w-6 h-6 bg-brand-500 hdq-slant" />
          </div>
        </div>
      )}

      {variant === "edtech" && (
        <div className="grid grid-cols-2 gap-2 h-16">
          <div className="rounded-lg bg-white border border-border p-2 space-y-1.5">
            <div className="h-4 rounded bg-brand-100" />
            <div className="h-1.5 w-3/4 rounded-full bg-brand-300" />
          </div>
          <div className="rounded-lg bg-white border border-border p-2 space-y-1.5">
            <div className="h-4 rounded bg-brand-100" />
            <div className="h-1.5 w-3/4 rounded-full bg-brand-300" />
          </div>
        </div>
      )}
    </div>
  );
}
