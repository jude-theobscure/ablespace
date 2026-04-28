"use client";

import HeroCTAs from "@/components/HeroCTAs";
import HeroTabs from "@/components/HeroTabs";
import HowItWorksSection from "@/components/HowItWorksSection";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { LayoutGroup, motion, AnimatePresence } from "motion/react";
import { TextRotate } from "@/components/ui/text-rotate";

const PROFESSIONS = [
  "Sped-Ed Professionals",
  "Occupational Therapists",
  "Speech Therapists",
  "Behavior Analysts",
  "Special Ed Teachers",
];

const TAB_IMAGES = [
  "/concept-4/screenshots/data-collection.png",
  "/concept-4/screenshots/service-time-accomodations.png",
  "/concept-4/screenshots/compliance.png",
  "/concept-4/screenshots/ablespace-ai.png",
];

const PAGE_BG = "#F8EEE2";

const TESTIMONIALS = [
  {
    quote: "I used to spend Sunday nights catching up on session notes. Now I leave work on time every day. AbleSpace genuinely changed my life.",
    name: "Marissa T.",
    role: "Occupational Therapist, Chicago Public Schools",
    stars: 5,
  },
  {
    quote: "The AI goal writing feature alone is worth it. What used to take 45 minutes per student now takes 3. My IEP meetings have never been smoother.",
    name: "Derek W.",
    role: "Special Education Teacher, Austin ISD",
    stars: 5,
  },
  {
    quote: "As a school psychologist overseeing 12 providers, AbleSpace's compliance dashboard is the first thing I open every morning. I finally feel in control.",
    name: "Sandra K.",
    role: "School Psychologist, Miami-Dade County",
    stars: 5,
  },
];

const FEATURE_CARD_ITEMS = [
  { title: "Rubrics and 8+ Goal Data Types", desc: "Generate session reports and progress summaries, with detailed IEP tracking built in.", img: "/concept-4/features/data-types.png" },
  { title: "Reports and Graphs", desc: "Generate session reports and progress summaries, with detailed IEP tracking built in.", img: "/concept-4/features/reports-graphs.png" },
];

const ICON_ROW = [
  { icon: "/concept-4/icons/task-done-02.svg", text: "Generate clear documentation to verify correct and compliant service delivery." },
  { icon: "/concept-4/icons/date-time.svg",    text: "Maintain accurate records for attendance, goals, and all delivered services." },
  { icon: "/concept-4/icons/analytics-01.svg", text: "Ensure students receive required IEP minutes while quickly identifying service gaps." },
];

const FAQS = [
  {
    q: "Is AbleSpace HIPAA and FERPA compliant?",
    a: "Yes. AbleSpace is built to meet HIPAA, FERPA, and IDEA requirements from the ground up. All student data is encrypted at rest and in transit, access is role-based, and we maintain a full audit trail of every action in the system.",
  },
  {
    q: "How long does it take to get set up?",
    a: "Most providers are fully set up within an hour. You can import your existing caseload, configure goal templates, and invite your team — no IT department or training sessions required. Our onboarding flow walks you through every step.",
  },
  {
    q: "Can I use AbleSpace on my phone or tablet during sessions?",
    a: "Absolutely. AbleSpace is designed for mobile-first session use. The data collection interface is optimized for one-handed use on phones and tablets, and works offline — data syncs automatically when you reconnect.",
  },
  {
    q: "Does AbleSpace work for both private practice and school districts?",
    a: "Yes. AbleSpace scales from solo practitioners to district-wide teams with hundreds of providers. District accounts include admin dashboards, cross-provider reporting, compliance monitoring, and role-based access controls.",
  },
  {
    q: "What goal data types does AbleSpace support?",
    a: "AbleSpace supports 8+ goal data types including trial-by-trial, rubrics, frequency, duration, rate, interval recording, task analysis, and anecdotal notes. Each type has purpose-built collection screens so data entry feels natural during live sessions.",
  },
  {
    q: "Can I try AbleSpace before committing?",
    a: "Yes — we offer a free 14-day trial with full access to all features, no credit card required. You can also book a personalized demo with our team if you'd like a guided walkthrough before you start.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="border-b last:border-b-0"
      style={{ borderColor: "#EAD5C0" }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-6 py-5 text-left"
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
            <p
              ref={bodyRef}
              className="pb-5 text-[15px] leading-relaxed"
              style={{ color: "#595550", maxWidth: 680 }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeatureHero({ title, desc, img }: { title: string; desc: string; img: string }) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "#FFFDFA",
        border: "1px solid rgba(225,224,223,0.5)",
        boxShadow: "0px 8px 16px 0px rgba(173,173,166,0.04)",
      }}
    >
      <div className="flex flex-col md:flex-row md:items-stretch">
        {/* Text side */}
        <div className="flex flex-col justify-between p-8 md:p-10 md:pr-0 md:flex-1">
          <div>
            <h3
              className="text-[22px] md:text-[26px] font-[700] leading-[1.2] tracking-tight text-[#2B2E33] mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {title}
            </h3>
            <p className="text-base leading-relaxed text-[#5D636F] max-w-md">{desc}</p>
            <div className="-mt-2">
              <HeroCTAs textSize="text-sm" paddingY="py-[12px]" paddingX="px-[16px]" iconSize={18} radius="rounded-[10px]" equalWidth primaryBg="#D9614C" primaryText="#FFFBFA" />
            </div>
          </div>
          {/* Inline testimonial */}
          <div className="max-w-sm mt-8 md:mt-0">
            <div className="h-px bg-[#E8E4DF] mb-5" />
            <p className="text-[15px] leading-relaxed text-[#5D636F] mb-4">
              "It's so intuitive. I save hours every week, and nothing slips through the cracks anymore. This tool was clearly built with teachers in mind."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#ECEAE7] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#2B2E33]">Jane Doe</p>
                <p className="text-sm text-[#8C8882]">Special Education Teacher</p>
              </div>
            </div>
          </div>
        </div>
        {/* Screenshot side */}
        <div className="relative h-56 sm:h-72 md:h-auto md:flex-1 overflow-hidden">
          <Image src={img} alt={title} fill style={{ objectFit: "cover", objectPosition: "left top" }} />
        </div>
      </div>
    </div>
  );
}

export default function Concept4() {
  const [activeTab, setActiveTab] = useState(0);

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
      .concept-4 h1, .concept-4 h2, .concept-4 h3 { font-family: var(--font-heading) !important; color: #1C1A17 !important; }
      .concept-4 h1 span, .concept-4 h2 span, .concept-4 h3 span { color: inherit !important; }
      .concept-4 .dark-section h2, .concept-4 .dark-section h2 span { color: #FFFDFA !important; }
      .concept-4 .dark-section h2 .cta-accent { color: #D9614C !important; }
      .concept-4 p, .concept-4 span:not([class*="text-"]) { color: #403B36; }
      @keyframes marquee {
        0%   { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .marquee-track { animation: marquee 28s linear infinite; }
      body::after {
        content: '';
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.35;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        background-repeat: repeat;
        background-size: 128px 128px;
      }
    `}</style>
    <main className="flex-1 concept-4">
      <section className="w-full relative">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px] pb-16 md:pb-20 flex flex-col items-center text-center relative z-10">

          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 font-semibold mb-5"
            style={{ background: "#FFFDFA", color: "#595550", borderRadius: 999, border: "1px solid #F2E5D5", fontSize: 13 }}
          >
            <Image src="/concept-4/icons/star.svg" alt="" width={16} height={16} />
            Loved by 20,000+ Providers
          </div>

          <h1
            className="max-w-3xl text-[32px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.15] tracking-tight"
            style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
          >
            <LayoutGroup>
              <motion.span className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3" layout>
                <motion.span layout>IEP Tracking Platform for</motion.span>
                <TextRotate
                  texts={PROFESSIONS}
                  mainClassName="text-[#2B3033] px-4 py-2 ml-2 bg-[#E5D5C5] overflow-hidden rounded-[14px] justify-center font-black"
                  staggerFrom="first"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-120%", opacity: 0 }}
                  staggerDuration={0.018}
                  splitLevelClassName="overflow-hidden"
                  transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  rotationInterval={2800}
                />
              </motion.span>
            </LayoutGroup>
          </h1>

          <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#403B36]">
            Simplify IEP data collection, accurately track student progress over time, and generate detailed reports—all within Ablespace.
          </p>

          <div className="relative z-[10000]">
            <HeroCTAs primaryBg="#D9614C" primaryText="#FFFBFA" secondaryBg="#FFFDFA" secondaryText="#403B36" />
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            <Image src="/concept-4/icons/security/FERPA Compliant 1.png" alt="FERPA Compliant" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
            <Image src="/concept-4/icons/security/HIPAA 1.png" alt="HIPAA" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
            <Image src="/concept-4/icons/security/ISO 27001 Certified 1.png" alt="ISO 27001 Certified" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
          </div>

          <div className="w-full flex justify-center mt-12 sm:mt-16 lg:mt-24">
            <HeroTabs onTabChange={setActiveTab} />
          </div>

          <div className="mt-8 w-full relative">
            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-[75%] pointer-events-none z-10" style={{ background: `linear-gradient(to bottom, transparent, ${PAGE_BG} 60%, ${PAGE_BG})` }} />
            {/* Trust bar */}
            <div className="absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-4 sm:gap-6">
              <p className="text-sm sm:text-base tracking-wide text-[#403B36]">
                Trusted by <span className="font-bold">20,000+</span> Special Education Professionals
              </p>
              <div className="hidden sm:flex items-center justify-center flex-wrap gap-4 lg:gap-6">
                {[2,3,4,5,6,7,8,9].map(n => (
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
            <div className="relative w-full max-w-[1000px] mx-auto rounded-[var(--radius-xl)] border border-[#F2F1F1] bg-[#FFFDFA]/50 p-2 sm:p-3">
              {TAB_IMAGES.map((src, index) => (
                <div
                  key={src}
                  className={`transition-opacity duration-300 ${
                    activeTab === index ? "opacity-100 relative" : "opacity-0 absolute top-0 left-0 w-full pointer-events-none"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Tab ${index + 1} Interface`}
                    width={1200}
                    height={800}
                    className="w-full h-auto rounded-[var(--radius-lg)]"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Smarter IEP Tracking ─────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center text-center mb-8 md:mb-10">
              <h2
                className="text-[28px] sm:text-[40px] lg:text-[56px] font-bold leading-[1.15] tracking-tight text-[#2B2E33]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <span className="font-bold">Smarter</span> IEP Tracking
              </h2>
              <p className="mt-4 mb-6 md:mb-10 font-normal" style={{ color: "#595550", fontSize: 18, maxWidth: 680 }}>
                From capturing session data to generating meaningful insights, seamlessly track student progress and identify trends that help improve outcomes.
              </p>
            </div>

            <FeatureHero
              title="Effortless Data Tracking"
              desc="AbleSpace uses AI to streamline IEP goal tracking — Collect Data with a single click, Organize it automatically, and ensure nothing slips through the cracks."
              img="/concept-4/screenshots/data-collection.png"
            />

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURE_CARD_ITEMS.map(({ title, desc, img }) => (
                <div
                  key={title}
                  className="rounded-2xl pt-8 px-8 pb-0 overflow-hidden flex flex-col"
                  style={{
                    background: "#FFFDFA",
                    border: "1px solid rgba(225,224,223,0.5)",
                    boxShadow: "0px 8px 16px 0px rgba(173,173,166,0.04)",
                    minHeight: 380,
                  }}
                >
                  <h3
                    className="text-[18px] md:text-[20px] font-bold leading-[1.2] tracking-tight text-[#2B2E33] mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#5D636F] mb-6">{desc}</p>
                  <div className="flex-1 relative min-h-[180px]">
                    <Image src={img} alt={title} fill style={{ objectFit: "cover", objectPosition: "left top" }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
              {ICON_ROW.map(({ icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-4">
                  <Image src={icon} alt="" width={44} height={44} />
                  <p className="text-base leading-relaxed" style={{ color: "#595550", maxWidth: 260 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="my-12 md:my-24">
          <HowItWorksSection />
        </div>

        {/* ── Powered by AI ─────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center text-center mb-8 md:mb-10">
              <h2
                className="text-[28px] sm:text-[40px] lg:text-[56px] font-bold leading-[1.15] tracking-tight text-[#2B2E33]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Powered by AI
              </h2>
              <p className="mt-4 mb-6 md:mb-10 font-normal" style={{ color: "#595550", fontSize: 18, maxWidth: 680 }}>
                From capturing session data to generating meaningful insights, seamlessly track student progress and identify trends that help improve outcomes.
              </p>
            </div>

            <FeatureHero
              title="Effortless Data Tracking"
              desc="AbleSpace uses AI to streamline IEP goal tracking — Collect Data with a single click, Organize it automatically, and ensure nothing slips through the cracks."
              img="/concept-4/screenshots/data-collection.png"
            />

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURE_CARD_ITEMS.map(({ title, desc, img }) => (
                <div
                  key={title}
                  className="rounded-2xl pt-8 px-8 pb-0 overflow-hidden flex flex-col"
                  style={{
                    background: "#FFFDFA",
                    border: "1px solid rgba(225,224,223,0.5)",
                    boxShadow: "0px 8px 16px 0px rgba(173,173,166,0.04)",
                    minHeight: 380,
                  }}
                >
                  <h3
                    className="text-[18px] md:text-[20px] font-bold leading-[1.2] tracking-tight text-[#2B2E33] mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#5D636F] mb-6">{desc}</p>
                  <div className="flex-1 relative min-h-[180px]">
                    <Image src={img} alt={title} fill style={{ objectFit: "cover", objectPosition: "left top" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Mobile App ────────────────────────────────────────── */}
        <section className="w-full py-8 md:py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div
              className="relative rounded-[clamp(20px,3vw,36px)] overflow-hidden flex flex-col lg:flex-row lg:items-stretch gap-0"
              style={{ background: "linear-gradient(135deg, #F5E8D8 0%, #EDD0B4 60%, #E8C9A8 100%)" }}
            >
              {/* Left: content */}
              <div className="flex flex-col justify-center flex-1 px-8 sm:px-12 py-12 md:py-14 lg:pr-0">
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mb-5 text-xs font-semibold self-start tracking-wide uppercase"
                  style={{ background: "#D9614C", color: "#FFFDFA" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.39-1.32 2.76-2.53 3.99M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25"/></svg>
                  iOS & Android
                </div>
                <h2
                  className="text-[28px] sm:text-[36px] lg:text-[44px] font-extrabold leading-[1.1] tracking-tight mb-4"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                >
                  Your whole practice,<br />
                  in your pocket.
                </h2>
                <p className="text-base md:text-lg leading-relaxed mb-8" style={{ color: "#5C4A3A", maxWidth: 420 }}>
                  Capture session data one-handed during live sessions, offline or online. Everything syncs the moment you reconnect.
                </p>

                {/* Feature list */}
                <ul className="flex flex-col gap-3 mb-10">
                  {[
                    "One-handed data entry during live sessions",
                    "Offline-first — works without a signal",
                    "Real-time sync across all your devices",
                    "Full access to goals, notes, and reports",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[15px] font-medium" style={{ color: "#3A2E28" }}>
                      <span
                        className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold"
                        style={{ background: "#D9614C", color: "#FFFDFA" }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Download badges */}
                <div className="flex gap-3 flex-wrap">
                  {/* App Store — terra cotta (primary) */}
                  <a
                    href="#"
                    className="flex items-center gap-2.5 px-5 py-3 rounded-xl transition-all hover:opacity-80 whitespace-nowrap"
                    style={{ background: "#1C1A17", color: "#FFFDFA" }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.39-1.32 2.76-2.53 3.99M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25"/></svg>
                    <span className="flex flex-col items-start leading-tight" style={{ color: "inherit" }}>
                      <span style={{ color: "inherit", opacity: 0.8, fontSize: 10 }}>Download on the</span>
                      <span className="text-sm font-semibold" style={{ color: "inherit" }}>App Store</span>
                    </span>
                  </a>
                  {/* Google Play — dark (secondary) */}
                  <a
                    href="#"
                    className="flex items-center gap-2.5 px-5 py-3 rounded-xl transition-opacity hover:opacity-80 whitespace-nowrap"
                    style={{ background: "#1C1A17", color: "#FFFDFA" }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="m3.18 23.76.03-.04 11.62-6.53-2.5-2.52zM.5 1.4C.19 1.76 0 2.29 0 3v18c0 .71.19 1.24.5 1.6l.08.08 10.08-10.08v-.24L.58 2.32zM19.79 9.78l-2.91-1.64L13.9 11l2.98 2.98 2.91-1.64c.83-.47.83-1.23 0-1.56M3.18.24 14.33 6.81 11.83 9.3.5 1.4a1.5 1.5 0 0 1 .32-.26z"/></svg>
                    <span className="flex flex-col items-start leading-tight" style={{ color: "inherit" }}>
                      <span style={{ color: "inherit", opacity: 0.6, fontSize: 10 }}>Get it on</span>
                      <span className="text-sm font-semibold" style={{ color: "inherit" }}>Google Play</span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Right: app image — full bleed */}
              <div className="relative shrink-0 h-[320px] sm:h-[400px] lg:h-auto lg:w-[44%]">
                <Image
                  src="/concept-4/mobile-app.png"
                  alt="AbleSpace mobile app"
                  fill
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Schools & Districts ───────────────────────────────── */}
        <section className="w-full py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10 md:mb-14">
              <div className="flex flex-col items-start text-left">
                <h2
                  className="text-[28px] sm:text-[40px] lg:text-[52px] font-bold leading-[1.15] tracking-tight text-[#2B2E33]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Specially Designed for<br />Schools and Districts
                </h2>
                <p className="font-normal mt-4" style={{ color: "#595550", fontSize: 18, maxWidth: 520 }}>
                  From small private practices to large public school districts — AbleSpace scales to fit every team size and structure.
                </p>
              </div>
              <div className="shrink-0">
                <HeroCTAs primaryBg="#D9614C" primaryText="#FFFBFA" secondaryBg="#FFFDFA" secondaryText="#403B36" swap equalWidth />
              </div>
            </div>

            <div
              className="relative w-full rounded-2xl overflow-hidden"
              style={{ height: "clamp(220px, 40vw, 480px)", border: "1px solid rgba(225,224,223,0.5)", boxShadow: "0px 16px 48px 0px rgba(173,173,166,0.1)" }}
            >
              <Image
                src="/concept-4/screenshots/compliance.png"
                alt="AbleSpace district dashboard"
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-[75%] pointer-events-none z-10" style={{ background: `linear-gradient(to bottom, transparent, ${PAGE_BG} 60%, ${PAGE_BG})` }} />
              <div className="absolute bottom-8 left-0 right-0 overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)" }}>
                <div className="flex marquee-track" style={{ width: "max-content", gap: 40 }}>
                  {[...Array(2)].flatMap((_, outerIdx) =>
                    [2,3,4,5,6,7,8,9].map((n) => (
                      <Image
                        key={`${outerIdx}-${n}`}
                        src={`/concept-4/logos/district-logo-white ${n}.png`}
                        alt={`District logo ${n}`}
                        width={120}
                        height={40}
                        className="h-10 w-auto object-contain"
                        style={{ filter: "brightness(0)", opacity: 0.4 }}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Testimonials ──────────────────────────────────────── */}
        <section className="w-full py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center text-center mb-10 md:mb-16">
              <h2
                className="text-[28px] sm:text-[40px] lg:text-[56px] font-bold leading-[1.15] tracking-tight text-[#2B2E33]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Loved by 20,000+<br />special educators
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {TESTIMONIALS.map(t => (
                <div
                  key={t.name}
                  className="rounded-2xl p-8 flex flex-col gap-5"
                  style={{ background: "#FFFDFA", border: "1px solid rgba(225,224,223,0.5)", boxShadow: "0px 8px 16px 0px rgba(173,173,166,0.04)" }}
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#D9614C"><path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z"/></svg>
                    ))}
                  </div>
                  <p className="text-[15px] leading-relaxed flex-1" style={{ color: "#403B36" }}>"{t.quote}"</p>
                  <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid #F2E5D5" }}>
                    <div className="w-9 h-9 rounded-lg shrink-0" style={{ background: "#E8E4DF" }} />
                    <div>
                      <p className="text-sm font-bold text-[#2B2E33]">{t.name}</p>
                      <p className="text-xs" style={{ color: "#8C8882" }}>{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQs ─────────────────────────────────────────────── */}
        <section className="w-full py-16 md:py-24">
          <div className="max-w-[780px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center text-center mb-10 md:mb-12">
              <h2
                className="text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight text-[#2B2E33]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Frequently asked questions
              </h2>
            </div>
            <div style={{ borderTop: "1px solid #EAD5C0" }}>
              {FAQS.map(({ q, a }) => (
                <FAQItem key={q} q={q} a={a} />
              ))}
            </div>
            <p className="mt-8 text-center text-sm" style={{ color: "#8C8882" }}>
              Still have questions?{" "}
              <a href="#" className="font-semibold underline underline-offset-2" style={{ color: "#D9614C" }}>
                Chat with us
              </a>
              .
            </p>
          </div>
        </section>

        {/* ── Final CTA ─────────────────────────────────────────── */}
        <section className="w-full relative overflow-hidden dark-section" style={{ background: "#1C1A17", borderRadius: "clamp(20px, 4vw, 44px) clamp(20px, 4vw, 44px) 0 0" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.15, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: "repeat", backgroundSize: "128px 128px" }} />

          <div className="relative z-10 max-w-[860px] mx-auto px-4 sm:px-8 py-16 md:py-24 lg:py-32 flex flex-col items-center text-center">

            {/* Stars eyebrow */}
            <div className="flex items-center gap-2 mb-8 md:mb-10">
              <span style={{ color: "#D9614C", fontSize: 15, letterSpacing: 2 }}>★★★★★</span>
              <span className="text-sm font-medium" style={{ color: "#9E9590" }}>Loved by 20,000+ special educators</span>
            </div>

            {/* Headline — controlled breaks so terra cotta lands on its own line */}
            <h2
              className="font-extrabold tracking-tight"
              style={{ fontSize: "clamp(44px, 6vw, 80px)", lineHeight: 1.02, color: "#FFFDFA" }}
            >
              Your students<br />
              deserve better than<br />
              <span className="cta-accent">spreadsheets.</span>
            </h2>

            {/* Subtext */}
            <p className="mt-5 md:mt-6 text-base md:text-lg leading-relaxed" style={{ color: "#9E9590", maxWidth: 500 }}>
              AbleSpace handles the documentation. You focus on the students.
            </p>

            {/* CTAs */}
            <HeroCTAs primaryBg="#D9614C" primaryText="#FFFDFA" secondaryBg="#2E2B27" secondaryBorder="rgba(255,255,255,0.14)" secondaryText="#FFFDFA" />

            {/* Trust signals */}
            <p className="mt-4 text-sm" style={{ color: "#6B6560" }}>
              No credit card required · Cancel anytime · HIPAA &amp; FERPA compliant
            </p>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────── */}
        <footer className="w-full pt-16 md:pt-20 pb-10" style={{ background: "#1C1A17" }}>
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">

            {/* Top: Brand + Link columns */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10 mb-12 md:mb-16">

              {/* Brand column */}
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

              {/* Product */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#6B6560" }}>Product</h4>
                <ul className="flex flex-col gap-2.5">
                  {["Features", "Pricing", "Security", "Mobile App", "Integrations"].map(l => (
                    <li key={l}>
                      <a href="#" className="text-sm transition-opacity hover:opacity-60" style={{ color: "#9E9590" }}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#6B6560" }}>Resources</h4>
                <ul className="flex flex-col gap-2.5">
                  {["Help Center", "Blog", "Webinars", "Case Studies", "Status"].map(l => (
                    <li key={l}>
                      <a href="#" className="text-sm transition-opacity hover:opacity-60" style={{ color: "#9E9590" }}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#6B6560" }}>Company</h4>
                <ul className="flex flex-col gap-2.5">
                  {["About Us", "Careers", "Press", "Privacy Policy", "Terms of Service"].map(l => (
                    <li key={l}>
                      <a href="#" className="text-sm transition-opacity hover:opacity-60" style={{ color: "#9E9590" }}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom bar */}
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

      </section>
    </main>
    </>
  );
}
