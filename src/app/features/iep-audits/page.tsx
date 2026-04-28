import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "IEP Audits",

  hero: {
    headline: (
      <>
        Smart, Automated{" "}
        <span style={{ color: "#D9614C" }}>Oversight</span>
      </>
    ),
    description:
      "Monitor and evaluate IEPs with AI-powered insights to ensure compliance, identify gaps, and improve student outcomes.",
    image: "/assets/features/iep-audit/iep-audit-hero.avif",
    imageAlt: "AbleSpace IEP audit dashboard",
  },

  primaryFeature: {
    title: "Tailored Compliance for Your Workflow",
    description:
      "Easily add, edit, and prioritize custom audit rules to match your school or district's unique requirements.",
    image: "/assets/features/iep-audit/iep-audit-rules.avif",
    testimonial: {
      quote:
        "We went from manually reviewing 200 IEPs before every audit to getting an automated report in minutes. The time savings alone justified the switch.",
      author: "Rachel H.",
      role: "Special Education Compliance Officer, Dallas ISD",
    },
  },

  iconRow: [
    {
      icon: "/concept-4/icons/compliance.svg",
      text: "Create, edit, and prioritize audit rules to ensure compliance accuracy.",
    },
    {
      icon: "/concept-4/icons/analytics-01.svg",
      text: "Instantly verify IEPs with automated compliance analysis.",
    },
    {
      icon: "/concept-4/icons/task-done-02.svg",
      text: "Share audit results effortlessly for better collaboration.",
    },
  ],

  benefits: [
    {
      eyebrow: "Instant detection",
      title: (
        <>
          Issues flagged{" "}
          <span style={{ color: "#D9614C" }}>before they escalate</span>
        </>
      ),
      description:
        "AI identifies potential compliance issues within IEPs — from missing details to misaligned goals — and flags them for review.",
      bullets: [
        "Automated issue detection across all active IEPs",
        "Review statuses: Yes, No, Maybe, N/A",
        "Conduct quick, clear compliance reviews",
      ],
      image: "/assets/features/iep-audit/iep-audit-detection.avif",
      imageAlt: "AI-powered IEP issue detection",
    },
    {
      eyebrow: "Shareable reports",
      title: (
        <>
          Reports that work{" "}
          <span style={{ color: "#D9614C" }}>for everyone</span>
        </>
      ),
      description:
        "Turn audit results into detailed, shareable reports instantly — complete with insights and action points.",
      bullets: [
        "Generate professional PDF audit reports",
        "Track IEP goals using Task Analysis, Prompts, Rating scales, and more",
        "Share with providers or administrators seamlessly",
        "Organise goals with Visual Phases, Custom Tags, and Goal History",
      ],
      image: "/assets/features/iep-audit/iep-audit-reports.avif",
      imageAlt: "IEP audit report generation",
    },
  ],

  testimonial: {
    quote:
      "AbleSpace caught 34 IEP compliance issues before our state audit that we would have missed entirely. That audit result could have cost our district significantly.",
    author: "Carlos M.",
    role: "Director of Student Services, Sacramento CUSD",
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
      a: "Absolutely. AbleSpace lets you run audits and log data for multiple students at once, making it fast and efficient whether you're managing a single classroom or an entire district.",
    },
    {
      q: "Is AbleSpace HIPAA compliant? Will you sign a Business Associate Agreement (BAA)?",
      a: "Yes. AbleSpace is fully HIPAA and FERPA compliant, and we are happy to sign a Business Associate Agreement (BAA) for qualifying organizations. Contact us to get started.",
    },
    {
      q: "Can I customize which compliance rules AbleSpace checks?",
      a: "Yes. The rule engine is fully configurable. You can define required fields, service minute thresholds, annual review deadlines, signature requirements, and any other criteria specific to your district or state.",
    },
  ],

  cta: {
    headline: (
      <>
        Compliance without{" "}
        <br className="hidden sm:block" />
        the{" "}
        <span className="fp-accent">last-minute panic.</span>
      </>
    ),
    subheading:
      "AbleSpace catches compliance gaps automatically so your team is always audit-ready — not audit-anxious.",
  },
};

export default function IEPAuditsPage() {
  return <FeaturePageTemplate config={config} />;
}
