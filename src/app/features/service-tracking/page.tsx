import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "Service Tracking",

  hero: {
    headline: (
      <>
        Track Every Minute{" "}
        <span style={{ color: "#D9614C" }}>Students Receive</span>
      </>
    ),
    description:
      "With IEP-aligned tracking, every student's service minutes are easily monitored to ensure IEP goals are met.",
    image: "/assets/features/service-time/service-time-hero.png",
    imageAlt: "AbleSpace service tracking dashboard",
  },

  primaryFeature: {
    title: "Ensure every student is supported",
    description:
      "Quickly log who's present or absent, track their participation over time, and make sure each student receives the sessions they need to achieve their IEP goals.",
    image: "/assets/features/service-time/attendance.png",
    testimonial: {
      quote:
        "Tracking service minutes used to fall through the cracks. AbleSpace makes it automatic — I always know exactly what's been delivered.",
      author: "Priya Desai",
      role: "Physical Therapist",
    },
  },

  featureCards: [
    {
      title: "Service Minutes",
      description:
        "Auto track service time with smart adjustments for attendance. Customize service types and get instant reports — effortless accuracy.",
      image: "/assets/features/service-time/service-minutes.png",
    },
    {
      title: "Service Type",
      description:
        "Get 20+ auto generated graphs with filters and custom views. Beautiful reports, ready for your next IEP meeting — no extra work.",
      image: "/assets/features/service-time/service-type.png",
    },
  ],

  iconRow: [
    {
      icon: "/concept-4/icons/date-time.svg",
      text: "Save hours every week with automated attendance and service tracking.",
    },
    {
      icon: "/concept-4/icons/task-done-02.svg",
      text: "Maintain full visibility into every IEP session and service delivered.",
    },
    {
      icon: "/concept-4/icons/analytics-01.svg",
      text: "Generate detailed reports instantly for meetings, audits, and compliance.",
    },
  ],

  benefits: [
    {
      eyebrow: "Reports",
      title: (
        <>
          Instant reports,{" "}
          <span style={{ color: "#D9614C" }}>zero extra work</span>
        </>
      ),
      description:
        "Generate instant reports and visual insights on attendance, services, and delivery to stay IEP compliant and data driven.",
      bullets: [
        "Service Time Visibility — generate clear reports showing total service minutes delivered per student",
        "Goal Aligned Service Tracking — align service time with student goals to support progress monitoring",
        "Stay IEP compliant with automatically generated audit-ready records",
      ],
      image: "/assets/features/service-time/reports.png",
      imageAlt: "Service time reports screen",
    },
  ],

  testimonial: {
    quote:
      "AbleSpace's automated service tracking means I never have to wonder whether a student got their required minutes. The reports are ready before I even ask.",
    author: "Emily Carter",
    role: "Occupational Therapist",
    stars: 5,
  },

  faqs: [
    {
      q: "Where can I learn how to use AbleSpace?",
      a: "AbleSpace offers a comprehensive Help Center with step-by-step tutorials, video walkthroughs, and live webinars. You can also access in-app guidance and reach our support team directly from your dashboard.",
    },
    {
      q: "Can I share data with my paraprofessionals and assistants?",
      a: "Yes. AbleSpace supports role-based access for paraprofessionals and assistants. You control exactly what data they can view and edit, keeping student records secure while enabling effective team collaboration.",
    },
    {
      q: "Can you track data for multiple students simultaneously?",
      a: "Absolutely. AbleSpace is designed for real-world caseloads. You can switch between students seamlessly during a session, or use group session mode to log data for multiple students at once.",
    },
    {
      q: "Is AbleSpace HIPAA compliant? Will you sign a Business Associate Agreement (BAA)?",
      a: "Yes, AbleSpace is fully HIPAA and FERPA compliant. We will sign a Business Associate Agreement (BAA) with qualifying organisations. Our platform uses enterprise-grade encryption and access controls to protect all student health and education records.",
    },
  ],

  cta: {
    headline: (
      <>
        Every minute matters.
        <br />
        Stop letting them{" "}
        <span className="fp-accent">slip through.</span>
      </>
    ),
    subheading:
      "AbleSpace tracks every service minute automatically so nothing falls through the cracks.",
  },
};

export default function ServiceTrackingPage() {
  return <FeaturePageTemplate config={config} />;
}
