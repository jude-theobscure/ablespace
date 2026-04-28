"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import HeroCTAs from "@/components/HeroCTAs";

const PAGE_BG = "#F8EEE2";
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FeatureCardItem {
  title: string;
  description: string;
  image: string;
}

export interface FeatureIconItem {
  icon: string;
  text: string;
}

export interface FeatureBenefit {
  eyebrow?: string;
  title: React.ReactNode;
  description: string;
  bullets?: string[];
  image: string;
  imageAlt?: string;
  /** Default: even index = image right, odd index = image left */
  reversed?: boolean;
}

export interface FeatureTestimonial {
  quote: string;
  author: string;
  role: string;
  stars?: number;
}

export interface FeatureFAQ {
  q: string;
  a: string;
}

export interface FeaturePageConfig {
  /** Shown in breadcrumb badge and FAQ intro */
  featureName: string;

  hero: {
    /** Main headline — accepts JSX so you can colour a word */
    headline: React.ReactNode;
    description: string;
    /** Path to hero screenshot shown below the copy */
    image: string;
    imageAlt?: string;
  };

  /** Optional large feature card (matches homepage FeatureHero style) */
  primaryFeature?: {
    title: string;
    description: string;
    image: string;
    testimonial?: { quote: string; author: string; role: string };
  };

  /** Optional 2-column screenshot card grid */
  featureCards?: FeatureCardItem[];

  /** Optional 3-column icon + caption row */
  iconRow?: FeatureIconItem[];

  /** Optional alternating text/image benefit sections */
  benefits?: FeatureBenefit[];

  /** Optional large centered testimonial block */
  testimonial?: FeatureTestimonial;

  /** Optional FAQ accordion */
  faqs?: FeatureFAQ[];

  /** CTA section — defaults to generic copy */
  cta?: {
    headline: React.ReactNode;
    subheading?: string;
  };
}

// ─── Internal components ──────────────────────────────────────────────────────

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid #E8E4DF" }}>
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span
          className="text-[16px] sm:text-[17px] font-semibold leading-snug text-[#2B2E33]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {q}
        </span>
        <span
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200"
          style={{ background: open ? "#D9614C" : "#F2E5D5", color: open ? "#FFFDFA" : "#D9614C" }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 2.5v7M2.5 6h7"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              style={{
                transform: open ? "rotate(45deg)" : "rotate(0deg)",
                transformOrigin: "center",
                transition: "transform 0.2s ease",
              }}
            />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-5 text-[15px] leading-relaxed" style={{ color: "#595550", maxWidth: 680 }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const CARD_STYLE: React.CSSProperties = {
  background: "#FFFDFA",
  border: "1px solid rgba(225,224,223,0.5)",
  boxShadow: "0px 8px 16px 0px rgba(173,173,166,0.04)",
};

// ─── Template ─────────────────────────────────────────────────────────────────

export default function FeaturePageTemplate({ config }: { config: FeaturePageConfig }) {
  const { hero, primaryFeature, featureCards, iconRow, benefits, testimonial, faqs, cta } = config;

  useEffect(() => {
    document.body.style.backgroundColor = PAGE_BG;
    return () => { document.body.style.backgroundColor = ""; };
  }, []);

  return (
    <>
      <style>{`
        header { background-color: ${PAGE_BG} !important; border-color: #F2E5D5 !important; }
        header a[style*="gradient"] { background: #D9614C !important; color: #FFFBFA !important; }
        header nav div a:not([style]):hover { background-color: #FFFDFA !important; color: #403B36 !important; }
        .fp h1, .fp h2, .fp h3 { font-family: var(--font-heading) !important; color: #1C1A17 !important; }
        .fp h1 span, .fp h2 span, .fp h3 span { color: inherit !important; }
        .fp .dark-sect h2 { color: #FFFDFA !important; }
        .fp .dark-sect h2 .fp-accent { color: #D9614C !important; }
        body::after {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 9999;
          opacity: 0.35;
          background-image: ${NOISE_SVG};
          background-repeat: repeat;
          background-size: 128px 128px;
        }
      `}</style>

      <main className="flex-1 fp" style={{ background: PAGE_BG, color: "#403B36" }}>

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="w-full relative">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px] pb-16 md:pb-20 flex flex-col items-center text-center relative z-10">

            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 font-semibold mb-5"
              style={{ background: "#FFFDFA", color: "#595550", borderRadius: 999, border: "1px solid #F2E5D5", fontSize: 13 }}
            >
              <Image src="/concept-4/icons/star.svg" alt="" width={16} height={16} />
              {config.featureName}
            </div>

            {/* Headline */}
            <h1
              className="max-w-3xl text-[32px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.15] tracking-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              {hero.headline}
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#403B36]">
              {hero.description}
            </p>

            {/* CTAs */}
            <div className="relative z-[10000]">
              <HeroCTAs primaryBg="#D9614C" primaryText="#FFFBFA" secondaryBg="#FFFDFA" secondaryText="#403B36" />
            </div>

            {/* Compliance badges */}
            <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
              <Image src="/concept-4/icons/security/FERPA Compliant 1.png" alt="FERPA Compliant" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
              <Image src="/concept-4/icons/security/HIPAA 1.png" alt="HIPAA" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
              <Image src="/concept-4/icons/security/ISO 27001 Certified 1.png" alt="ISO 27001 Certified" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
            </div>

            {/* Screenshot with bottom fade + logos */}
            <div className="mt-12 sm:mt-16 lg:mt-20 w-full relative">
              {/* Bottom fade */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[75%] pointer-events-none z-10"
                style={{ background: `linear-gradient(to bottom, transparent, ${PAGE_BG} 60%, ${PAGE_BG})` }}
              />
              {/* Trust bar */}
              <div className="absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-4 sm:gap-6">
                <p className="text-sm sm:text-base tracking-wide text-[#403B36]">
                  Trusted by <span className="font-bold">20,000+</span> Special Education Professionals
                </p>
                <div className="hidden sm:flex items-center justify-center flex-wrap gap-4 lg:gap-6">
                  {[2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <Image
                      key={n}
                      src={`/concept-4/logos/district-logo-white ${n}.png`}
                      alt={`District logo ${n}`}
                      width={120}
                      height={40}
                      className="h-10 w-auto object-contain opacity-75"
                    />
                  ))}
                </div>
              </div>
              {/* Screenshot card */}
              <div className="relative w-full max-w-[1000px] mx-auto rounded-[var(--radius-xl)] border border-[#F2F1F1] bg-[#FFFDFA]/50 p-2 sm:p-3">
                <Image
                  src={hero.image}
                  alt={hero.imageAlt ?? config.featureName}
                  width={1200}
                  height={800}
                  className="w-full h-auto rounded-[var(--radius-lg)]"
                  priority
                />
              </div>
            </div>

          </div>
        </section>

        {/* ── Primary Feature + Cards + Icon Row ────────────────────────────── */}
        {(primaryFeature || (featureCards && featureCards.length > 0) || (iconRow && iconRow.length > 0)) && (
          <section className="w-full py-12 md:py-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6">

              {primaryFeature && (
                <div className="rounded-2xl overflow-hidden" style={CARD_STYLE}>
                  <div className="flex flex-col md:flex-row md:items-stretch">
                    <div className="flex flex-col justify-between p-8 md:p-10 md:pr-0 md:flex-1">
                      <div>
                        <h3
                          className="text-[22px] md:text-[26px] font-[700] leading-[1.2] tracking-tight text-[#2B2E33] mb-3"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {primaryFeature.title}
                        </h3>
                        <p className="text-base leading-relaxed text-[#5D636F] max-w-md">{primaryFeature.description}</p>
                        <div className="-mt-2">
                          <HeroCTAs
                            textSize="text-sm"
                            paddingY="py-[12px]"
                            paddingX="px-[16px]"
                            iconSize={18}
                            radius="rounded-[10px]"
                            equalWidth
                            primaryBg="#D9614C"
                            primaryText="#FFFBFA"
                          />
                        </div>
                      </div>
                      {primaryFeature.testimonial && (
                        <div className="max-w-sm mt-10 md:mt-10">
                          <div className="h-px bg-[#E8E4DF] mb-6" />
                          <p className="text-[15px] leading-relaxed text-[#5D636F] mb-4">
                            &ldquo;{primaryFeature.testimonial.quote}&rdquo;
                          </p>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#ECEAE7] shrink-0" />
                            <div>
                              <p className="text-sm font-bold text-[#2B2E33]">{primaryFeature.testimonial.author}</p>
                              <p className="text-sm text-[#8C8882]">{primaryFeature.testimonial.role}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="relative md:flex-1 overflow-hidden flex items-end justify-center px-4 pt-6 md:pt-8 md:px-6">
                      <Image
                        src={primaryFeature.image}
                        alt={primaryFeature.title}
                        width={700}
                        height={520}
                        className="w-full h-auto rounded-t-xl"
                        style={{ objectFit: "contain", objectPosition: "bottom center" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {featureCards && featureCards.length > 0 && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featureCards.map(({ title, description, image }) => (
                    <div
                      key={title}
                      className="rounded-2xl pt-8 px-8 pb-0 overflow-hidden flex flex-col"
                      style={{ ...CARD_STYLE, minHeight: 380 }}
                    >
                      <h3
                        className="text-[18px] md:text-[20px] font-bold leading-[1.2] tracking-tight text-[#2B2E33] mb-3"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {title}
                      </h3>
                      <p className="text-base leading-relaxed text-[#5D636F] mb-6">{description}</p>
                      <div className="flex-1 relative min-h-[180px]">
                        <Image src={image} alt={title} fill style={{ objectFit: "cover", objectPosition: "left top" }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {iconRow && iconRow.length > 0 && (
                <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                  {iconRow.map(({ icon, text }) => (
                    <div key={text} className="flex flex-col items-center text-center gap-4">
                      <Image src={icon} alt="" width={44} height={44} />
                      <p className="text-base leading-relaxed" style={{ color: "#595550", maxWidth: 260 }}>{text}</p>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </section>
        )}

        {/* ── Benefits ──────────────────────────────────────────────────────── */}
        {benefits && benefits.length > 0 && (
          <section className="w-full py-12 md:py-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-20 md:gap-28">
              {benefits.map((benefit, i) => {
                const flip = benefit.reversed ?? i % 2 !== 0;
                return (
                  <div
                    key={i}
                    className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
                    style={flip ? { direction: "rtl" } : undefined}
                  >
                    <div className="flex flex-col" style={{ direction: "ltr" }}>
                      {benefit.eyebrow && (
                        <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>
                          {benefit.eyebrow}
                        </span>
                      )}
                      <h3
                        className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight"
                        style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                      >
                        {benefit.title}
                      </h3>
                      <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                        {benefit.description}
                      </p>
                      {benefit.bullets && benefit.bullets.length > 0 && (
                        <ul className="mt-6 flex flex-col gap-3">
                          {benefit.bullets.map((b, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <span
                                className="mt-[3px] w-5 h-5 shrink-0 rounded-full flex items-center justify-center"
                                style={{ background: "#F2E5D5", color: "#D9614C" }}
                              >
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                  <path d="M2 5l2.5 2.5L8 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </span>
                              <span className="text-[15px] leading-relaxed" style={{ color: "#595550" }}>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div
                      className="rounded-2xl overflow-hidden"
                      style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)", direction: "ltr" }}
                    >
                      <div className="relative h-[320px] sm:h-[380px] lg:h-[420px] overflow-hidden m-3 sm:m-4 rounded-xl">
                        <Image
                          src={benefit.image}
                          alt={benefit.imageAlt ?? String(benefit.title)}
                          fill
                          className="rounded-xl"
                          style={{ objectFit: "cover", objectPosition: "top left" }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Testimonial ───────────────────────────────────────────────────── */}
        {testimonial && (
          <section className="w-full py-12 md:py-20">
            <div className="max-w-[860px] mx-auto px-4 sm:px-6">
              <div className="rounded-2xl p-8 md:p-12 lg:p-16 text-center" style={CARD_STYLE}>
                {(testimonial.stars ?? 5) > 0 && (
                  <div className="flex items-center justify-center gap-1 mb-6">
                    {Array.from({ length: testimonial.stars ?? 5 }).map((_, i) => (
                      <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="#D9614C">
                        <path d="M10 1l2.39 4.84L18 6.77l-4 3.9.94 5.48L10 13.77l-4.94 2.38L6 10.67l-4-3.9 5.61-.93L10 1z" />
                      </svg>
                    ))}
                  </div>
                )}
                <blockquote
                  className="font-medium leading-[1.4] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17", fontSize: "clamp(18px, 2.5vw, 28px)" }}
                >
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-8 flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#ECEAE7] shrink-0" />
                  <div className="text-left">
                    <p className="text-sm font-bold text-[#2B2E33]">{testimonial.author}</p>
                    <p className="text-sm" style={{ color: "#8C8882" }}>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── FAQs ──────────────────────────────────────────────────────────── */}
        {faqs && faqs.length > 0 && (
          <section className="w-full py-12 md:py-20">
            <div className="max-w-[860px] mx-auto px-4 sm:px-6">
              <h2
                className="text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight mb-3 text-center"
                style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
              >
                Frequently Asked Questions
              </h2>
              <p className="text-center text-base sm:text-lg mb-10 md:mb-14" style={{ color: "#595550" }}>
                Everything you need to know about {config.featureName.toLowerCase()} in AbleSpace.
              </p>
              <div>
                {faqs.map(({ q, a }) => (
                  <FAQItem key={q} q={q} a={a} />
                ))}
                <div style={{ borderTop: "1px solid #E8E4DF" }} />
              </div>
            </div>
          </section>
        )}

        {/* ── CTA ───────────────────────────────────────────────────────────── */}
        <section
          className="w-full relative overflow-hidden dark-sect"
          style={{ background: "#1C1A17", borderRadius: "clamp(20px, 4vw, 44px) clamp(20px, 4vw, 44px) 0 0" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0.15, backgroundImage: NOISE_SVG, backgroundRepeat: "repeat", backgroundSize: "128px 128px" }}
          />
          <div className="relative z-10 max-w-[860px] mx-auto px-4 sm:px-8 py-16 md:py-24 lg:py-32 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-8 md:mb-10">
              <span style={{ color: "#D9614C", fontSize: 15, letterSpacing: 2 }}>★★★★★</span>
              <span className="text-sm font-medium" style={{ color: "#9E9590" }}>Loved by 20,000+ special educators</span>
            </div>
            <h2
              className="font-extrabold tracking-tight leading-[1.15] text-[32px] sm:text-[42px] lg:text-[52px]"
              style={{ color: "#FFFDFA" }}
            >
              {cta?.headline ?? (
                <>
                  Your students<br className="hidden sm:block" />deserve better than<br className="hidden sm:block" />
                  <span className="fp-accent">spreadsheets.</span>
                </>
              )}
            </h2>
            <p className="mt-5 md:mt-6 text-base md:text-lg leading-relaxed" style={{ color: "#9E9590", maxWidth: "min(500px, 100%)" }}>
              {cta?.subheading ?? "AbleSpace handles the documentation. You focus on the students."}
            </p>
            <HeroCTAs
              primaryBg="#D9614C"
              primaryText="#FFFDFA"
              secondaryBg="#2E2B27"
              secondaryBorder="rgba(255,255,255,0.14)"
              secondaryText="#FFFDFA"
            />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm" style={{ color: "#6B6560" }}>
              <span>No credit card required</span>
              <span aria-hidden="true">·</span>
              <span>Cancel anytime</span>
              <span aria-hidden="true">·</span>
              <span>HIPAA &amp; FERPA compliant</span>
            </div>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────────────────── */}
        <footer className="w-full pt-16 md:pt-20 pb-10" style={{ background: "#1C1A17" }}>
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10 mb-12 md:mb-16">
              <div className="col-span-2 sm:col-span-4 lg:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <Image src="/assets/navbar/ablespace-icon-logo.svg" alt="AbleSpace" width={28} height={28} />
                  <span className="font-bold text-[17px]" style={{ color: "#FFFDFA", fontFamily: "var(--font-heading)" }}>AbleSpace</span>
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#9E9590", maxWidth: 280 }}>
                  Special education documentation built for therapists, teachers, and the students they serve.
                </p>
                <div className="flex gap-2">
                  {[
                    { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                    { label: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
                    { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                  ].map(({ label, path }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity hover:opacity-60"
                      style={{ background: "#2E2B27", color: "#9E9590" }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d={path} /></svg>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#6B6560" }}>Product</h4>
                <ul className="flex flex-col gap-2.5">
                  {["Features", "Pricing", "Security", "Mobile App", "Integrations"].map((l) => (
                    <li key={l}><a href="#" className="text-sm transition-opacity hover:opacity-60" style={{ color: "#9E9590" }}>{l}</a></li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#6B6560" }}>Resources</h4>
                <ul className="flex flex-col gap-2.5">
                  {["Help Center", "Blog", "Webinars", "Case Studies", "Status"].map((l) => (
                    <li key={l}><a href="#" className="text-sm transition-opacity hover:opacity-60" style={{ color: "#9E9590" }}>{l}</a></li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#6B6560" }}>Company</h4>
                <ul className="flex flex-col gap-2.5">
                  {["About Us", "Careers", "Press", "Privacy Policy", "Terms of Service"].map((l) => (
                    <li key={l}><a href="#" className="text-sm transition-opacity hover:opacity-60" style={{ color: "#9E9590" }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8"
              style={{ borderTop: "1px solid #2E2B27" }}
            >
              <p className="text-sm" style={{ color: "#6B6560" }}>© 2025 AbleSpace, Inc. All rights reserved.</p>
              <div className="flex items-center gap-4 flex-wrap">
                <Image src="/concept-4/icons/security/HIPAA 1.png" alt="HIPAA Compliant" width={72} height={24} className="h-5 w-auto opacity-50" />
                <Image src="/concept-4/icons/security/FERPA Compliant 1.png" alt="FERPA Compliant" width={72} height={24} className="h-5 w-auto opacity-50" />
                <Image src="/concept-4/icons/security/ISO 27001 Certified 1.png" alt="ISO 27001 Certified" width={72} height={24} className="h-5 w-auto opacity-50" />
              </div>
            </div>
          </div>
        </footer>

      </main>
    </>
  );
}
