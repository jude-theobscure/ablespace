"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import HeroCTAs from "@/components/HeroCTAs";

const PAGE_BG = "#F8EEE2";
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const CARD_STYLE: React.CSSProperties = {
  background: "#FFFDFA",
  border: "1px solid rgba(225,224,223,0.5)",
  boxShadow: "0px 8px 16px 0px rgba(173,173,166,0.04)",
};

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

interface AIFeatureRowProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  reversed?: boolean;
}

function AIFeatureRow({ eyebrow, title, description, bullets, image, imageAlt, reversed }: AIFeatureRowProps) {
  return (
    <div
      className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
      style={reversed ? { direction: "rtl" } : undefined}
    >
      <div className="flex flex-col" style={{ direction: "ltr" }}>
        <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>
          {eyebrow}
        </span>
        <h3
          className="text-[26px] sm:text-[32px] lg:text-[38px] font-bold leading-[1.15] tracking-tight"
          style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
        >
          {title}
        </h3>
        <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
          {description}
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3">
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
      </div>

      <div
        className="rounded-2xl overflow-hidden"
        style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)", direction: "ltr" }}
      >
        <div className="p-3 sm:p-4">
          <Image
            src={image}
            alt={imageAlt}
            width={1200}
            height={800}
            className="w-full h-auto rounded-[var(--radius-lg)]"
          />
        </div>
      </div>
    </div>
  );
}

const iepFeatures: AIFeatureRowProps[] = [
  {
    eyebrow: "IEP Goal Generation",
    title: (
      <>
        Generate <span style={{ color: "#D9614C" }}>standards-aligned</span> IEP goals instantly
      </>
    ),
    description:
      "Automatically create well-structured, standards-aligned IEP goals in seconds. Adjust complexity, generate similar goals, or add objectives with a single click.",
    bullets: [
      "Aligns with state or common core standards",
      "Suggests objectives automatically",
      "One-click complexity adjustments and regeneration",
      "Supports all grade levels and subject areas",
    ],
    image: "/concept-4/screenshots/data-collection.png",
    imageAlt: "IEP goal generation interface in AbleSpace",
    reversed: false,
  },
  {
    eyebrow: "Goal Strategies",
    title: (
      <>
        Build winning <span style={{ color: "#D9614C" }}>goal strategies</span> effortlessly
      </>
    ),
    description:
      "Instantly create evidence-based goal strategies tailored to each student's unique needs and learning profile — no more starting from a blank page.",
    bullets: [
      "Evidence-based strategy suggestions for every goal",
      "Tailored to student profile and grade level",
      "Keeps documentation accurate and consistent",
      "Instantly accessible for reports and reviews",
    ],
    image: "/concept-4/features/data-types.png",
    imageAlt: "Goal strategy suggestions in AbleSpace",
    reversed: true,
  },
  {
    eyebrow: "Present Level Statements",
    title: (
      <>
        Craft accurate <span style={{ color: "#D9614C" }}>present levels</span> with ease
      </>
    ),
    description:
      "Generate comprehensive present level statements that paint a clear picture of each student's current performance across all academic and functional domains.",
    bullets: [
      "Pulls from existing student session data automatically",
      "Covers academic, functional, and behavioral domains",
      "Aligns with state and federal IEP writing standards",
      "Editable with one-click regeneration",
    ],
    image: "/concept-4/screenshots/compliance.png",
    imageAlt: "Present level statement generation in AbleSpace",
    reversed: false,
  },
];

const progressFeatures: AIFeatureRowProps[] = [
  {
    eyebrow: "Progress Notes",
    title: (
      <>
        Generate <span style={{ color: "#D9614C" }}>progress notes</span> automatically
      </>
    ),
    description:
      "Automatically create well-structured progress notes tied to specific IEP goals. Spend more time on what matters — less time on documentation.",
    bullets: [
      "Linked directly to IEP goals and session data",
      "Consistent, professional formatting every time",
      "Suggests next steps and objectives automatically",
      "Instantly accessible records for reports and reviews",
    ],
    image: "/concept-4/features/reports-graphs.png",
    imageAlt: "Progress note generation in AbleSpace",
    reversed: false,
  },
  {
    eyebrow: "Data Tracking Methods",
    title: (
      <>
        Get the right <span style={{ color: "#D9614C" }}>tracking approach</span> for every goal
      </>
    ),
    description:
      "AI suggests the most appropriate data collection method for each IEP goal — from task analysis to rating scales — so your data is always meaningful and defensible.",
    bullets: [
      "9+ data collection types supported",
      "Smart suggestions based on goal type and domain",
      "Aligns with best practices in special education",
      "Ensures data validity and IEP compliance",
    ],
    image: "/concept-4/screenshots/data-collection.png",
    imageAlt: "Data tracking method suggestions in AbleSpace",
    reversed: true,
  },
  {
    eyebrow: "Session Summaries",
    title: (
      <>
        Summarize sessions <span style={{ color: "#D9614C" }}>in one click</span>
      </>
    ),
    description:
      "Turn session notes into structured summaries automatically. Share clear, professional recaps with parents, administrators, and IEP team members instantly.",
    bullets: [
      "Auto-generates from session data logged during visits",
      "Clear, parent-friendly language by default",
      "Attendance logs stay accurate and consistent",
      "One-click sharing with the entire IEP team",
    ],
    image: "/concept-4/screenshots/ablespace-ai.png",
    imageAlt: "Session summary generation in AbleSpace",
    reversed: false,
  },
];

const testimonials = [
  {
    quote: "Sharing progress is effortless now, and communication tools keep us aligned.",
    author: "Priya Desai",
    role: "Physical Therapist",
  },
  {
    quote: "AbleSpace's automated reports save hours, so I can focus on therapy.",
    author: "Emily Carter",
    role: "Occupational Therapist",
  },
  {
    quote:
      "The printable reports are clear and professional, making IEP meetings smooth and stress-free. Parents love seeing the visual progress graphs.",
    author: "Sofia Ramirez",
    role: "Speech-Language Pathologist",
  },
  {
    quote:
      "Collecting data used to be the most time-consuming part of my job. With AbleSpace, it's all streamlined — I can log information quickly, generate reports instantly, and even access everything from my phone during sessions.",
    author: "David Lee",
    role: "Special Education Teacher",
  },
  {
    quote:
      "Most software feels generic, but AbleSpace is clearly built for special ed professionals. Every feature feels like it was designed with our needs in mind.",
    author: "Michael Nguyen",
    role: "School Psychologist",
  },
];

const faqs = [
  {
    q: "Where can I learn how to use AbleSpace?",
    a: "AbleSpace offers a comprehensive Help Center with step-by-step tutorials, video walkthroughs, and live webinars. You can also access in-app guidance and reach our support team directly from your dashboard.",
  },
  {
    q: "Can I share data with my paraprofessionals and assistants?",
    a: "Yes. AbleSpace supports role-based access for paraprofessionals and assistants. You can control exactly what data they can view and edit, keeping student records secure while enabling effective collaboration.",
  },
  {
    q: "Can you track data for multiple students simultaneously?",
    a: "Absolutely. AbleSpace is designed for real-world caseloads. You can switch between students seamlessly during a session, or use group session mode to log data for multiple students at once.",
  },
  {
    q: "Is AbleSpace HIPAA compliant? Will you sign a Business Associate Agreement (BAA)?",
    a: "Yes, AbleSpace is fully HIPAA and FERPA compliant. We will sign a Business Associate Agreement (BAA) with qualifying organizations. Our platform uses enterprise-grade encryption and access controls to protect all student health and education records.",
  },
];

export default function AbleSpaceAIPage() {
  useEffect(() => {
    document.body.style.backgroundColor = PAGE_BG;
    return () => {
      document.body.style.backgroundColor = "";
    };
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
        .fp .violet-sect h2 { color: #FFFDFA !important; }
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

        {/* ── Hero ─────────────────────────────────────────────────────────────── */}
        <section className="w-full relative">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px] pb-16 md:pb-20 flex flex-col items-center text-center relative z-10">

            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 font-semibold mb-5"
              style={{ background: "#FFFDFA", color: "#595550", borderRadius: 999, border: "1px solid #F2E5D5", fontSize: 13 }}
            >
              <Image src="/concept-4/icons/star.svg" alt="" width={16} height={16} />
              AbleSpace AI
            </div>

            <h1
              className="max-w-3xl text-[32px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.15] tracking-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              Built for{" "}
              <span style={{ color: "#D9614C" }}>Special Education</span>
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed" style={{ color: "#403B36" }}>
              Let AI handle the heavy lifting — so planning, documenting, and tracking IEP goals becomes faster, smarter, and stress-free, giving you more time to focus on your students.
            </p>

            <div className="relative z-[10000]">
              <HeroCTAs primaryBg="#D9614C" primaryText="#FFFBFA" secondaryBg="#FFFDFA" secondaryText="#403B36" />
            </div>

            <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
              <Image src="/concept-4/icons/security/FERPA Compliant 1.png" alt="FERPA Compliant" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
              <Image src="/concept-4/icons/security/HIPAA 1.png" alt="HIPAA" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
              <Image src="/concept-4/icons/security/ISO 27001 Certified 1.png" alt="ISO 27001 Certified" width={90} height={36} className="h-7 sm:h-9 w-auto" style={{ filter: "brightness(0)", opacity: 0.45 }} />
            </div>

            <div className="mt-12 sm:mt-16 lg:mt-20 w-full relative">
              <div
                className="absolute bottom-0 left-0 right-0 h-[75%] pointer-events-none z-10"
                style={{ background: `linear-gradient(to bottom, transparent, ${PAGE_BG} 60%, ${PAGE_BG})` }}
              />
              <div className="absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-4 sm:gap-6">
                <p className="text-sm sm:text-base tracking-wide" style={{ color: "#403B36" }}>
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
              <div className="relative w-full max-w-[1000px] mx-auto rounded-[var(--radius-xl)] border border-[#F2F1F1] bg-[#FFFDFA]/50 p-2 sm:p-3">
                <Image
                  src="/concept-4/screenshots/ablespace-ai.png"
                  alt="AbleSpace AI interface"
                  width={1200}
                  height={800}
                  className="w-full h-auto rounded-[var(--radius-lg)]"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── IEP Writing Assistance ───────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">

            <div className="text-center mb-12 md:mb-20">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#D9614C" }}>
                AI-Powered Writing
              </span>
              <h2
                className="mt-2 text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight"
                style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
              >
                IEP Writing Assistance
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                From goals to strategies to present levels — let AI do the heavy documentation lifting while you focus on your students.
              </p>
            </div>

            <div className="flex flex-col gap-20 md:gap-28">
              {iepFeatures.map((feature, i) => (
                <AIFeatureRow key={i} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Progress and Data Support ────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">

            <div className="text-center mb-12 md:mb-20">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#D9614C" }}>
                Data &amp; Progress
              </span>
              <h2
                className="mt-2 text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight"
                style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
              >
                Progress and Data Support
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                Track, document, and communicate student progress with AI-powered notes, tracking methods, and session summaries.
              </p>
            </div>

            <div className="flex flex-col gap-20 md:gap-28">
              {progressFeatures.map((feature, i) => (
                <AIFeatureRow key={i} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Mid CTA (violet band) ─────────────────────────────────────────────── */}
        <section
          className="w-full relative overflow-hidden violet-sect"
          style={{ background: "#6d40f5" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0.1, backgroundImage: NOISE_SVG, backgroundRepeat: "repeat", backgroundSize: "128px 128px" }}
          />
          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-24">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 font-semibold mb-6"
                  style={{ background: "rgba(255,253,250,0.15)", color: "#FFFDFA", borderRadius: 999, border: "1px solid rgba(255,253,250,0.25)", fontSize: 13 }}
                >
                  <Image src="/concept-4/icons/star.svg" alt="" width={16} height={16} style={{ filter: "brightness(10)" }} />
                  AbleSpace AI
                </div>
                <h2
                  className="text-[28px] sm:text-[40px] lg:text-[48px] font-extrabold leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", color: "#FFFDFA" }}
                >
                  Built for{" "}
                  <span style={{ color: "#FBBF24" }}>Special Education</span>
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "rgba(255,253,250,0.8)" }}>
                  Let AI handle the heavy lifting — so planning, documenting, and tracking IEP goals becomes faster, smarter, and stress-free.
                </p>
                <div className="relative z-[10000]">
                  <HeroCTAs
                    primaryBg="#FFFDFA"
                    primaryText="#6d40f5"
                    secondaryBg="rgba(255,253,250,0.12)"
                    secondaryBorder="rgba(255,253,250,0.25)"
                    secondaryText="#FFFDFA"
                  />
                </div>
              </div>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ background: "rgba(255,253,250,0.1)", border: "1px solid rgba(255,253,250,0.2)", boxShadow: "0px 24px 48px rgba(0,0,0,0.2)" }}
              >
                <div className="p-3 sm:p-4">
                  <Image
                    src="/concept-4/screenshots/ablespace-ai.png"
                    alt="AbleSpace AI in action"
                    width={1200}
                    height={800}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Align to Standard ────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>
                  Standards Alignment
                </span>
                <h2
                  className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                >
                  Align every goal to{" "}
                  <span style={{ color: "#D9614C" }}>the right standard</span>
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  Turn audit results into detailed, shareable reports instantly — complete with insights and action points. AbleSpace automatically maps IEP goals to state and common core standards.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {[
                    "Generate professional PDF audit reports",
                    "Track IEP goals using Task Analysis, Prompts, Rating scales, and more",
                    "Share with providers or administrators seamlessly",
                    "Organise Goals with Visual Phases, Custom Tags, and Goal History",
                  ].map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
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
              </div>

              <div
                className="rounded-2xl overflow-hidden"
                style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)" }}
              >
                <div className="p-3 sm:p-4">
                  <Image
                    src="/concept-4/screenshots/compliance.png"
                    alt="Align to standard feature in AbleSpace"
                    width={1200}
                    height={800}
                    className="w-full h-auto rounded-[var(--radius-lg)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Testimonials ─────────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-14">
              <h2
                className="text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight"
                style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
              >
                Loved by Sped Ed Professionals
              </h2>
              <p className="mt-3 text-base sm:text-lg" style={{ color: "#595550" }}>
                IEP teams trust us for data collection. Here&apos;s what they have to say.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {testimonials.map(({ quote, author, role }, i) => (
                <motion.div
                  key={i}
                  className="rounded-2xl p-6 md:p-7 flex flex-col"
                  style={{ ...CARD_STYLE, minHeight: 200 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} width="14" height="14" viewBox="0 0 20 20" fill="#D9614C">
                        <path d="M10 1l2.39 4.84L18 6.77l-4 3.9.94 5.48L10 13.77l-4.94 2.38L6 10.67l-4-3.9 5.61-.93L10 1z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[15px] leading-relaxed flex-1" style={{ color: "#595550" }}>
                    &ldquo;{quote}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg shrink-0" style={{ background: "#ECEAE7" }} />
                    <div>
                      <p className="text-sm font-bold" style={{ color: "#2B2E33" }}>{author}</p>
                      <p className="text-sm" style={{ color: "#8C8882" }}>{role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────────────────────────────── */}
        <section className="w-full py-8 md:py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl p-8 md:p-12" style={CARD_STYLE}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {[
                  { value: "90%", label: "report improvement in compliance" },
                  { value: "4 hrs", label: "saved per week on average" },
                  { value: "80%", label: "report improvement in collaboration" },
                ].map(({ value, label }, i) => (
                  <div
                    key={i}
                    className={`flex flex-col items-center text-center ${i > 0 ? "pt-8 sm:pt-0 sm:border-l" : ""}`}
                    style={i > 0 ? { borderColor: "#E8E4DF" } : undefined}
                  >
                    <span
                      className="text-[44px] sm:text-[52px] font-extrabold leading-none tracking-tight"
                      style={{ fontFamily: "var(--font-heading)", color: "#D9614C" }}
                    >
                      {value}
                    </span>
                    <span className="mt-2 text-base leading-snug" style={{ color: "#595550", maxWidth: 180 }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Effortless Data Tracking ──────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">

            <div className="text-center mb-10 md:mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#D9614C" }}>
                Data Tracking
              </span>
              <h2
                className="mt-2 text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight"
                style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
              >
                Effortless Data Tracking
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                AbleSpace uses AI to streamline IEP goal tracking. Collect data with a single click, organize it automatically, and ensure nothing slips through the cracks.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 mb-10">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-80"
                style={{ background: "#1C1A17", color: "#FFFDFA" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Get it on App Store
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-80"
                style={{ background: "#1C1A17", color: "#FFFDFA" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.18 23.76c.3.17.63.24.97.2l12.44-12.44L13.06 8l-9.88 15.76zM20.7 10.16l-2.56-1.47-3.24 3.24 3.24 3.24 2.59-1.49c.74-.43.74-1.53-.03-3.52zM2.22.79C1.89 1.1 1.67 1.6 1.67 2.27v19.51c0 .67.22 1.17.55 1.48l.08.07 10.94-10.94v-.26L2.3.72l-.08.07zM16.63 12.96L13.06 9.4l3.57-3.57 3.07 1.77c.88.5.88 1.32 0 1.82l-3.07 1.54z" />
                </svg>
                Get it on Google Play
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Collect Data with 9+ Data Types",
                  description:
                    "Track IEP goals using Task Analysis, Prompts, Rating scales, and more. Every data point is logged accurately and linked to the right goal.",
                  image: "/concept-4/screenshots/data-collection.png",
                },
                {
                  title: "Phases, Labels, and History",
                  description:
                    "Organise Goals with Visual Phases, Custom Tags, and Goal History at your fingertips. Never lose context on a student's progress journey.",
                  image: "/concept-4/features/data-types.png",
                },
              ].map(({ title, description, image }, i) => (
                <div
                  key={i}
                  className="rounded-2xl pt-8 px-8 pb-0 overflow-hidden flex flex-col"
                  style={{ ...CARD_STYLE, minHeight: 380 }}
                >
                  <h3
                    className="text-[18px] md:text-[20px] font-bold leading-[1.2] tracking-tight mb-3"
                    style={{ fontFamily: "var(--font-heading)", color: "#2B2E33" }}
                  >
                    {title}
                  </h3>
                  <p className="text-base leading-relaxed mb-6" style={{ color: "#5D636F" }}>{description}</p>
                  <div className="flex-1 relative min-h-[180px]">
                    <Image src={image} alt={title} fill style={{ objectFit: "cover", objectPosition: "left top" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <h2
              className="text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight mb-3 text-center"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-center text-base sm:text-lg mb-10 md:mb-14" style={{ color: "#595550" }}>
              Everything you need to know about AbleSpace AI.
            </p>
            <div>
              {faqs.map(({ q, a }) => (
                <FAQItem key={q} q={q} a={a} />
              ))}
              <div style={{ borderTop: "1px solid #E8E4DF" }} />
            </div>
          </div>
        </section>

        {/* ── Dark CTA ─────────────────────────────────────────────────────────── */}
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
              className="font-extrabold tracking-tight"
              style={{ fontSize: "clamp(44px, 6vw, 80px)", lineHeight: 1.02, color: "#FFFDFA" }}
            >
              Your students<br />deserve better than<br />
              <span className="fp-accent">spreadsheets.</span>
            </h2>
            <p className="mt-5 md:mt-6 text-base md:text-lg leading-relaxed" style={{ color: "#9E9590", maxWidth: 500 }}>
              AbleSpace AI handles the documentation. You focus on the students.
            </p>
            <HeroCTAs
              primaryBg="#D9614C"
              primaryText="#FFFDFA"
              secondaryBg="#2E2B27"
              secondaryBorder="rgba(255,255,255,0.14)"
              secondaryText="#FFFDFA"
            />
            <p className="mt-4 text-sm" style={{ color: "#6B6560" }}>
              No credit card required · Cancel anytime · HIPAA &amp; FERPA compliant
            </p>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────────────────────── */}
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
