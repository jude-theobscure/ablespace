import FeaturePageTemplate, { FeaturePageConfig } from "@/components/FeaturePageTemplate";

const config: FeaturePageConfig = {
  featureName: "10+ Data Types",

  hero: {
    headline: (
      <>
        IEP-Ready Data Types{" "}
        <span style={{ color: "#D9614C" }}>for Progress Tracking</span>
      </>
    ),
    description:
      "Every goal is unique — AbleSpace lets you track it your way with flexible, customizable data types built for IEP accuracy.",
    image: "/assets/features/data-types/data-types-hero.avif",
    imageAlt: "AbleSpace data types interface showing goal tracking options",
  },

  primaryFeature: {
    title: "Built for Real IEP Progress Tracking",
    description:
      "Each data type is designed to fit different goal measurement styles so you can track progress the way your student learns best.",
    image: "/assets/features/data-types/primary-feature.avif",
    testimonial: {
      quote:
        "I work with students across such different goal areas. Having the right data type for each goal makes my documentation actually reflect what's happening in sessions.",
      author: "Lisa C.",
      role: "Speech-Language Pathologist, Atlanta Public Schools",
    },
  },

  featureCards: [
    {
      title: "Accuracy",
      description:
        "Track goals involving correct vs. incorrect responses. Record total attempts, accuracy percentages, and error patterns for clear, objective progress insights.",
      image: "/assets/features/data-types/accuracy.avif",
    },
    {
      title: "Prompting Levels",
      description:
        "Measure how much support a student needs for each skill or response. Choose from customizable prompt hierarchies or multiple-choice options.",
      image: "/assets/features/data-types/prompting-levels.avif",
    },
    {
      title: "Task Analysis",
      description:
        "Break complex skills into sequential steps and record mastery independently for each component of the task.",
      image: "/assets/features/data-types/task-analysis.avif",
    },
    {
      title: "Task with Prompts",
      description:
        "Combine task analysis with prompting levels to track both step completion and the level of assistance provided at each stage.",
      image: "/assets/features/data-types/task-with-prompts.avif",
    },
    {
      title: "Rating Scale",
      description:
        "Use numeric or labeled scales to measure consistency, quality, or frequency of a behavior across sessions over time.",
      image: "/assets/features/data-types/rating-scale.avif",
    },
    {
      title: "Frequency",
      description:
        "Count how often a specific behavior or skill occurs within a session or defined time period with a single tap.",
      image: "/assets/features/data-types/frequency.avif",
    },
    {
      title: "Duration",
      description:
        "Record exactly how long a student engages in an activity or displays a target behavior during a session.",
      image: "/assets/features/data-types/duration.avif",
    },
    {
      title: "Opportunity",
      description:
        "Track total opportunities presented alongside correct responses and errors for any repeatable skill or structured activity.",
      image: "/assets/features/data-types/opportunity.avif",
    },
    {
      title: "Anecdotal",
      description:
        "Document rich qualitative observations and session notes for goals where narrative context matters most.",
      image: "/assets/features/data-types/anecdotal.avif",
    },
    {
      title: "Rubrics",
      description:
        "Rate student performance using custom rubric criteria and descriptors for goals that require multi-dimensional evaluation.",
      image: "/assets/features/data-types/rubrics.avif",
    },
  ],

  iconRow: [
    {
      icon: "/concept-4/icons/analytics-01.svg",
      text: "Collect accurate data with 9+ built-in data types — no workarounds, no approximations.",
    },
    {
      icon: "/concept-4/icons/iep-tracking.svg",
      text: "Organize goals visually with phases, custom labels, and full goal history at a glance.",
    },
    {
      icon: "/concept-4/icons/reports.svg",
      text: "Access complete session records instantly for IEP meetings, reports, and compliance reviews.",
    },
  ],

  benefits: [
    {
      eyebrow: "AI-Powered Suggestions",
      title: (
        <>
          Let AI suggest the{" "}
          <span style={{ color: "#D9614C" }}>right tracking method</span>
        </>
      ),
      description:
        "AbleSpace AI reads your goal description and recommends the most appropriate data type — so you spend less time on setup and more time where it matters.",
      bullets: [
        "Paste your goal and get an instant data type recommendation",
        "Review suggested templates before applying them to any goal",
        "Save hours of planning across dozens of student goals each week",
      ],
      image: "/assets/features/data-types/ai-suggest.avif",
      imageAlt: "AbleSpace AI suggesting a data tracking method for an IEP goal",
    },
    {
      eyebrow: "Custom Data Types",
      title: (
        <>
          Build goals{" "}
          <span style={{ color: "#D9614C" }}>your way</span>
        </>
      ),
      description:
        "Custom goals let you combine multiple data fields and create tailored tracking solutions that match exactly how you measure student progress.",
      bullets: [
        "Mix and match data types into a single unified goal",
        "Add calculated fields for complex or composite scoring",
        "Keep everything structured and easy to review across sessions",
      ],
      image: "/assets/features/data-types/custom-goal.avif",
      imageAlt: "Custom goal builder with combined data type fields",
    },
  ],

  testimonial: {
    quote:
      "The prompting level tracker alone changed how I write my session notes. I finally have objective data to back up every clinical decision I make.",
    author: "Tom B.",
    role: "Board Certified Behavior Analyst, Phoenix USD",
    stars: 5,
  },

  faqs: [
    {
      q: "Which data collection methods does AbleSpace support?",
      a: "AbleSpace supports accuracy, prompting levels, task analysis, task with prompts, rating scales, frequency, duration, opportunity, anecdotal notes, rubrics, and custom goals — covering every common IEP and behavior data method.",
    },
    {
      q: "Can I use different data types for different goals on the same student?",
      a: "Yes. Each goal on a student's profile uses its own data type. One goal might use accuracy while another uses a 5-step task analysis — AbleSpace handles both simultaneously without any conflicts.",
    },
    {
      q: "Can I change the data type for a goal after I've already collected data?",
      a: "You can update the data type going forward without losing historical data. AbleSpace preserves all previous entries and clearly marks the transition point in the student's record.",
    },
    {
      q: "How does the AI data type suggestion work?",
      a: "When you enter or paste a goal description, AbleSpace AI analyzes the language and structure of the goal and recommends the most appropriate data type. You can review the suggestion and apply it with one click or choose a different method.",
    },
    {
      q: "What are custom goals and when should I use them?",
      a: "Custom goals let you combine multiple data fields into a single tracking template. They are ideal for complex or program-specific goals that don't fit neatly into a single standard data type.",
    },
    {
      q: "Are custom rating scales and rubrics available?",
      a: "Yes. You can create custom rubric criteria, descriptors, and scoring scales that match your district's documentation requirements or your program's specific measurement approach.",
    },
  ],

  cta: {
    headline: (
      <>
        Track every goal
        <br />
        exactly{" "}
        <span className="fp-accent">as it was written.</span>
      </>
    ),
    subheading:
      "Stop forcing goals into the wrong format. AbleSpace gives every goal the data type it deserves.",
  },
};

export default function DataTypesPage() {
  return <FeaturePageTemplate config={config} />;
}
