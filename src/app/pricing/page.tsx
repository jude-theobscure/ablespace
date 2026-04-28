"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

const PAGE_BG = "#F8EEE2";
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const CARD_STYLE: React.CSSProperties = {
  background: "#FFFDFA",
  border: "1px solid rgba(225,224,223,0.5)",
  boxShadow: "0px 8px 16px 0px rgba(173,173,166,0.04)",
};

const TESTIMONIALS = [
  {
    quote: "I used to spend Sunday nights catching up on session notes. Now I leave work on time every day. AbleSpace genuinely changed my life.",
    name: "Marissa T.",
    role: "Occupational Therapist, Chicago Public Schools",
  },
  {
    quote: "The AI goal writing feature alone is worth it. What used to take 45 minutes per student now takes 3. My IEP meetings have never been smoother.",
    name: "Derek W.",
    role: "Special Education Teacher, Austin ISD",
  },
  {
    quote: "As a school psychologist overseeing 12 providers, AbleSpace's compliance dashboard is the first thing I open every morning. I finally feel in control.",
    name: "Sandra K.",
    role: "School Psychologist, Miami-Dade County",
  },
];

const COMPARE_SECTIONS = [
  {
    title: "Data Tracking",
    rows: [
      { label: "Unlimited Students",     free: true,  custom: true  },
      { label: "Standard Goal Types",    free: true,  custom: true  },
      { label: "Data Export",            free: true,  custom: true  },
      { label: "HIPAA/FERPA Compliance", free: true,  custom: true  },
      { label: "Student Groups",         free: false, custom: true  },
      { label: "Custom Goal Types",      free: false, custom: true  },
      { label: "Goal Tags",              free: false, custom: true  },
    ],
  },
  {
    title: "Data Visualization",
    rows: [
      { label: "Auto Generated Graphs",      free: true,  custom: true },
      { label: "Automated Reports",          free: true,  custom: true },
      { label: "Archive Students",           free: false, custom: true },
      { label: "Archive Goals",              free: false, custom: true },
      { label: "Data Averages",              free: false, custom: true },
      { label: "Reorder/Renumber Goals",     free: false, custom: true },
      { label: "Student Filters in Reports", free: false, custom: true },
      { label: "Print Caseload",             free: false, custom: true },
      { label: "Print Notes",               free: false, custom: true },
    ],
  },
];

const SOCIAL_ICONS = [
  { label: "X",         path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { label: "LinkedIn",  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
];

function Check() {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0" style={{ background: "#F2E5D5" }}>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M2 5l2.5 2.5L8 2.5" stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Dash() {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0" style={{ background: "#F0EEEC" }}>
      <svg width="8" height="2" viewBox="0 0 8 2" fill="none">
        <path d="M0.5 1h7" stroke="#C4BEB8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function PricingPage() {
  useEffect(() => {
    document.body.style.backgroundColor = PAGE_BG;
    return () => { document.body.style.backgroundColor = ""; };
  }, []);

  return (
    <>
      <style>{`
        header { background-color: ${PAGE_BG} !important; border-color: #F2E5D5 !important; }
        header a[style*="gradient"] { background: #D9614C !important; color: #FFFBFA !important; }
        .pricing h1, .pricing h2, .pricing h3 { font-family: var(--font-heading) !important; color: #1C1A17 !important; }
        .pricing .dark-sect h2 { color: #FFFDFA !important; }
        .pricing .dark-sect h2 .accent { color: #D9614C !important; }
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

      <main className="flex-1 pricing" style={{ background: PAGE_BG, color: "#403B36" }}>

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="w-full">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px] pb-10 flex flex-col items-center text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 font-semibold mb-5"
              style={{ background: "#FFFDFA", color: "#595550", borderRadius: 999, border: "1px solid #F2E5D5", fontSize: 13 }}
            >
              <Image src="/concept-4/icons/star.svg" alt="" width={16} height={16} />
              Simple, transparent pricing
            </div>

            <h1
              className="max-w-3xl text-[32px] sm:text-[44px] lg:text-[56px] font-extrabold leading-[1.12] tracking-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              Start Free,{" "}
              <span style={{ color: "#D9614C" }}>Scale with Enterprise</span>
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
              Digitize your Special Education workflows with the only Caseload Management tool that offers IEP Goal Tracking, Reporting, Service Time Tracking, Medicaid Billing, and more.
            </p>

            <div className="mt-6 flex items-center gap-3 flex-wrap justify-center">
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[13px] rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all"
                style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
              >
                Educators — Sign up for free
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link
                href="/schools-districts"
                className="flex items-center gap-1.5 px-5 py-[13px] rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-[0.97]"
                style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
              >
                Admins — Learn more
              </Link>
            </div>
          </div>
        </section>

        {/* ── Plan Cards ────────────────────────────────────────────────────── */}
        <section className="w-full pb-12 md:pb-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">

              {/* Free Plan */}
              <div className="rounded-2xl p-8 flex flex-col" style={CARD_STYLE}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#8C8882" }}>Free Plan</p>
                <p className="text-sm mb-4" style={{ color: "#595550" }}>For Individuals</p>
                <div className="flex items-end gap-1 mb-5">
                  <span className="text-[52px] font-extrabold leading-none tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>$0</span>
                  <span className="text-sm pb-2" style={{ color: "#8C8882" }}>&nbsp;/ month</span>
                </div>
                <Link
                  href="#"
                  className="flex items-center justify-center gap-1.5 w-full px-4 py-3 rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all mb-8"
                  style={{ background: "#D9614C", color: "#FFFBFA" }}
                >
                  Sign up for free
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
                <ul className="flex flex-col gap-2.5">
                  {["AbleSpace AI", "Reports and Graphs", "Scheduling", "Unlimited Students", "Accommodations & Service Time", "Mobile App"].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[14px]" style={{ color: "#595550" }}>
                      <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#F2E5D5" }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 2.5" stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Custom Plan */}
              <div className="rounded-2xl p-8 flex flex-col relative overflow-hidden" style={{ background: "#1C1A17", border: "1px solid #2E2B27" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.12, backgroundImage: NOISE_SVG, backgroundRepeat: "repeat", backgroundSize: "128px 128px" }} />
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#6B6560" }}>Custom Plan</p>
                  <p className="text-sm mb-4" style={{ color: "#9E9590" }}>For Schools / Districts / Enterprises</p>
                  <div className="flex items-end gap-1 mb-5">
                    <span className="text-[32px] font-extrabold leading-none tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#FFFDFA" }}>Contact us</span>
                  </div>
                  <Link
                    href="#"
                    className="flex items-center justify-center gap-1.5 w-full px-4 py-3 rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-105 mb-8"
                    style={{ background: "#D9614C", color: "#FFFBFA" }}
                  >
                    Contact us
                  </Link>
                </div>
                <ul className="relative z-10 flex flex-col gap-2.5">
                  {["Admin Portal", "Staff and Admin Training", "Advanced Collaboration", "IEP System Integrations", "Single Sign On", "Dedicated Success Manager"].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[14px]" style={{ color: "#9E9590" }}>
                      <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#2E2B27" }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 2.5" stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Compare & Decide ──────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <h2
              className="text-[26px] sm:text-[36px] font-bold leading-[1.15] tracking-tight mb-10 md:mb-14"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              Compare &amp; Decide
            </h2>

            <div className="grid grid-cols-[1fr_90px_90px] sm:grid-cols-[1fr_130px_130px] gap-2 pb-3" style={{ borderBottom: "2px solid #E8E4DF" }}>
              <div />
              <div className="text-center text-sm font-bold" style={{ color: "#1C1A17" }}>Free</div>
              <div className="text-center text-sm font-bold" style={{ color: "#1C1A17" }}>Custom</div>
            </div>

            {COMPARE_SECTIONS.map((section) => (
              <div key={section.title} className="mb-6">
                <div className="grid grid-cols-[1fr_90px_90px] sm:grid-cols-[1fr_130px_130px] gap-2 py-3" style={{ borderBottom: "1px solid #E8E4DF" }}>
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#8C8882" }}>{section.title}</span>
                  <div className="text-center text-[11px] font-medium" style={{ color: "#8C8882" }}>Free</div>
                  <div className="text-center text-[11px] font-medium" style={{ color: "#8C8882" }}>Custom</div>
                </div>
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[1fr_90px_90px] sm:grid-cols-[1fr_130px_130px] gap-2 items-center py-3"
                    style={{ borderBottom: "1px solid #F2EDE8" }}
                  >
                    <span className="text-[14px] sm:text-[15px]" style={{ color: "#595550" }}>{row.label}</span>
                    <div className="flex justify-center">{row.free ? <Check /> : <Dash />}</div>
                    <div className="flex justify-center">{row.custom ? <Check /> : <Dash />}</div>
                  </div>
                ))}
              </div>
            ))}

            <div className="grid grid-cols-[1fr_90px_90px] sm:grid-cols-[1fr_130px_130px] gap-2 pt-6">
              <div />
              <Link
                href="#"
                className="flex items-center justify-center px-2 py-2.5 rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all"
                style={{ background: "#D9614C", color: "#FFFBFA" }}
              >
                Sign up
              </Link>
              <Link
                href="#"
                className="flex items-center justify-center px-2 py-2.5 rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-[0.97]"
                style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
              >
                Contact
              </Link>
            </div>
          </div>
        </section>

        {/* ── Testimonials ──────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2
              className="text-[26px] sm:text-[36px] font-bold leading-[1.15] tracking-tight text-center mb-10 md:mb-12"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              Loved by Sped Ed Professionals
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {TESTIMONIALS.map(({ quote, name, role }) => (
                <div key={name} className="flex flex-col justify-between p-7 rounded-2xl" style={CARD_STYLE}>
                  <div>
                    <div className="flex items-center gap-0.5 mb-5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="#D9614C">
                          <path d="M10 1l2.39 4.84L18 6.77l-4 3.9.94 5.48L10 13.77l-4.94 2.38L6 10.67l-4-3.9 5.61-.93L10 1z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-[15px] leading-relaxed" style={{ color: "#595550" }}>&ldquo;{quote}&rdquo;</p>
                  </div>
                  <div className="flex items-center gap-3 mt-6 pt-5" style={{ borderTop: "1px solid #F2EDE8" }}>
                    <div className="w-10 h-10 rounded-lg bg-[#ECEAE7] shrink-0" />
                    <div>
                      <p className="text-sm font-bold" style={{ color: "#2B2E33" }}>{name}</p>
                      <p className="text-xs" style={{ color: "#8C8882" }}>{role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats ─────────────────────────────────────────────────────────── */}
        <section className="w-full py-10 md:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { stat: "90%",   label: "report improvement in compliance" },
                { stat: "4 hrs", label: "saved per provider per week on average" },
                { stat: "80%",   label: "report improvement in team collaboration" },
              ].map(({ stat, label }) => (
                <div key={stat} className="flex flex-col items-center text-center py-10 px-6 rounded-2xl" style={CARD_STYLE}>
                  <span className="text-[42px] sm:text-[50px] font-extrabold leading-none" style={{ fontFamily: "var(--font-heading)", color: "#D9614C" }}>{stat}</span>
                  <span className="mt-3 text-sm font-medium max-w-[160px] leading-snug" style={{ color: "#595550" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Dark CTA ──────────────────────────────────────────────────────── */}
        <section
          className="w-full relative overflow-hidden dark-sect"
          style={{ background: "#1C1A17", borderRadius: "clamp(20px, 4vw, 44px) clamp(20px, 4vw, 44px) 0 0" }}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.15, backgroundImage: NOISE_SVG, backgroundRepeat: "repeat", backgroundSize: "128px 128px" }} />
          <div className="relative z-10 max-w-[860px] mx-auto px-4 sm:px-8 py-16 md:py-24 lg:py-32 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-8 md:mb-10">
              <span style={{ color: "#D9614C", fontSize: 15, letterSpacing: 2 }}>★★★★★</span>
              <span className="text-sm font-medium" style={{ color: "#9E9590" }}>Loved by 20,000+ special educators</span>
            </div>
            <h2 className="font-extrabold tracking-tight" style={{ fontSize: "clamp(44px, 6vw, 80px)", lineHeight: 1.02, color: "#FFFDFA" }}>
              Your students<br />deserve better than<br /><span className="accent">spreadsheets.</span>
            </h2>
            <p className="mt-5 md:mt-6 text-base md:text-lg leading-relaxed" style={{ color: "#9E9590", maxWidth: 500 }}>
              AbleSpace handles the documentation. You focus on the students.
            </p>
            <div className="mt-6 sm:mt-8 flex items-center gap-3 flex-wrap justify-center">
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[14px] rounded-[var(--radius-lg)] text-base font-semibold hover:brightness-105 transition-all"
                style={{ background: "#D9614C", color: "#FFFBFA" }}
              >
                Sign up for free
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[14px] rounded-[var(--radius-lg)] text-base font-semibold transition-all hover:brightness-[0.97]"
                style={{ background: "#2E2B27", border: "1px solid rgba(255,255,255,0.14)", color: "#FFFDFA" }}
              >
                Watch a demo
              </Link>
            </div>
            <p className="mt-4 text-sm" style={{ color: "#6B6560" }}>
              No credit card required · Cancel anytime · HIPAA &amp; FERPA compliant
            </p>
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
                  {SOCIAL_ICONS.map(({ label, path }) => (
                    <a key={label} href="#" aria-label={label} className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity hover:opacity-60" style={{ background: "#2E2B27", color: "#9E9590" }}>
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
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8" style={{ borderTop: "1px solid #2E2B27" }}>
              <p className="text-sm" style={{ color: "#6B6560" }}>© 2026 AbleSpace, Inc. All rights reserved.</p>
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
