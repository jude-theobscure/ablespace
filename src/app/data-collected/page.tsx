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

function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`w-full flex flex-col items-center justify-center gap-3 rounded-xl bg-[#EDE8E2] ${className}`}>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "#D9D2C9" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="2" width="14" height="20" rx="2" stroke="#9E9590" strokeWidth="1.5" />
          <path d="M9 7h6M9 11h6M9 15h4" stroke="#9E9590" strokeWidth="1.5" strokeLinecap="round" />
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

export default function DataCollectedPage() {
  useEffect(() => {
    document.body.style.backgroundColor = PAGE_BG;
    return () => { document.body.style.backgroundColor = ""; };
  }, []);

  return (
    <>
      <style>{`
        header { background-color: ${PAGE_BG} !important; border-color: #F2E5D5 !important; }
        header a[style*="gradient"] { background: #D9614C !important; color: #FFFBFA !important; }
        .dc h1, .dc h2, .dc h3 { font-family: var(--font-heading) !important; color: #1C1A17 !important; }
        .dc .dark-sect h2 { color: #FFFDFA !important; }
        .dc .dark-sect h2 .accent { color: #D9614C !important; }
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

      <main className="flex-1 dc" style={{ background: PAGE_BG, color: "#403B36" }}>

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="w-full">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px] pb-10 flex flex-col items-center text-center">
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
              Data Collected in{" "}
              <span style={{ color: "#D9614C" }}>AbleSpace</span>
            </h1>
          </div>
        </section>

        {/* ── Body Text ─────────────────────────────────────────────────────── */}
        <section className="w-full pb-12 md:pb-16">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl p-8 sm:p-10 lg:p-12" style={CARD_STYLE}>
              <p className="text-base sm:text-lg leading-[1.8]" style={{ color: "#595550" }}>
                AbleSpace&apos;s student data collection system is designed to support special education professionals in their daily tasks, promoting efficiency and effectiveness. The primary identifier, the student&apos;s name, is the only mandatory entry, but it can be replaced with a generic ID to maintain data privacy.
              </p>
              <p className="mt-4 text-base sm:text-lg leading-[1.8]" style={{ color: "#595550" }}>
                The software also captures information such as the school, grade, IEP team members, date of birth, service time, IEP due date, eval due date, eligibility, and more. These details aid professionals in various aspects of their work — from coordinating with teachers to scheduling assessments and tracking service minutes.
              </p>
              <p className="mt-4 text-base sm:text-lg leading-[1.8]" style={{ color: "#595550" }}>
                Moreover, the system allows for custom fields when additional information is required. To ensure data security, all student information is encrypted in the database, and access is restricted to authorized users with valid login credentials.
              </p>

              {/* Data elements */}
              <div className="mt-8 pt-8" style={{ borderTop: "1px solid #F0EBE5" }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#8C8882" }}>Data Elements Collected</p>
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
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium"
                    style={{ background: "#EDE8E2", color: "#8C8882", border: "1px dashed #D9D2C9" }}
                  >
                    + Custom Fields
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Effortless Data Tracking ──────────────────────────────────────── */}
        <section className="w-full py-10 md:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl overflow-hidden" style={CARD_STYLE}>
              <div className="grid lg:grid-cols-2 items-stretch">
                {/* Text side */}
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                  <h2
                    className="text-[22px] sm:text-[28px] font-bold leading-[1.2] tracking-tight mb-3"
                    style={{ fontFamily: "var(--font-heading)", color: "#1C1A17" }}
                  >
                    Effortless Data Tracking
                  </h2>
                  <p className="text-base leading-relaxed mb-6" style={{ color: "#595550" }}>
                    AbleSpace uses AI to streamline IEP goal tracking — collect data with a single click, organize it automatically, and ensure nothing slips through the cracks.
                  </p>

                  {/* App store buttons */}
                  <div className="flex items-center gap-3 mb-8 flex-wrap">
                    {["Google Play", "App Store"].map((store) => (
                      <a
                        key={store}
                        href="#"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-105"
                        style={{ background: "#1C1A17", color: "#FFFDFA" }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.7 }}>
                          {store === "Google Play"
                            ? <path d="M3.18 23.76c.3.17.64.24.99.19L15.34 12 3.35.05c-.31-.04-.62.03-.89.19C1.9.67 1.5 1.33 1.5 2.08v19.84c0 .75.4 1.41 1.68 1.84zM16.34 13l3.06 3.06-10.9 6.28 7.84-9.34zm3.97-2.97c.5.3.69.82.69 1.47s-.3 1.11-.69 1.35l-2.48 1.43L14.64 12l2.85-2.85 2.82 1.61zM8.5 12 3.75 22.19l10.14-5.84L8.5 12zM8.5 12l5.39-5.39L3.75 1.81 8.5 12z" />
                            : <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                          }
                        </svg>
                        Get it on {store}
                      </a>
                    ))}
                  </div>

                  {/* Feature bullets */}
                  <div className="flex flex-col gap-5">
                    {[
                      {
                        icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
                        title: "Collect Data with 9+ Data Types",
                        body: "Track IEP goals using Task Analysis, Prompts, Rating scales, and more.",
                      },
                      {
                        icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z",
                        title: "Phases, Labels, and History",
                        body: "Organise goals with visual phases, custom tags, and goal history at your fingertips.",
                      },
                    ].map(({ icon, title, body }) => (
                      <div key={title} className="flex items-start gap-4">
                        <div className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center" style={{ background: "#F2E5D5" }}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d={icon} stroke="#D9614C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-[15px] font-semibold mb-0.5" style={{ color: "#1C1A17" }}>{title}</p>
                          <p className="text-sm leading-relaxed" style={{ color: "#595550" }}>{body}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* App screenshot side */}
                <div className="relative min-h-[320px] lg:min-h-0">
                  <Placeholder label="Mobile App Screenshot" className="h-full min-h-[320px]" />
                </div>
              </div>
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
              Everything you need to know about data collection in AbleSpace.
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

            {/* Bottom CTA pair */}
            <div className="mt-12 flex items-center justify-center gap-3 flex-wrap">
              <Link
                href="#"
                className="flex items-center gap-1.5 px-5 py-[13px] rounded-[var(--radius-lg)] text-base font-semibold hover:brightness-105 transition-all"
                style={{ background: "#D9614C", color: "#FFFBFA", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
              >
                Sign up for free
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link
                href="/schools-districts"
                className="flex items-center gap-1.5 px-5 py-[13px] rounded-[var(--radius-lg)] text-base font-semibold transition-all hover:brightness-[0.97]"
                style={{ background: "#FFFDFA", border: "1px solid #E8E4DF", color: "#595550" }}
              >
                Admins — Learn More
              </Link>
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
