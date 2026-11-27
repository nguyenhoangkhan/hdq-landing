"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CONTACT_CONTENT } from "@/content/contact";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { SITE_CONFIG } from "@/content/site";
import type { SolutionKey } from "@/content/services";
import {
  extractDigits,
  MAX_NOTE_LENGTH,
  MAX_PHONE_DIGITS,
  MIN_PHONE_DIGITS,
} from "@/lib/lead-schema";
import { useAppInteraction } from "@/components/providers/SmoothScrollProvider";

export function ContactSection() {
  const {
    selectedSolution,
    setSelectedSolution,
    timerStarted,
    startTimer,
    resetQuoteState,
    quoteStep,
    setQuoteStep,
    submittedElapsed,
    setSubmittedElapsed,
    setFormInView,
    formSecondsLeft: secondsLeft,
    setFormSecondsLeft: setSecondsLeft,
    triggerLiveActivity,
  } = useAppInteraction();

  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [stepError, setStepError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Observe #lien-he visibility for Header Dynamic Island live activity
  useEffect(() => {
    const el = document.getElementById("lien-he");
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setFormInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      setFormInView(false);
    };
  }, [setFormInView]);

  // 40-second countdown once user makes first selection (never blocks submit)
  useEffect(() => {
    if (!timerStarted || submittedElapsed !== null) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerStarted, submittedElapsed, setSecondsLeft]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  const handleSelectSolution = (key: SolutionKey) => {
    setSelectedSolution(key);
    setStepError(null);
    setSubmitError(null);
    if (!timerStarted) {
      startTimer();
    }
  };

  const handleNextFromStep1 = () => {
    if (!selectedSolution) {
      setStepError("Vui lòng chọn một giải pháp để tiếp tục.");
      return;
    }
    setStepError(null);
    setQuoteStep(2);
  };

  const handleNextFromStep2 = () => {
    const digits = extractDigits(phone);
    if (digits.length < MIN_PHONE_DIGITS) {
      setStepError(CONTACT_CONTENT.steps.phoneError);
      return;
    }
    if (digits.length > MAX_PHONE_DIGITS) {
      setStepError(`Số điện thoại tối đa ${MAX_PHONE_DIGITS} chữ số.`);
      return;
    }
    setStepError(null);
    setQuoteStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!selectedSolution) {
      setQuoteStep(1);
      setStepError("Vui lòng chọn một giải pháp.");
      return;
    }

    const digits = extractDigits(phone);
    if (digits.length < MIN_PHONE_DIGITS || digits.length > MAX_PHONE_DIGITS) {
      setQuoteStep(2);
      setStepError(CONTACT_CONTENT.steps.phoneError);
      return;
    }

    if (note.trim().length > MAX_NOTE_LENGTH) {
      setStepError(`Ghi chú tối đa ${MAX_NOTE_LENGTH} ký tự.`);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          solution: selectedSolution,
          phone,
          note: note.trim(),
          elapsedSeconds,
          website,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok) {
        triggerLiveActivity("error", "Chưa gửi được");
        setSubmitError(
          data?.error ??
            "Không thể gửi yêu cầu lúc này. Vui lòng gọi hotline hoặc nhắn Zalo để được hỗ trợ ngay."
        );
        return;
      }

      triggerLiveActivity("success", "Đã ghi nhận");
      setSubmittedElapsed(elapsedSeconds);
    } catch {
      triggerLiveActivity("error", "Chưa gửi được");
      setSubmitError(
        "Lỗi kết nối mạng. Dữ liệu của bạn vẫn được giữ nguyên — vui lòng thử lại hoặc gọi trực tiếp hotline / Zalo."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    resetQuoteState();
    setPhone("");
    setNote("");
    setWebsite("");
    setElapsedSeconds(0);
    setStepError(null);
    setSubmitError(null);
  };

  return (
    <section
      id="lien-he"
      className="relative bg-bg py-20 sm:py-24 lg:py-28 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Info + Hotline + Zalo */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-600">
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-brand-600 hdq-slant"
              />
              <span>{CONTACT_CONTENT.eyebrow}</span>
            </div>

            <MaskedHeading className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
              {CONTACT_CONTENT.heading}
            </MaskedHeading>

            <p className="text-base text-muted leading-relaxed">
              {CONTACT_CONTENT.description}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_CONFIG.hotlineHref}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-soft transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_CONTENT.callCtaLabel}</span>
              </a>

              <a
                href={SITE_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_CONTENT.zaloCtaLabel}</span>
              </a>
            </div>

            <div className="pt-4 flex flex-wrap gap-2.5">
              {CONTACT_CONTENT.trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-bg-alt border border-border text-xs font-semibold text-brand-800"
                >
                  <ShieldCheck
                    className="w-3.5 h-3.5 text-brand-600"
                    aria-hidden="true"
                  />
                  <span>{badge}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right column: 3-step quick quote form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-card">
              {/* Top step bar & 40s countdown */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
                <div
                  className="flex items-center gap-2"
                  aria-label="Tiến trình 3 bước"
                >
                  {([1, 2, 3] as const).map((s) => {
                    const active = submittedElapsed !== null || quoteStep >= s;
                    return (
                      <span
                        key={s}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-xl text-xs font-bold transition-colors ${
                          active
                            ? "bg-brand-600 text-white"
                            : "bg-bg-alt text-muted border border-border"
                        }`}
                      >
                        {s}
                      </span>
                    );
                  })}
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-700">
                  <Clock
                    className="w-3.5 h-3.5 text-brand-600"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums font-bold">
                    {formatTimer(secondsLeft)}
                  </span>
                  {!timerStarted && (
                    <span className="text-muted font-medium">
                      · {CONTACT_CONTENT.timerStartNote}
                    </span>
                  )}
                </div>
              </div>

              {submittedElapsed !== null ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-ink">
                    {CONTACT_CONTENT.success.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-muted max-w-md mx-auto leading-relaxed">
                    {CONTACT_CONTENT.success.description}
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-alt border border-border text-sm font-semibold text-brand-700">
                    <span>{CONTACT_CONTENT.success.elapsedPrefix}</span>
                    <span className="text-brand-600 font-bold tabular-nums">
                      {submittedElapsed}
                    </span>
                    <span>{CONTACT_CONTENT.success.elapsedSuffix}</span>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-brand-200 text-brand-700 hover:bg-brand-50 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {CONTACT_CONTENT.success.resetLabel}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6" noValidate>
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {quoteStep === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-5"
                      >
                        <div className="space-y-4">
                          <p className="text-base sm:text-lg font-bold text-ink">
                            {CONTACT_CONTENT.steps.step1Title}
                          </p>

                          {CONTACT_CONTENT.solutionGroups.map((group) => (
                            <fieldset key={group.id} className="space-y-2.5">
                              <legend className="text-xs font-bold uppercase tracking-wider text-brand-700">
                                {group.title}
                              </legend>

                              <div className="grid grid-cols-2 gap-2.5">
                                {group.options.map((opt) => {
                                  const checked = selectedSolution === opt.key;
                                  return (
                                    <label
                                      key={opt.key}
                                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 cursor-pointer transition-colors ${
                                        checked
                                          ? "border-brand-600 bg-brand-50/80 ring-2 ring-brand-600/20"
                                          : "border-border bg-bg-alt/50 hover:border-brand-300"
                                      }`}
                                    >
                                      <input
                                        type="radio"
                                        name="solution"
                                        value={opt.key}
                                        checked={checked}
                                        onChange={() =>
                                          handleSelectSolution(opt.key)
                                        }
                                        className="h-4 w-4 shrink-0 accent-brand-600"
                                      />
                                      <span className="text-xs sm:text-sm font-semibold text-ink leading-snug">
                                        {opt.label}
                                      </span>
                                    </label>
                                  );
                                })}
                              </div>
                            </fieldset>
                          ))}
                        </div>

                        {stepError && (
                          <p
                            role="alert"
                            className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"
                          >
                            {stepError}
                          </p>
                        )}

                        <div className="flex justify-end pt-2">
                          <button
                            type="button"
                            onClick={handleNextFromStep1}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <span>{CONTACT_CONTENT.steps.nextLabel}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {quoteStep === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-5"
                      >
                        <div>
                          <label
                            htmlFor="lead-phone"
                            className="block text-base sm:text-lg font-bold text-ink"
                          >
                            {CONTACT_CONTENT.steps.step2Title}
                          </label>
                          <input
                            id="lead-phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              if (stepError) setStepError(null);
                            }}
                            placeholder={CONTACT_CONTENT.steps.phonePlaceholder}
                            aria-describedby="lead-phone-hint"
                            className="mt-3 w-full rounded-2xl border border-border bg-bg-alt/50 px-4 py-3.5 text-base text-ink placeholder:text-muted/70 focus:border-brand-600 focus:bg-white transition-colors"
                          />
                          <p
                            id="lead-phone-hint"
                            className="mt-2 text-xs text-muted"
                          >
                            {CONTACT_CONTENT.steps.phoneError}
                          </p>
                        </div>

                        {stepError && (
                          <p
                            role="alert"
                            className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"
                          >
                            {stepError}
                          </p>
                        )}

                        <div className="flex items-center justify-between gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setStepError(null);
                              setQuoteStep(1);
                            }}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-ink hover:bg-bg-alt text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>{CONTACT_CONTENT.steps.backLabel}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleNextFromStep2}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <span>{CONTACT_CONTENT.steps.nextLabel}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {quoteStep === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-5"
                      >
                        <div>
                          <label
                            htmlFor="lead-note"
                            className="block text-base sm:text-lg font-bold text-ink"
                          >
                            {CONTACT_CONTENT.steps.step3Title}
                          </label>
                          <textarea
                            id="lead-note"
                            name="note"
                            rows={4}
                            maxLength={MAX_NOTE_LENGTH}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder={CONTACT_CONTENT.steps.notePlaceholder}
                            className="mt-3 w-full rounded-2xl border border-border bg-bg-alt/50 px-4 py-3.5 text-base text-ink placeholder:text-muted/70 focus:border-brand-600 focus:bg-white transition-colors resize-y"
                          />
                          <div className="mt-1.5 flex items-center justify-between text-xs text-muted">
                            <span>
                              Giải pháp đã chọn:{" "}
                              <strong className="text-brand-700">
                                {selectedSolution}
                              </strong>{" "}
                              · SĐT:{" "}
                              <strong className="text-brand-700">{phone}</strong>
                            </span>
                            <span className="tabular-nums">
                              {note.length}/{MAX_NOTE_LENGTH}
                            </span>
                          </div>
                        </div>

                        {submitError && (
                          <div
                            role="alert"
                            className="rounded-2xl border border-red-200 bg-red-50 p-4 space-y-3"
                          >
                            <div className="flex items-start gap-2.5 text-sm font-medium text-red-800">
                              <AlertCircle
                                className="w-4 h-4 mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{submitError}</span>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                              <a
                                href={SITE_CONFIG.hotlineHref}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700"
                              >
                                <Phone
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                <span>Gọi {SITE_CONFIG.hotline}</span>
                              </a>
                              <a
                                href={SITE_CONFIG.zaloUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-brand-200 text-brand-700 text-xs font-semibold hover:bg-brand-50"
                              >
                                <MessageCircle
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                <span>Chat Zalo</span>
                              </a>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSubmitError(null);
                              setQuoteStep(2);
                            }}
                            disabled={submitting}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-ink hover:bg-bg-alt text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>{CONTACT_CONTENT.steps.backLabel}</span>
                          </button>

                          <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <span>
                              {submitting
                                ? "Đang gửi..."
                                : CONTACT_CONTENT.steps.submitLabel}
                            </span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
