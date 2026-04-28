import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "Reports",

  hero: {
    headline: (
      <>
        Generate Smart,{" "}
        <span style={{ color: "#D9614C" }}>Insightful Reports</span>
      </>
    ),
    description:
      "Create detailed, ready-to-share reports — from attendance to goal progress — in just a few clicks. Get accurate insights, track student growth, and simplify documentation for compliance and audits.",
    image: "/assets/features/reports/hero-reports.avif",
    imageAlt: "AbleSpace reports dashboard",
  },

  primaryFeature: {
    title: "Reports & Documentation",
    description:
      "Get a complete overview of every student's goals, objectives, and progress trends. Monitor progress across goals with visual trends and outcome data, and automatically generate goal-aligned progress notes with structured insights and compliant documentation.",
    image: "/assets/features/reports/primary-goals-report.avif",
    testimonial: {
      quote:
        "I used to spend my Sunday nights building progress reports. Now I click a button on Friday afternoon and they're done. The graphs alone impress every parent.",
      author: "Natalie S.",
      role: "Special Education Teacher, Portland Public Schools",
    },
  },

  featureCards: [
    {
      title: "Individual Session",
      description:
        "The Individual Session Report provides a snapshot of all goals, data, notes, and attendance for that session — neatly organized and printable.",
      image: "/assets/features/reports/card-individual-session-report.avif",
    },
    {
      title: "Student Sessions",
      description:
        "Quickly generate reports showing all sessions a student attended within a selected timeframe. Each report displays session-wise data and service minutes.",
      image: "/assets/features/reports/card-student-session-report.avif",
    },
    {
      title: "Accommodations Report",
      description:
        "Get a full record of accommodations provided to each student across sessions — organized, accurate, and ready to share.",
      image: "/assets/features/reports/card-attendance-report.avif",
    },
    {
      title: "Due Dates",
      description:
        "AbleSpace automatically compiles all IEP due dates and evaluation deadlines into one easy-to-view report so nothing slips through.",
      image: "/assets/features/reports/due-dates-report.avif",
    },
    {
      title: "IEP Snapshot",
      description:
        "Generate a complete IEP summary for selected students including profile details, accommodations, goals, and collaborators.",
      image: "/assets/features/reports/iep-snapshot-report.avif",
    },
    {
      title: "Student Notes",
      description:
        "AbleSpace automatically creates a detailed report of all notes recorded for a student — from progress notes to session comments.",
      image: "/assets/features/reports/student-notes-report.avif",
    },
  ],

  iconRow: [
    {
      icon: "/concept-4/icons/reports.svg",
      text: "Generate clear documentation to verify correct and compliant service delivery.",
    },
    {
      icon: "/concept-4/icons/analytics-01.svg",
      text: "Maintain accurate records for attendance, goals, and all delivered services.",
    },
    {
      icon: "/concept-4/icons/task-done-02.svg",
      text: "Ensure students receive required IEP minutes while quickly identifying service gaps.",
    },
  ],

  benefits: [
    {
      eyebrow: "Attendance",
      title: (
        <>
          Attendance Reports for{" "}
          <span style={{ color: "#D9614C" }}>Every Time Range</span>
        </>
      ),
      description:
        "Generate attendance reports for any time range to view session attendance, service minutes, and accommodations. Share accurate records so teams and families stay aligned on student participation.",
      bullets: [
        "Team and family transparency — share records so everyone stays aligned",
        "Ensure students receive required IEP minutes and supports",
        "Quickly identify and address missed sessions",
      ],
      image: "/assets/features/reports/attendance-report.avif",
      imageAlt: "Attendance report showing present and absent sessions",
    },
    {
      eyebrow: "Data Collection",
      title: (
        <>
          Ready-to-Use{" "}
          <span style={{ color: "#D9614C" }}>Data Collection Sheets</span>
        </>
      ),
      description:
        "Generate ready-to-use data collection sheets customized by student and goal type. Each sheet includes goals, objectives, and data entry sections — making it easy to collect data during in-person or remote sessions.",
      bullets: [
        "Customized by student and goal type automatically",
        "Includes goals, objectives, and structured data entry sections",
        "Download or print sheets instantly for smooth, organized data collection",
      ],
      image: "/assets/features/reports/benefit-data-collection.avif",
      imageAlt: "Data collection sheet generated by AbleSpace",
    },
    {
      eyebrow: "Service Time",
      title: (
        <>
          Track and Verify{" "}
          <span style={{ color: "#D9614C" }}>Service Delivery</span>
        </>
      ),
      description:
        "Easily generate reports that summarize service time, attendance, and session duration for each student. Use filters to view by provider, service type, or attendance status.",
      bullets: [
        "Track total and remaining service minutes for each student",
        "Filter by provider, service type, or attendance status",
        "Download, sign, or share reports to verify compliance and delivery accuracy",
      ],
      image: "/assets/features/reports/service-time-report.avif",
      imageAlt: "Service time report with student minutes",
    },
  ],

  testimonial: {
    quote:
      "Our IEP meetings have completely changed since we started using AbleSpace reports. Parents understand their child's progress visually and the conversations are so much more productive.",
    author: "Kevin L.",
    role: "School Psychologist, San Diego USD",
    stars: 5,
  },

  faqs: [
    {
      q: "What types of reports can I generate in AbleSpace?",
      a: "AbleSpace generates Goals Reports, Attendance Reports, Individual Session Reports, Accommodations Reports, IEP Snapshots, Student Notes, Due Date reports, Data Collection Sheets, and Service Time reports — all for any date range you specify.",
    },
    {
      q: "Can I generate reports for multiple students at the same time?",
      a: "Yes. AbleSpace can generate large reports in the background across your entire caseload. Each student gets their own report and all are available to export or share once ready.",
    },
    {
      q: "How do I share reports with parents or administrators?",
      a: "Reports can be downloaded, printed, or shared directly from AbleSpace. You can also attach reports to a student's profile for future reference and audit purposes.",
    },
    {
      q: "Can AbleSpace auto-generate progress notes?",
      a: "Yes. AbleSpace uses AI to automatically generate goal-aligned progress notes with structured insights and compliant documentation — saving you significant time after each session.",
    },
    {
      q: "Are reports formatted to meet IEP documentation standards?",
      a: "AbleSpace report templates are designed to meet common state and federal documentation requirements. Filters for provider, service type, and attendance status make compliance verification straightforward.",
    },
  ],

  cta: {
    headline: (
      <>
        Reports in seconds,
        <br />
        not{" "}
        <span className="fp-accent">Sunday nights.</span>
      </>
    ),
    subheading:
      "AbleSpace generates every report from your existing session data — professional, accurate, and ready to share.",
  },
};

export default function ReportsPage() {
  return <FeaturePageTemplate config={config} />;
}
