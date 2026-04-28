import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "Rotating Schedules",

  hero: {
    headline: (
      <>
        Manage Your Time with{" "}
        <span style={{ color: "#D9614C" }}>Rotating Schedules</span>
      </>
    ),
    description:
      "AbleSpace makes it easy to manage recurring service days, maintain balance across sessions, and ensure every student receives consistent support — all without manual rescheduling.",
    image: "/assets/features/rotating-schedule/hero-rotating-schedule.avif",
    imageAlt: "AbleSpace rotating schedule creation interface",
  },

  primaryFeature: {
    title: "Recurring Session Management",
    description:
      "Rotating schedules follow recurring day or week cycles, coded for clarity and precision. Assign services or focus areas based on each rotation to keep delivery structured and predictable for every student.",
    image: "/assets/features/rotating-schedule/primary-schedule-calendar.avif",
    testimonial: {
      quote:
        "Managing pull-out schedules across three schools used to take me half a day every month. AbleSpace does it automatically and I haven't had a scheduling conflict since.",
      author: "Deb R.",
      role: "Itinerant Speech-Language Pathologist, Montgomery County Schools",
    },
  },

  featureCards: [
    {
      title: "Keep Everything in Sync",
      description:
        "Save time, reduce scheduling chaos, and ensure seamless coordination across all sessions. Efficient time allocation for multiple students, conflict-free scheduling, and consistent reliable service patterns — all in one place.",
      image: "/assets/features/rotating-schedule/card-calendar-sync.avif",
    },
    {
      title: "Quick Setup, Lasting Structure",
      description:
        "Create and manage rotation cycles in just a few clicks. Add your cycle letters, include school holidays, define start and end dates, and save instantly — your schedule is ready to go.",
      image: "/assets/features/rotating-schedule/card-setup-structure.avif",
    },
  ],

  iconRow: [
    {
      icon: "/concept-4/icons/date-time.svg",
      text: "Ensure every student receives the right level of support, aligned with their IEP and service plan.",
    },
    {
      icon: "/concept-4/icons/services.svg",
      text: "Rotate days and times consistently to support students while preventing provider overload.",
    },
    {
      icon: "/concept-4/icons/task-done-02.svg",
      text: "Reduce manual rescheduling efforts and keep all services accurate, consistent, and on track.",
    },
  ],

  benefits: [
    {
      eyebrow: "Calendar Integration",
      title: (
        <>
          Activate Rotations{" "}
          <span style={{ color: "#D9614C" }}>Directly in Your Calendar</span>
        </>
      ),
      description:
        "Bring your rotating schedule to life inside the AbleSpace Calendar. Enable rotation from calendar preferences, see rotation codes at a glance in your daily view, and let sessions populate automatically using your defined cycles.",
      bullets: [
        "Enable rotation cycles directly from calendar preferences",
        "View rotation codes clearly alongside each session",
        "Sessions scheduled automatically using your rotation cycles",
      ],
      image: "/assets/features/rotating-schedule/benefit-calendar-view.avif",
      imageAlt: "Rotating schedule applied to AbleSpace calendar view",
    },
  ],

  testimonial: {
    quote:
      "With rotating schedules across five buildings, I could never keep everything straight manually. AbleSpace handles the complexity and I just show up and work with students.",
    author: "Marcus T.",
    role: "District Occupational Therapist, Columbus City Schools",
    stars: 5,
  },

  faqs: [
    {
      q: "What rotation patterns does AbleSpace support?",
      a: "AbleSpace supports AB, ABCDE, A2B2C2D2E2, and fully custom rotation cycles. You can define any cadence, assign specific services or subject focus per rotation day, and AbleSpace generates the full year's schedule automatically.",
    },
    {
      q: "How do I set up a rotating schedule?",
      a: "Go to Admin Dashboard → Rotating Schedule, add a new cycle (AB, ABCDE, etc.), include school holidays, define your start and end dates, and save instantly. The schedule is applied across your calendar right away.",
    },
    {
      q: "Can I assign different services to each rotation day?",
      a: "Yes. Each rotation letter (A, B, C, etc.) can be assigned a specific service or subject focus — like Speech on A days or OT on B days — so every student's IEP service plan is followed precisely.",
    },
    {
      q: "What happens when a session is cancelled or missed?",
      a: "AbleSpace logs the missed session, updates the service minute total, and flags the deficit. The system then suggests available make-up slots based on the student's schedule and provider availability.",
    },
    {
      q: "Can I manage schedules across multiple schools or buildings?",
      a: "Yes. Itinerant providers can manage their full caseload across multiple sites in a single AbleSpace account, with each location's schedule clearly organized and accessible.",
    },
  ],

  cta: {
    headline: (
      <>
        Schedules that run
        <br />
        themselves, so{" "}
        <span className="fp-accent">you don&apos;t have to.</span>
      </>
    ),
    subheading:
      "AbleSpace automates every scheduling cycle so students always get their services — and you never miss a session.",
  },
};

export default function RotatingSchedulesPage() {
  return <FeaturePageTemplate config={config} />;
}
