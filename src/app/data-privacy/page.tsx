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

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid #E8E4DF" }}>
      <button className="w-full flex items-center justify-between gap-4 py-5 text-left" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="text-[16px] sm:text-[17px] font-semibold leading-snug" style={{ fontFamily: "var(--font-heading)", color: "#2B2E33" }}>{q}</span>
        <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200" style={{ background: open ? "#D9614C" : "#F2E5D5", color: open ? "#FFFDFA" : "#D9614C" }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2.5v7M2.5 6h7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)", transformOrigin: "center", transition: "transform 0.2s ease" }} />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: "hidden" }}>
            <p className="pb-5 text-[15px] leading-relaxed" style={{ color: "#595550", maxWidth: 680 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-[3px] w-5 h-5 shrink-0 rounded-full flex items-center justify-center" style={{ background: "#F2E5D5", color: "#D9614C" }}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <span className="text-[15px] leading-relaxed" style={{ color: "#595550" }}>{text}</span>
    </li>
  );
}

function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`w-full flex flex-col items-center justify-center gap-3 rounded-xl bg-[#EDE8E2] ${className}`}>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "#D9D2C9" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6l-8-4z" stroke="#9E9590" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
      <span className="text-xs font-medium" style={{ color: "#A09890" }}>{label}</span>
    </div>
  );
}

const DATA_ELEMENTS = [
  "Student Name", "School", "Grade", "Date of Birth",
  "Teacher", "Room Number", "Service Time", "IEP Due Date",
  "Eval Due Date", "Case Manager", "Eligibility",
];

export default function DataPrivacyPage() {
  useEffect(() => {
    document.body.style.backgroundColor = PAGE_BG;
    return () => { document.body.style.backgroundColor = ""; };
  }, []);

  return (
    <>
      <style>{`
        header { background-color: ${PAGE_BG} !important; border-color: #F2E5D5 !important; }
        header a[style*="gradient"] { background: #D9614C !important; color: #FFFBFA !important; }
        .dp h1, .dp h2, .dp h3 { font-family: var(--font-heading) !important; color: #1C1A17 !important; }
        .dp .dark-sect h2 { color: #FFFDFA !important; }
        .dp .dark-sect h2 .accent { color: #D9614C !important; }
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

      <main className="flex-1 dp" style={{ background: PAGE_BG, color: "#403B36" }}>

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="w-full">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px] pb-16 md:pb-20 flex flex-col items-center text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 font-semibold mb-5"
              style={{ background: "#FFFDFA", color: "#595550", borderRadius: 999, border: "1px solid #F2E5D5", fontSize: 13 }}
            >
              <Image src="/concept-4/icons/star.svg" alt="" width={16} height={16} />
              Security &amp; Privacy
            </div>
            <h1
              className="text-[32px] sm:text-[44px] lg:text-[54px] font-extrabold leading-[1.12] tracking-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
            >
              AbleSpace is{" "}
              <span style={{ color: "#D9614C" }}>Safe and Secure</span>
            </h1>
            <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
              With HIPAA and FERPA compliance, you can be assured your student data is always in safe hands.
            </p>
            <div className="mt-6 sm:mt-8 flex items-center gap-3 flex-wrap justify-center">
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[13px] rounded-[var(--radius-lg)] text-base font-semibold hover:brightness-105 transition-all"
                style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
              >
                Get a Quote
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[13px] rounded-[var(--radius-lg)] text-base font-semibold transition-all hover:brightness-[0.97]"
                style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
              >
                Schedule a Demo
              </Link>
            </div>
            <p className="mt-5 text-sm" style={{ color: "#8C8882" }}>
              or{" "}
              <a href="#" className="underline hover:opacity-70 transition-opacity" style={{ color: "#595550" }}>Contact us for more information</a>
            </p>

            {/* Trust logos */}
            <div className="mt-10 flex items-center justify-center flex-wrap gap-3 sm:gap-4">
              <p className="w-full text-xs font-medium tracking-wide text-center mb-1" style={{ color: "#8C8882" }}>
                Trusted by more than 20,000 Special Education Professionals
              </p>
              <Image src="/concept-4/icons/security/HIPAA 1.png" alt="HIPAA Compliant" width={90} height={36} className="h-8 w-auto" />
              <Image src="/concept-4/icons/security/FERPA Compliant 1.png" alt="FERPA Compliant" width={90} height={36} className="h-8 w-auto" />
              <Image src="/concept-4/icons/security/ISO 27001 Certified 1.png" alt="ISO 27001 Certified" width={90} height={36} className="h-8 w-auto" />
            </div>
          </div>
        </section>

        {/* ── Section 1: Data Privacy ────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="rounded-2xl overflow-hidden" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)" }}>
                <div className="p-3 sm:p-4">
                  <Placeholder label="Encrypted Student Data" className="aspect-[4/3]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Data Protection</span>
                <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
                  We take data privacy very seriously
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  We prioritize data privacy and have strict measures in place to protect every piece of student information entrusted to our platform.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  <Bullet text="All student data is encrypted in transit and at rest using state-of-the-art encryption standards." />
                  <Bullet text="Securely saved on US-based servers with strict access controls and continuous monitoring." />
                </ul>
                <div className="mt-8 flex items-center gap-3 flex-wrap">
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all"
                    style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                  >
                    Get a Quote
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-[0.97]"
                    style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
                  >
                    Schedule a Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 2: Custom Privacy Agreements ──────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center" style={{ direction: "rtl" }}>
              <div className="rounded-2xl overflow-hidden" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)", direction: "ltr" }}>
                <div className="p-3 sm:p-4">
                  <Placeholder label="Custom Privacy Agreement" className="aspect-[4/3]" />
                </div>
              </div>
              <div className="flex flex-col" style={{ direction: "ltr" }}>
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Custom Agreements</span>
                <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
                  Custom privacy policy agreements
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  AbleSpace is open to signing custom privacy policy agreements with schools and districts — because every institution has unique data protection requirements.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  <Bullet text="Custom privacy agreements aligned with your district's specific policies and requirements." />
                  <Bullet text="Support for school-specific data protection requirements and local compliance obligations." />
                </ul>
                <div className="mt-8 flex items-center gap-3 flex-wrap">
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all"
                    style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                  >
                    Get a Quote
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-[0.97]"
                    style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
                  >
                    Schedule a Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 3: Statewide Compliance ───────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="rounded-2xl overflow-hidden" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)" }}>
                <div className="p-3 sm:p-4">
                  <Placeholder label="Statewide Compliance" className="aspect-[4/3]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Statewide Laws</span>
                <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
                  Statewide privacy laws compliance
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  AbleSpace is compliant with NYS Ed Law 2-D, SOPPA, SOPIPA, and most statewide regulations.{" "}
                  <a href="#" className="underline hover:opacity-70 transition-opacity" style={{ color: "#D9614C" }}>Contact us to learn more.</a>
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  <Bullet text="Built-in protections for student data privacy and security at every level of the platform." />
                  <Bullet text="Compliance maintained across reporting, access, and data sharing — no manual verification needed." />
                </ul>
                <div className="mt-8 flex items-center gap-3 flex-wrap">
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all"
                    style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                  >
                    Get a Quote
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-[0.97]"
                    style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
                  >
                    Schedule a Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 4: Data Collected ──────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center" style={{ direction: "rtl" }}>
              {/* Data elements grid */}
              <div className="rounded-2xl p-8 sm:p-10" style={{ ...CARD_STYLE, boxShadow: "0px 12px 32px 0px rgba(173,173,166,0.10)", direction: "ltr" }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#8C8882" }}>
                  Data Elements
                </p>
                <div className="flex flex-wrap gap-2">
                  {DATA_ELEMENTS.map((el) => (
                    <span
                      key={el}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium"
                      style={{ background: "#F2E5D5", color: "#595550" }}
                    >
                      <span style={{ color: "#D9614C", fontSize: 10 }}>✓</span>
                      {el}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-xs" style={{ color: "#8C8882" }}>
                  More details can be found{" "}
                  <Link href="/data-collected" className="underline hover:opacity-70 transition-opacity" style={{ color: "#D9614C" }}>here</Link>.
                </p>
              </div>
              <div className="flex flex-col" style={{ direction: "ltr" }}>
                <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D9614C" }}>Transparency</span>
                <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
                  Data collected in AbleSpace
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "#595550" }}>
                  We collect only the data elements necessary to assist special education professionals in their workflows — nothing more. Full details are available in our privacy policy.
                </p>
                <div className="mt-8 flex items-center gap-3 flex-wrap">
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold hover:brightness-105 transition-all"
                    style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                  >
                    Get a Quote
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 px-4 py-[11px] rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:brightness-[0.97]"
                    style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
                  >
                    Schedule a Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Testimonials ──────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-[26px] sm:text-[34px] font-bold leading-[1.15] tracking-tight text-center mb-10 md:mb-12" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
              Loved by Sped-Ed Professionals
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  quote: "AbleSpace gave us full confidence during our state audit. Every data point was encrypted, timestamped, and immediately accessible. We passed without a single finding.",
                  author: "Laura M.",
                  role: "Special Education Director, Albany City Schools",
                },
                {
                  quote: "The fact that AbleSpace signed our district's custom data privacy agreement without any pushback told us everything we needed to know about how seriously they take security.",
                  author: "Kevin T.",
                  role: "IT Director, Broward County Public Schools",
                },
                {
                  quote: "Our district legal team reviewed AbleSpace's FERPA and HIPAA compliance documentation and approved it faster than any other EdTech tool we've ever evaluated.",
                  author: "Sarah O.",
                  role: "Compliance Officer, Columbus City Schools",
                },
              ].map(({ quote, author, role }) => (
                <div key={author} className="flex flex-col justify-between p-7 rounded-2xl" style={CARD_STYLE}>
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

        {/* ── Stats ─────────────────────────────────────────────────────────── */}
        <section className="w-full py-10 md:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { stat: "90%", label: "report improvement in compliance" },
                { stat: "4 hrs", label: "saved per provider per week on average" },
                { stat: "80%", label: "report improvement in team collaboration" },
              ].map(({ stat, label }) => (
                <div key={stat} className="flex flex-col items-center text-center py-10 px-6 rounded-2xl" style={CARD_STYLE}>
                  <span className="text-[42px] sm:text-[50px] font-extrabold leading-none" style={{ fontFamily: "var(--font-heading)", color: "#D9614C" }}>{stat}</span>
                  <span className="mt-3 text-sm font-medium max-w-[160px] leading-snug" style={{ color: "#595550" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQs ──────────────────────────────────────────────────────────── */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <h2 className="text-[28px] sm:text-[40px] font-bold leading-[1.15] tracking-tight mb-3 text-center" style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}>
              Frequently Asked Questions
            </h2>
            <p className="text-center text-base sm:text-lg mb-10 md:mb-14" style={{ color: "#595550" }}>
              Everything you need to know about AbleSpace security and compliance.
            </p>
            <div>
              {[
                {
                  q: "Where can I learn how to use AbleSpace?",
                  a: "AbleSpace includes onboarding training for both staff and administrators with every purchase. We also provide a full Help Center, video tutorials, and live webinars throughout the year.",
                },
                {
                  q: "Can I share data with my paraprofessionals and assistants?",
                  a: "Yes. AbleSpace supports role-based collaboration — you can grant paraprofessionals and assistants access to the specific student profiles and goals they support, while keeping clinical data appropriately restricted.",
                },
                {
                  q: "Can you track data for multiple students simultaneously?",
                  a: "Absolutely. AbleSpace's group session mode lets providers collect data for up to 10 students at once. Data is automatically sorted per student and per goal the moment the session ends.",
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
              style={{ fontSize: "clamp(40px, 5.5vw, 72px)", lineHeight: 1.05, color: "#FFFDFA" }}
            >
              Student data,
              <br />
              <span className="accent">protected at every step.</span>
            </h2>
            <p className="mt-5 md:mt-6 text-base md:text-lg leading-relaxed" style={{ color: "#9E9590", maxWidth: 500 }}>
              AbleSpace gives you the compliance, transparency, and control your district needs to trust every piece of student data we hold.
            </p>
            <div className="mt-6 sm:mt-8 flex items-center gap-3 flex-wrap justify-center">
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[14px] rounded-[var(--radius-lg)] text-base font-semibold hover:brightness-105 transition-all"
                style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
              >
                Get a Quote
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[14px] rounded-[var(--radius-lg)] text-base font-semibold transition-all"
                style={{ background: "#2E2B27", border: "1px solid rgba(255,255,255,0.12)", color: "#FFFDFA" }}
              >
                Schedule a Demo
              </Link>
            </div>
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
