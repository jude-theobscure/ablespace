import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "Accommodations",

  hero: {
    headline: (
      <>
        Accommodations Made{" "}
        <span style={{ color: "#D9614C" }}>Effortless</span>
      </>
    ),
    description:
      "Support every student's unique needs with simple, reliable accommodation tracking.",
    image: "/assets/features/accommodations/accommodations-hero.avif",
    imageAlt: "AbleSpace accommodations tracking dashboard",
  },

  benefits: [
    {
      eyebrow: "Effortless logging",
      title: (
        <>
          Document accommodations{" "}
          <span style={{ color: "#D9614C" }}>in seconds</span>
        </>
      ),
      description:
        "Log accommodations for multiple students at once — recording session name, date, time, and specific support provided, all in one place.",
      bullets: [
        "Document and update student accommodations in seconds to support audit-ready records",
        "Maintain a centralized, compliant accommodation log accessible to authorized teams",
      ],
      image: "/assets/features/accommodations/accommodations-logging-detail.avif",
      imageAlt: "Accommodation logging session with student list and accommodation options",
    },
    {
      eyebrow: "Audit-ready reports",
      title: (
        <>
          Monitor implementation{" "}
          <span style={{ color: "#D9614C" }}>over time</span>
        </>
      ),
      description:
        "Generate detailed reports and graphs to monitor how accommodations are implemented over time and ensure compliance with IEP goals.",
      bullets: [
        "Produce clear, exportable reports showing accommodation delivery and usage",
        "Monitor implementation trends over time to support compliance and accountability",
      ],
      image: "/assets/features/accommodations/accommodations-reports-detail.avif",
      imageAlt: "Accommodation compliance report with usage charts and student breakdown",
    },
    {
      eyebrow: "IEP sync",
      title: (
        <>
          Sync directly from{" "}
          <span style={{ color: "#D9614C" }}>your IEP system</span>
        </>
      ),
      description:
        "Sync directly from your IEP system or upload files to instantly populate student accommodations — no retyping or duplicate entries required.",
      bullets: [
        "Automatically sync accommodations from your IEP platform to eliminate manual entry",
        "Ensure real-time data accuracy to support compliance, reporting, and reviews",
      ],
      image: "/assets/features/accommodations/accommodations-iep-sync-detail.avif",
      imageAlt: "IEP document upload screen with auto-populated accommodation list",
    },
  ],

  testimonial: {
    quote:
      "Our compliance rate jumped after we switched to AbleSpace. The accommodation logs are so easy to maintain that our staff actually keeps them up to date.",
    author: "Sandra K.",
    role: "Director of Special Education, Denver USD",
    stars: 5,
  },

  faqs: [
    {
      q: "Where can I learn how to use AbleSpace?",
      a: "AbleSpace offers a full library of tutorials, courses, and help documentation. Visit the Tutorials section from the main navigation to get step-by-step walkthroughs for every feature.",
    },
    {
      q: "Can I share data with my paraprofessionals and assistants?",
      a: "Yes. AbleSpace supports role-based access so you can give paraprofessionals and assistants the exact level of access they need — view, edit, or log data — while keeping sensitive records protected.",
    },
    {
      q: "Can you track data for multiple students simultaneously?",
      a: "Absolutely. AbleSpace lets you log accommodations for multiple students in a single session, making it fast and efficient whether you're working one-on-one or in a group setting.",
    },
    {
      q: "Is AbleSpace HIPAA compliant? Will you sign a Business Associate Agreement (BAA)?",
      a: "Yes. AbleSpace is fully HIPAA and FERPA compliant, and we are happy to sign a Business Associate Agreement (BAA) for qualifying organizations. Contact us to get started.",
    },
  ],

  cta: {
    headline: (
      <>
        Every student&apos;s needs,{" "}
        <br />
        documented without{" "}
        <span className="fp-accent">the chaos.</span>
      </>
    ),
    subheading:
      "AbleSpace makes accommodation tracking so easy your team will actually do it — every session, every student.",
  },
};

export default function AccommodationsPage() {
  return <FeaturePageTemplate config={config} />;
}
