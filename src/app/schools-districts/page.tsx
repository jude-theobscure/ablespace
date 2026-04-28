"use client";

import React, { useState, useEffect } from "react";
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

// ─── Placeholder ──────────────────────────────────────────────────────────────

function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center gap-3 rounded-xl bg-[#EDE8E2] ${className}`}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ background: "#D9D2C9" }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#9E9590" strokeWidth="1.5" />
          <circle cx="8.5" cy="8.5" r="1.5" fill="#9E9590" />
          <path d="M21 15l-5-5-4 4-2-2-4 4" stroke="#9E9590" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span className="text-xs font-medium" style={{ color: "#A09890" }}>{label}</span>
    </div>
  );
}

// ─── CTAs ─────────────────────────────────────────────────────────────────────

function PageCTAs({ dark = false, size = "default" }: { dark?: boolean; size?: "default" | "small" }) {
  const py = size === "small" ? "py-[11px]" : "py-[14px]";
  const px = size === "small" ? "px-4" : "px-5";
  const text = size === "small" ? "text-sm" : "text-base";
  return (
    <div className="mt-6 sm:mt-8 flex items-center gap-3 flex-wrap">
      <Link
        href="#"
        className={`flex items-center gap-1.5 ${px} ${py} rounded-[var(--radius-lg)] ${text} font-semibold hover:brightness-105 transition-all`}
        style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
      >
        Get a Quote
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Link>
      <Link
        href="#"
        className={`flex items-center gap-1.5 ${px} ${py} rounded-[var(--radius-lg)] ${text} font-semibold transition-all hover:brightness-[0.97]`}
        style={{
          background: dark ? "#2E2B27" : "#FFFDFA",
          border: dark ? "1px solid rgba(255,255,255,0.12)" : "1px solid #E8E4DF",
          color: dark ? "#FFFDFA" : "#595550",
        }}
      >
        Schedule a Demo
      </Link>
    </div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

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
          className="text-[16px] sm:text-[17px] font-semibold leading-snug"
          style={{ fontFamily: "var(--font-heading)", color: "#2B2E33" }}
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
              style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)", transformOrigin: "center", transition: "transform 0.2s ease" }}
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
            <p className="pb-5 text-[15px] leading-relaxed" style={{ color: "#595550", maxWidth: 680 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Bullet ───────────────────────────────────────────────────────────────────

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-[3px] w-5 h-5 shrink-0 rounded-full flex items-center justify-center" style={{ background: "#F2E5D5", color: "#D9614C" }}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 5l2.5 2.5L8 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-[15px] leading-relaxed" style={{ color: "#595550" }}>{text}</span>
    </li>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SchoolsDistrictsPage() {
  useEffect(() => {
    document.body.style.backgroundColor = PAGE_BG;
    return () => { document.body.style.backgroundColor = ""; };
  }, []);

  return (
    <>
      <style>{`
        header { background-color: ${PAGE_BG} !important; border-color: #F2E5D5 !important; }
        header a[style*="gradient"] { background: #D9614C !important; color: #FFFBFA !important; }
        .sd h1, .sd h2, .sd h3 { font-family: var(--font-heading) !important; color: #1C1A17 !important; }
        .sd .dark-sect h2 { color: #FFFDFA !important; }
        .sd .dark-sect h2 .accent { color: #D9614C !important; }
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

      <main className="flex-1 sd" style={{ background: PAGE_BG, color: "#403B36" }}>

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="w-full">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px] pb-16 md:pb-20 flex flex-col items-center text-center">

            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 font-semibold mb-5"
              style={{ background: "#FFFDFA", color: "#595550", borderRadius: 999, border: "1px solid #F2E5D5", fontSize: 13 }}
            >
              <Image src="/concept-4/icons/star.svg" alt="" width={16} height={16} />
              Schools &amp; Districts
            </div>

            <h1
              className="max-w-3xl text-[32px] sm:text-[44px] lg:text-[56px] font-extrabold leading-[1.12] tracking-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              IEP Goal Tracking for Your{" "}
              <span style={{ color: "#D9614C" }}>Special Ed Department</span>
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
              Ease the burden of paperwork on providers and enhance compliance by leveraging the power of digital data collection.
            </p>

            <PageCTAs />

            {/* Compliance badges */}
            <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
              <Image src="/concept-4/icons/security/FERPA Compliant 1.png" alt="FERPA Compliant" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
              <Image src="/concept-4/icons/security/HIPAA 1.png" alt="HIPAA" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
              <Image src="/concept-4/icons/security/ISO 27001 Certified 1.png" alt="ISO 27001 Certified" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
            </div>

            {/* Hero screenshot */}
            <div className="mt-12 sm:mt-16 lg:mt-20 w-full relative">
              <div
                className="absolute bottom-0 left-0 right-0 h-[70%] pointer-events-none z-10"
                style={{ background: `linear-gradient(to bottom, transparent, ${PAGE_BG} 60%, ${PAGE_BG})` }}
              />
              <div className="absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-4 sm:gap-6">
                <p className="text-sm sm:text-base tracking-wide" style={{ color: "#403B36" }}>
                  Trusted by <span className="font-bold">20,000+</span> Special Education Professionals
                </p>
                <div className="hidden sm:flex items-center justify-center flex-wrap gap-4 lg:gap-6">
                  {[2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <Image key={n} src={`/concept-4/logos/district-logo-white ${n}.png`} alt={`District logo ${n}`} width={120} height={40} className="h-10 w-auto object-contain opacity-75" />
                  ))}
                </div>
              </div>
              <div className="relative w-full max-w-[1000px] mx-auto rounded-[var(--radius-xl)] border border-[#F2F1F1] bg-[#FFFDFA]/50 p-2 sm:p-3">
                <Placeholder label="Admin Dashboard Screenshot" className="aspect-[16/9]" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats ─────────────────────────────────────────────────────────── */}
        <section className="w-full py-10 md:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { value: "4,862", label: "Data Points Logged" },
                { value: "15,042 hrs", label: "Service Time Logged" },
                { value: "4,233", label: "Reports Generated" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center text-center py-8 px-6 rounded-2xl"
                  style={CARD_STYLE}
                >
                  <span
                    className="text-[38px] sm:text-[44px] font-extrabold leading-none tracking-tight"
                    style={{ fontFamily: "var(--font-heading)", color: "#D9614C" }}
                  >
                    {value}
                  </span>
                  <span className="mt-2 text-sm font-medium" style={{ color: "#595550" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features heading ──────────────────────────────────────────────── */}
        <section className="w-full pt-10 md:pt-16 pb-4">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
            <h2
              className="text-[28px] sm:text-[38px] lg:text-[46px] font-bold leading-[1.15] tracking-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              School &amp; District Features
            </h2>
            <p className="mt-3 text-base sm:text-lg max-w-xl mx-auto" style={{ color: "#595550" }}>
              Everything your team needs to manage compliance, support providers, and serve every student.
            </p>
          </div>
        </section>

        {/* ── Feature 1: Admin Dashboard ────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Admin Dashboard</span>
                <h2
                  className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                >
                  Stay ahead of compliance in real time
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  Monitor therapist engagement and student performance across your entire department from a single dashboard — no chasing updates or digging through spreadsheets.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  <Bullet text="Manage team permissions — control access for providers and staff so the right people have the right tools." />
                  <Bullet text="Export insights on student progress and provider activity for a clear, data-driven overview." />
                  <Bullet text="View compliance flags — missing data, outdated evaluations, and service minute mismatches — at a glance." />
                </ul>
                <PageCTAs size="small" />
              </div>
              <div className="rounded-2xl overflow-hidden" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)" }}>
                <div className="p-3 sm:p-4">
                  <Placeholder label="Admin Dashboard" className="aspect-[4/3]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Feature 2: IEP Integrations ───────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center" style={{ direction: "rtl" }}>
              <div className="flex flex-col" style={{ direction: "ltr" }}>
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Integrations</span>
                <h2
                  className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                >
                  Connects with your IEP &amp; SIS systems
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  Integrate with your Student Information Systems and IEP platforms to automatically pull in student demographic data and goals — keeping AbleSpace aligned with your district&apos;s source of truth.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  <Bullet text="Seamless IEP data sync — effortlessly pull student profiles, goals, and demographics from your existing system." />
                  <Bullet text="Consistent and compliant records — every provider works from accurate, up-to-date IEP data." />
                  <Bullet text="Supports goal fidelity and collaboration across your entire special education team." />
                </ul>
                <PageCTAs size="small" />
              </div>
              <div className="rounded-2xl overflow-hidden" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)", direction: "ltr" }}>
                <div className="p-3 sm:p-4">
                  <Placeholder label="IEP System Integration" className="aspect-[4/3]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Feature 3 + 4: SSO + Training (2-col cards) ───────────────────── */}
        <section className="w-full py-8 md:py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid sm:grid-cols-2 gap-4">

              {/* SSO */}
              <div className="rounded-2xl p-8 flex flex-col gap-4" style={CARD_STYLE}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#F2E5D5" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" stroke="#D9614C" strokeWidth="1.5" />
                    <path d="M12 8v4l2 2" stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[20px] font-bold leading-snug mb-2" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
                    Single Sign-On (SSO)
                  </h3>
                  <p className="text-[15px] leading-relaxed" style={{ color: "#595550" }}>
                    Integrate with most single sign-on providers — Google, PowerSchool, Clever, and more. Your team logs in once with the tools they already use.
                  </p>
                </div>
                {/* SSO Logo placeholders */}
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  {["Google", "PowerSchool", "Clever"].map((name) => (
                    <span
                      key={name}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                      style={{ background: "#F2E5D5", color: "#595550" }}
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Training & Support */}
              <div className="rounded-2xl p-8 flex flex-col gap-4" style={CARD_STYLE}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#F2E5D5" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 3L2 8l10 5 10-5-10-5z" stroke="#D9614C" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M2 16l10 5 10-5" stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 12l10 5 10-5" stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[20px] font-bold leading-snug mb-2" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
                    Training &amp; Support
                  </h3>
                  <p className="text-[15px] leading-relaxed" style={{ color: "#595550" }}>
                    Staff and admin training is provided with every purchase. Live chat and email support are available throughout the year — so your team is never on their own.
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  {["Onboarding", "Live Chat", "Email Support"].map((name) => (
                    <span
                      key={name}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                      style={{ background: "#F2E5D5", color: "#595550" }}
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── Feature 5: Multi-provider Collaboration ───────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Multi-Provider</span>
                <h2
                  className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                >
                  Collaborate seamlessly across every provider
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  Enable your entire special education team to work together — therapists, assistants, teachers, and admins — so every student&apos;s progress is supported from every angle.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  <Bullet text="Shared goal tracking — therapists and assistants work on the same IEP goals with full transparency and consistent updates." />
                  <Bullet text="Centralized communication — all notes, data, and updates in one secure place, eliminating silos across your team." />
                  <Bullet text="Role-based permissions ensure every collaborator sees exactly what they need — nothing more, nothing less." />
                </ul>
                <PageCTAs size="small" />
              </div>
              <div className="rounded-2xl overflow-hidden" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)" }}>
                <div className="p-3 sm:p-4">
                  <Placeholder label="Multi-Provider Collaboration" className="aspect-[4/3]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3-col Benefits ────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: "/concept-4/icons/task-done-02.svg",
                  title: "Teachers focus on teaching",
                  body: "One-click data collection and automation remove paperwork from providers' plates so they can focus on what matters — the students in front of them.",
                },
                {
                  icon: "/concept-4/icons/analytics-01.svg",
                  title: "Truly data-driven classrooms",
                  body: "Easier data collection and real-time sharing empower educators to make instructional decisions grounded in actual student performance data.",
                },
                {
                  icon: "/concept-4/icons/reports.svg",
                  title: "Admins stay ahead on compliance",
                  body: "Instant reports and live insights mean your leadership team always knows where the department stands — before an auditor does.",
                },
              ].map(({ icon, title, body }) => (
                <div
                  key={title}
                  className="flex flex-col items-start gap-4 p-7 rounded-2xl"
                  style={CARD_STYLE}
                >
                  <Image src={icon} alt="" width={40} height={40} />
                  <h3 className="text-[17px] font-bold leading-snug" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>{title}</h3>
                  <p className="text-[14px] leading-relaxed" style={{ color: "#595550" }}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Data Privacy ──────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl p-8 sm:p-12 lg:p-16" style={CARD_STYLE}>
              <div className="max-w-2xl mb-10">
                <span className="text-xs font-semibold uppercase tracking-widest mb-3 block" style={{ color: "#D9614C" }}>Security</span>
                <h2
                  className="text-[26px] sm:text-[34px] font-bold leading-[1.15] tracking-tight mb-4"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                >
                  Data Privacy You Can Count On
                </h2>
                <p className="text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  AbleSpace prioritizes the privacy and security of student data and complies with HIPAA, FERPA, and statewide regulations including NYS Ed Law 2-D. Our platform uses state-of-the-art encryption, strict access controls, and undergoes regular independent security audits.
                </p>
              </div>
              {/* Compliance badges */}
              <div className="flex flex-wrap gap-4 mb-10">
                <Image src="/concept-4/icons/security/HIPAA 1.png" alt="HIPAA Compliant" width={100} height={40} className="h-9 w-auto" />
                <Image src="/concept-4/icons/security/FERPA Compliant 1.png" alt="FERPA Compliant" width={100} height={40} className="h-9 w-auto" />
                <Image src="/concept-4/icons/security/ISO 27001 Certified 1.png" alt="ISO 27001 Certified" width={100} height={40} className="h-9 w-auto" />
              </div>
              {/* Buttons */}
              <div className="flex items-center gap-3 flex-wrap mb-10">
                <Link
                  href="/data-privacy"
                  className="inline-flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all"
                  style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                >
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-[0.97]"
                  style={{ background: "#F2E5D5", border: "1px solid #EAD9C9", color: "#595550" }}
                >
                  Get a Quote
                </Link>
              </div>
              {/* Security features */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: "Encrypted Data" },
                  { label: "Two-Factor Auth" },
                  { label: "Manage Devices" },
                  { label: "Secure Collaboration" },
                  { label: "1EdTech Certified" },
                  { label: "Access Controls" },
                ].map(({ label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center text-center gap-2 p-4 rounded-xl"
                    style={{ background: "#F5EFE8", border: "1px solid #EDE8E2" }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#F2E5D5" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6l-8-4z" stroke="#D9614C" strokeWidth="1.5" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold leading-tight" style={{ color: "#595550" }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Frequently Used Documents ─────────────────────────────────────── */}
        <section className="w-full py-10 md:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 md:mb-10">
              <h2
                className="text-[26px] sm:text-[34px] font-bold leading-[1.15] tracking-tight"
                style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
              >
                Frequently Used Documents
              </h2>
              <p className="mt-2 text-base" style={{ color: "#595550" }}>For purchase orders in schools and districts.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {[
                {
                  title: "W9 Form",
                  description: "Required by districts to set up AbleSpace as a vendor in your procurement system.",
                  icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                },
                {
                  title: "Sole Source Letter",
                  description: "Required by districts to justify AbleSpace as a sole source vendor for procurement.",
                  icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                },
              ].map(({ title, description, icon }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 p-6 rounded-2xl"
                  style={CARD_STYLE}
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center" style={{ background: "#F2E5D5" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d={icon} stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[16px] font-bold mb-1" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>{title}</h3>
                    <p className="text-sm leading-relaxed mb-3" style={{ color: "#595550" }}>{description}</p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70"
                      style={{ color: "#D9614C" }}
                    >
                      Download
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M12 3v13m0 0l-4-4m4 4l4-4M3 20h18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How is it different ───────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Why AbleSpace</span>
                <h2
                  className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                >
                  How is it different from other IEP systems?
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  Other IEP systems help you author IEPs and generate compliance reports — but day-to-day data collection still happens on pen and paper. This is where AbleSpace comes in.
                </p>
                <p className="mt-3 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  You enter data with a click, and AbleSpace takes care of the rest — organizing it, analyzing it, and surfacing the insights your team needs.
                </p>
                <div className="mt-6 p-5 rounded-xl" style={{ background: "#F2E5D5", border: "1px solid #EAD9C9" }}>
                  <p className="text-[15px] leading-relaxed font-medium" style={{ color: "#595550" }}>
                    <span style={{ color: "#D9614C" }}>Think of it this way:</span> your IEP platform handles compliance paperwork. AbleSpace handles everything that happens between IEP meetings — the daily data, session notes, and progress tracking that makes compliance possible.
                  </p>
                </div>
                <PageCTAs size="small" />
              </div>
              <div className="rounded-2xl overflow-hidden" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)" }}>
                <div className="p-3 sm:p-4">
                  <Placeholder label="AbleSpace vs. IEP Systems Comparison" className="aspect-[4/3]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Funding Sources ───────────────────────────────────────────────── */}
        <section className="w-full py-10 md:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10" style={CARD_STYLE}>
              <div className="w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center" style={{ background: "#F2E5D5" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" stroke="#D9614C" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-[20px] font-bold mb-2" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>Funding Sources</h3>
                <p className="text-[15px] leading-relaxed" style={{ color: "#595550" }}>
                  K–12 educational institutions at both the school and district level have access to a range of federal and statewide funding opportunities to cover AbleSpace purchases — including IDEA Part B, Title funds, and state-level grants.
                </p>
              </div>
              <Link
                href="/funding-opportunities"
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-105"
                style={{ background: "#D9614C", color: "#FFFBFA" }}
              >
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Social Proof Stats ────────────────────────────────────────────── */}
        <section className="w-full py-10 md:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { stat: "90%", label: "report improvement in compliance" },
                { stat: "4 hrs", label: "saved per provider per week on average" },
                { stat: "80%", label: "report improvement in team collaboration" },
              ].map(({ stat, label }) => (
                <div key={stat} className="flex flex-col items-center text-center py-10 px-6 rounded-2xl" style={CARD_STYLE}>
                  <span
                    className="text-[42px] sm:text-[50px] font-extrabold leading-none"
                    style={{ fontFamily: "var(--font-heading)", color: "#D9614C" }}
                  >
                    {stat}
                  </span>
                  <span className="mt-3 text-sm font-medium max-w-[160px] leading-snug" style={{ color: "#595550" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonials ──────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2
              className="text-[26px] sm:text-[34px] font-bold leading-[1.15] tracking-tight text-center mb-10 md:mb-12"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              Loved by Sped Ed Professionals
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  quote: "AbleSpace completely changed how our department manages documentation. Our providers spend half the time on paperwork and our compliance scores have never been higher.",
                  author: "Rebecca T.",
                  role: "Director of Special Education, Nashville Metro Schools",
                },
                {
                  quote: "The admin dashboard gives me a live view of every provider's caseload. I can spot service delivery gaps before they become compliance issues — that's been invaluable.",
                  author: "Michael S.",
                  role: "Special Education Coordinator, Orange County USD",
                },
                {
                  quote: "Getting our district to adopt new software is always hard. AbleSpace made it easy — the onboarding was seamless, the support team was responsive, and providers actually use it.",
                  author: "Yolanda M.",
                  role: "Assistant Superintendent, Tucson USD",
                },
              ].map(({ quote, author, role }) => (
                <div
                  key={author}
                  className="flex flex-col justify-between p-7 rounded-2xl"
                  style={CARD_STYLE}
                >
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
                      <p className="text-sm font-bold" style={{ color: "#2B2E33" }}>{author}</p>
                      <p className="text-xs" style={{ color: "#8C8882" }}>{role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQs ──────────────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <h2
              className="text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight mb-3 text-center"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-center text-base sm:text-lg mb-10 md:mb-14" style={{ color: "#595550" }}>
              Everything your district needs to know about AbleSpace.
            </p>
            <div>
              {[
                {
                  q: "Where can I learn how to use AbleSpace?",
                  a: "AbleSpace includes onboarding training for both staff and administrators with every purchase. We also provide a full Help Center, video tutorials, and live webinars throughout the year. Your team will never be left without guidance.",
                },
                {
                  q: "Can I share data with my paraprofessionals and assistants?",
                  a: "Yes. AbleSpace supports role-based collaboration — you can grant paraprofessionals and assistants access to the specific student profiles and goals they support, while keeping administrative and clinical data appropriately restricted.",
                },
                {
                  q: "Can you track data for multiple students simultaneously?",
                  a: "Absolutely. AbleSpace's group session mode lets providers collect data for up to 10 students at once. Data is automatically sorted per student and per goal the moment the session ends — no manual organization required.",
                },
                {
                  q: "Is AbleSpace HIPAA compliant? Will you sign a Business Associate Agreement (BAA)?",
                  a: "Yes. AbleSpace is fully HIPAA compliant, FERPA compliant, and ISO 27001 certified. We will sign a Business Associate Agreement (BAA) with your district as part of the purchase process. All data is encrypted at rest and in transit.",
                },
              ].map(({ q, a }) => (
                <FAQItem key={q} q={q} a={a} />
              ))}
              <div style={{ borderTop: "1px solid #E8E4DF" }} />
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────────── */}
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
            <h2
              className="font-extrabold tracking-tight"
              style={{ fontSize: "clamp(44px, 6vw, 80px)", lineHeight: 1.02, color: "#FFFDFA" }}
            >
              Ready to transform your<br />
              <span className="accent">special ed department?</span>
            </h2>
            <p className="mt-5 md:mt-6 text-base md:text-lg leading-relaxed" style={{ color: "#9E9590", maxWidth: 500 }}>
              Join thousands of schools and districts using AbleSpace to reduce paperwork, improve compliance, and support every student.
            </p>
            <PageCTAs dark />
            <p className="mt-4 text-sm" style={{ color: "#6B6560" }}>
              or <a href="#" className="underline hover:opacity-70 transition-opacity">Contact us for more information</a>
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
                  {[
                    { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                    { label: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
                    { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                  ].map(({ label, path }) => (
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
