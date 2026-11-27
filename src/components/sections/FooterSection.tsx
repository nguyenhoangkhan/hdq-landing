import React from "react";
import Image from "next/image";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

export function FooterSection() {
  return (
    <>
      {/* Closing CTA */}
      <section
        id="closing-cta"
        className="relative bg-bg-alt py-16 sm:py-20 border-b border-border overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 w-96 h-96 rounded-full bg-brand-200/35 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-border p-8 sm:p-12 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-8">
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
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base shrink-0 shadow-soft transition-colors"
            >
              <span>{SITE_CONFIG.closingCta.buttonLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="site-footer" className="bg-white pt-14 pb-24 lg:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border">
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
              <h3 className="text-sm font-bold uppercase tracking-wider text-ink">
                Liên hệ trực tiếp
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.hotlineHref}
                    className="inline-flex items-center gap-2.5 text-ink hover:text-brand-600 font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-600" aria-hidden="true" />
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

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-muted">
            <p>{SITE_CONFIG.footer.copyright}</p>
            <p>{SITE_CONFIG.footer.legalNote}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
