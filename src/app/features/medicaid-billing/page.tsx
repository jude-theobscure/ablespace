import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "Medicaid Billing",

  hero: {
    headline: (
      <>
        Simplify and Streamline{" "}
        <span style={{ color: "#D9614C" }}>Your Medicaid Billing</span>
      </>
    ),
    description:
      "AbleSpace makes Medicaid billing faster, more accurate, and fully compliant. Automatically generate detailed billing notes from recorded sessions — ready to paste into your billing system in one click.",
    image: "/assets/features/medicaid-billing/billing-hero.avif",
    imageAlt: "AbleSpace Medicaid billing dashboard",
  },

  primaryFeature: {
    title: "Turn Sessions into Billable Reports",
    description:
      "AbleSpace pulls session details, CPT codes, and student data together to generate a complete billing note the moment a session is saved. Click Copy Billing and paste it directly into your Medicaid portal — no formatting, no manual entry, no stress.",
    image: "/assets/features/medicaid-billing/session-to-billing.avif",
    testimonial: {
      quote:
        "Our Medicaid reimbursement rate climbed significantly after switching to AbleSpace. The auto-generated notes are accurate and our therapists actually submit them on time.",
      author: "Brian W.",
      role: "Special Education Finance Manager, Tucson USD",
    },
  },

  featureCards: [
    {
      title: "Billing Notes by Student",
      description:
        "Select any student from your caseload, browse their session history, and instantly access ready-to-use billing notes — no searching, no reformatting required.",
      image: "/assets/features/medicaid-billing/billing-by-student.avif",
    },
    {
      title: "Billing Notes by Session",
      description:
        "Pick a specific session, select the student, and generate a billing note tied to that exact event — complete with CPT code, service type, and provider details.",
      image: "/assets/features/medicaid-billing/billing-by-session.avif",
    },
  ],

  benefits: [
    {
      eyebrow: "Bulk processing",
      title: (
        <>
          Bulk Billing{" "}
          <span style={{ color: "#D9614C" }}>Made Effortless</span>
        </>
      ),
      description:
        "Need to process billing for multiple students or sessions at once? Select your students, choose a date range, and filter by provider or service type. Get every session in a single tabular sheet — ready to sign, export as CSV/Excel, or copy in bulk.",
      bullets: [
        "Step 1: Select multiple students",
        "Step 2: Choose your date range",
        "Step 3: Filter by provider, service type, or attendance",
      ],
      image: "/assets/features/medicaid-billing/card-bulk-billing.avif",
      imageAlt: "Bulk billing table with student rows and export options",
    },
  ],

  iconRow: [
    {
      icon: "/concept-4/icons/task-done-02.svg",
      text: "Ensure students receive essential health and therapy services without coverage gaps.",
    },
    {
      icon: "/concept-4/icons/analytics-01.svg",
      text: "Recover Medicaid costs efficiently and strengthen your school's funding.",
    },
    {
      icon: "/concept-4/icons/compliance.svg",
      text: "Support specialist hiring with accurate, audit-ready billing documentation.",
    },
  ],

  testimonial: {
    quote:
      "Billing used to be the task everyone dreaded. With AbleSpace, our therapists generate and submit notes in minutes — and our denial rate has dropped dramatically.",
    author: "Andrea F.",
    role: "School-Based Occupational Therapist, Minneapolis Public Schools",
    stars: 5,
  },

  faqs: [
    {
      q: "How do I get started with Medicaid billing in AbleSpace?",
      a: "Head to the Billing section in the left navigation after logging in. AbleSpace walks you through linking your service records and generating your first billing notes — most providers are fully set up within a single session.",
    },
    {
      q: "Can I share billing records with paraprofessionals and assistants?",
      a: "Yes. AbleSpace uses role-based permissions so you control exactly who can view, edit, or export billing data. You can grant paraprofessionals read-only access to session notes while keeping billing submission restricted to credentialed providers.",
    },
    {
      q: "Can AbleSpace handle billing for multiple students at once?",
      a: "Absolutely. The Bulk Billing tool lets you select any number of students, pick a date range, and generate or export billing notes for all of them in a single workflow — dramatically cutting end-of-month processing time.",
    },
    {
      q: "Is AbleSpace HIPAA compliant, and will you sign a Business Associate Agreement (BAA)?",
      a: "Yes. AbleSpace is fully HIPAA and FERPA compliant, and we sign a Business Associate Agreement with all school and district customers. Your billing data is encrypted in transit and at rest, with role-based access controls throughout.",
    },
  ],

  cta: {
    headline: (
      <>
        Billing that takes
        <br />
        minutes, not{" "}
        <span className="fp-accent">hours.</span>
      </>
    ),
    subheading:
      "AbleSpace generates every billing note from your session data so you can close out the month and get back to your students.",
  },
};

export default function MedicaidBillingPage() {
  return <FeaturePageTemplate config={config} />;
}
