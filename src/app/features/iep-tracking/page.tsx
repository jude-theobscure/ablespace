import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "IEP Tracking",

  hero: {
    headline: (
      <>
        Effortless{" "}
        <span style={{ color: "#D9614C" }}>IEP goal tracking</span>
        <br />
        for every student
      </>
    ),
    description:
      "Capture session data in seconds, automatically track progress toward every IEP goal, and generate compliance-ready reports — without the Sunday-night paperwork.",
    image: "/concept-4/screenshots/data-collection.png",
    imageAlt: "AbleSpace IEP tracking dashboard",
  },

  primaryFeature: {
    title: "One-click data collection",
    description:
      "AbleSpace uses AI to streamline IEP goal tracking — collect data with a single tap, organise it automatically, and ensure nothing slips through the cracks.",
    image: "/concept-4/screenshots/data-collection.png",
    testimonial: {
      quote:
        "It's so intuitive. I save hours every week, and nothing slips through the cracks anymore. This tool was clearly built with teachers in mind.",
      author: "Jane Doe",
      role: "Special Education Teacher, Austin ISD",
    },
  },

  featureCards: [
    {
      title: "Rubrics and 8+ Goal Data Types",
      description:
        "Frequency, duration, accuracy, task analysis and more — every IEP goal type is supported out of the box.",
      image: "/concept-4/features/data-types.png",
    },
    {
      title: "Reports and Graphs",
      description:
        "Generate session reports and progress summaries with detailed IEP tracking built right in.",
      image: "/concept-4/features/reports-graphs.png",
    },
  ],

  iconRow: [
    {
      icon: "/concept-4/icons/task-done-02.svg",
      text: "Generate clear documentation to verify correct and compliant service delivery.",
    },
    {
      icon: "/concept-4/icons/date-time.svg",
      text: "Maintain accurate records for attendance, goals, and all delivered services.",
    },
    {
      icon: "/concept-4/icons/analytics-01.svg",
      text: "Ensure students receive required IEP minutes while quickly identifying service gaps.",
    },
  ],

  benefits: [
    {
      eyebrow: "Real-time progress",
      title: (
        <>
          See every student&apos;s progress{" "}
          <span style={{ color: "#D9614C" }}>at a glance</span>
        </>
      ),
      description:
        "A live dashboard shows where each student stands on every goal. No more digging through spreadsheets before an IEP meeting — the data is always up to date.",
      bullets: [
        "Colour-coded progress indicators for quick status checks",
        "Filter by student, goal area, or service provider",
        "Trend lines that reveal acceleration and regression early",
      ],
      image: "/concept-4/screenshots/data-collection.png",
      imageAlt: "Student progress dashboard",
    },
    {
      eyebrow: "AI-powered documentation",
      title: (
        <>
          Write IEP goals in{" "}
          <span style={{ color: "#D9614C" }}>minutes, not hours</span>
        </>
      ),
      description:
        "AbleSpace AI drafts SMART IEP goals based on the student's current performance data. Review, tweak, and approve — no blank-page dread.",
      bullets: [
        "Evidence-based goal suggestions grounded in session history",
        "Supports all disability categories and service types",
        "One-click export to your district's preferred format",
      ],
      image: "/concept-4/screenshots/ablespace-ai.png",
      imageAlt: "AI goal writing interface",
    },
  ],

  testimonial: {
    quote:
      "The AI goal writing feature alone is worth it. What used to take 45 minutes per student now takes 3. My IEP meetings have never been smoother.",
    author: "Derek W.",
    role: "Special Education Teacher, Austin ISD",
    stars: 5,
  },

  faqs: [
    {
      q: "Which IEP goal data types does AbleSpace support?",
      a: "AbleSpace supports frequency, duration, accuracy, task analysis, trials, rubric scoring, and more — covering every common IEP data-collection method so you never need a workaround.",
    },
    {
      q: "Can I track multiple students at the same time during a group session?",
      a: "Yes. Group session mode lets you collect data for up to 10 students simultaneously. Data is automatically sorted per student and per goal the moment the session ends.",
    },
    {
      q: "How does AbleSpace help with compliance audits?",
      a: "Every data point is timestamped, signed, and stored in an audit trail. When a compliance review comes around, you can export a full session history in seconds — no scrambling required.",
    },
    {
      q: "Does AbleSpace integrate with my district's SIS or IEP platform?",
      a: "AbleSpace connects with the most widely used IEP platforms. If your platform isn't on the list, our CSV and PDF exports cover every audit and IEP meeting scenario.",
    },
    {
      q: "Is AbleSpace HIPAA and FERPA compliant?",
      a: "Absolutely. AbleSpace is HIPAA-compliant, FERPA-compliant, and ISO 27001 certified. All data is encrypted at rest and in transit. We undergo independent security audits annually.",
    },
  ],

  cta: {
    headline: (
      <>
        Stop tracking goals
        <br />
        on{" "}
        <span className="fp-accent">sticky notes.</span>
      </>
    ),
    subheading:
      "AbleSpace keeps every IEP goal, session note, and progress report in one place — so you can focus on teaching.",
  },
};

export default function IEPTrackingPage() {
  return <FeaturePageTemplate config={config} />;
}
