import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "Collaboration",

  hero: {
    headline: (
      <>
        Seamless teamwork across{" "}
        <span style={{ color: "#D9614C" }}>your entire support team</span>
      </>
    ),
    description:
      "AbleSpace makes coordination effortless for providers, therapists, teachers, and administrators — all within one secure, connected dashboard. Share students, notes, and reports in real-time while staying fully HIPAA-compliant.",
    image: "/assets/features/collaboration/collaboration-hero-dashboard.avif",
    imageAlt: "AbleSpace collaboration dashboard showing session notes from multiple providers",
  },

  primaryFeature: {
    title: "Secure & Centralized Team Operations",
    description:
      "Assign collaborators to every student — teachers, therapists, or assistants — so the whole team stays aligned on goals, progress, and accommodations. Share student profiles and session data with confidence, backed by privacy controls that keep communication seamless.",
    image: "/assets/features/collaboration/shared-access-teams.avif",
    testimonial: {
      quote:
        "Our OTs, SLPs, and classroom teachers are finally working from the same data. Coordination has never been this organized.",
      author: "Priya M.",
      role: "Special Education Team Lead, Seattle School District",
    },
  },

  featureCards: [
    {
      title: "Shared Reports",
      description:
        "Generate attendance, goal, and billing reports that the whole team can co-review and sign digitally — no back-and-forth emails or printed signature pages.",
      image: "/assets/features/collaboration/shared-reports.avif",
    },
    {
      title: "Role-Based Permissions",
      description:
        "Assistants can handle scheduling, data entry, and note-taking while remaining restricted from sensitive clinical information — keeping student privacy intact at every level.",
      image: "/assets/features/collaboration/role-based-permissions.avif",
    },
  ],

  iconRow: [
    {
      icon: "/concept-4/icons/services.svg",
      text: "Create, prioritize, and manage team access rules to keep compliance accurate across every caseload.",
    },
    {
      icon: "/concept-4/icons/date-time.svg",
      text: "Instantly surface compliance gaps with automated checks so nothing falls through the cracks.",
    },
    {
      icon: "/concept-4/icons/task-done-02.svg",
      text: "Share results and documentation with collaborators effortlessly for tighter, faster teamwork.",
    },
  ],

  benefits: [
    {
      eyebrow: "Real-time updates",
      title: (
        <>
          Live data and notes,{" "}
          <span style={{ color: "#D9614C" }}>visible to everyone instantly</span>
        </>
      ),
      description:
        "As data is collected during sessions, every assigned collaborator sees it immediately. Review notes, add comments, or refine them with AbleSpace AI — keeping documentation consistent and collaborative across the board.",
      bullets: [
        "Instant sync so no collaborator is ever working from stale data",
        "AbleSpace AI suggestions help sharpen session notes in seconds",
        "Comments and edits are tracked, so the full picture is always clear",
      ],
      image: "/assets/features/collaboration/team-overview.avif",
      imageAlt: "Session data panel showing 88% accuracy and an AI-enhanced note",
    },
    {
      eyebrow: "Team overview",
      title: (
        <>
          Manage your whole team{" "}
          <span style={{ color: "#D9614C" }}>from one dashboard</span>
        </>
      ),
      description:
        "The Collaborators Dashboard gives you a complete view of your team — names, roles, assigned students, and access status. Assign students, adjust permissions, and onboard new collaborators without ever leaving your workspace.",
      bullets: [
        "See every collaborator's role and access level at a glance",
        "Invite new team members and assign students in one step",
        "Pending invitations are tracked so no one slips through",
      ],
      image: "/assets/features/collaboration/team-overview.avif",
      imageAlt: "Collaborators dashboard listing team members with their roles and student assignments",
    },
    {
      eyebrow: "Effortless data tracking",
      title: (
        <>
          Collect, organize, and track{" "}
          <span style={{ color: "#D9614C" }}>IEP goals with one click</span>
        </>
      ),
      description:
        "AbleSpace uses AI to streamline goal tracking — collect session data in a single tap, organize it automatically, and make sure nothing slips through the cracks across your entire caseload.",
      bullets: [
        "9+ data types including Task Analysis, Prompts, and Rating Scales",
        "Visual phases and custom labels keep goals organized at a glance",
        "Full goal history so every milestone and change is on record",
      ],
      image: "/assets/features/collaboration/effortless-data-tracking.avif",
      imageAlt: "Mobile app showing IEP goal data collection with chart and data type selector",
    },
  ],

  testimonial: {
    quote:
      "Miscommunication between our therapists and teachers dropped dramatically after we started using AbleSpace. Everyone has the same information at the same time — it's changed how we work.",
    author: "James R.",
    role: "Special Education Director, Houston ISD",
    stars: 5,
  },

  faqs: [
    {
      q: "Where can I learn how to use AbleSpace?",
      a: "AbleSpace has a full library of tutorials, courses, and help articles available from the Resources menu. You can also book a live onboarding session with our support team.",
    },
    {
      q: "Can I share data with my paraprofessionals and assistants?",
      a: "Yes. You can invite paraprofessionals and assistants as collaborators with a restricted role. They can contribute to scheduling, data entry, and note-taking while sensitive information stays appropriately limited.",
    },
    {
      q: "Can you track data for multiple students simultaneously?",
      a: "Absolutely. AbleSpace is designed for multi-student caseloads — you can run sessions for several students at once and each student's data stays clearly separated and attributed.",
    },
    {
      q: "Is AbleSpace HIPAA compliant? Will you sign a Business Associate Agreement (BAA)?",
      a: "Yes on both counts. AbleSpace is fully HIPAA and FERPA compliant, with data encrypted in transit and at rest. We are happy to sign a BAA — contact our team to get the process started.",
    },
  ],

  cta: {
    headline: (
      <>
        Your team, finally
        <br />
        on the{" "}
        <span className="fp-accent">same page.</span>
      </>
    ),
    subheading:
      "AbleSpace brings every provider together around shared data so students get consistent, coordinated support.",
  },
};

export default function CollaborationPage() {
  return <FeaturePageTemplate config={config} />;
}
