
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Video,
  LayoutDashboard,
  SlidersHorizontal,
  BarChart3,
  ShieldCheck,
  Compass,
  Target,
  ChartNoAxesCombined,
  CircleHelp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "GoalSense Academy | Football Prediction Platform Tutorials & Guides",
  description:
    "Learn how to use GoalSense with practical tutorials and video guides. Explore the football prediction generator, match analyser, statistics, platform features and more.",
  keywords: [
    "GoalSense Academy",
    "GoalSense tutorial",
    "how to use GoalSense",
    "GoalSense video guide",
    "football prediction platform tutorial",
    "football prediction app guide",
    "football match analyser tutorial",
    "football statistics guide",
    "football prediction tools explained",
    "GoalSense features",
  ],
  alternates: {
    canonical: "https://goalsense.live/insights/academy",
  },
  openGraph: {
    title: "GoalSense Academy | Tutorials & Learning Guides",
    description:
      "Discover how GoalSense works through practical platform tutorials, football analysis guides and video walkthroughs.",
    url: "https://goalsense.live/insights/academy",
    siteName: "GoalSense",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GoalSense Academy | Tutorials & Learning Guides",
    description:
      "Learn how to use GoalSense through practical tutorials, video guides and feature explanations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const learningTopics = [
  {
    number: "01",
    icon: Compass,
    title: "Getting Started With GoalSense",
    description:
      "Discover what GoalSense offers, how the platform is organised and where to begin when visiting for the first time.",
    tag: "BEGINNER GUIDE",
  },
  {
    number: "02",
    icon: LayoutDashboard,
    title: "Understanding the GoalSense Interface",
    description:
      "Explore the platform layout and learn where to find the prediction generator, match information and other features.",
    tag: "PLATFORM NAVIGATION",
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    title: "Exploring GoalSense Features",
    description:
      "Understand the available platform tools, prediction settings, filters and options for exploring football information.",
    tag: "FEATURE TUTORIALS",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Understanding Football Statistics and Results",
    description:
      "Learn how to read historical results, team form, goal statistics and the information displayed in football analysis.",
    tag: "FOOTBALL DATA",
  },
];

const faqs = [
  {
    question: "What is GoalSense Academy?",
    answer:
      "GoalSense Academy is the learning section of GoalSense. It provides platform explanations, educational resources and video walkthroughs to help visitors understand the website and its features.",
  },
  {
    question: "How do I learn how to use GoalSense?",
    answer:
      "Start with the beginner learning topics on this page, then visit the GoalSense Video Vault for available platform walkthroughs and feature demonstrations.",
  },
  {
    question: "Does GoalSense have video tutorials?",
    answer:
      "Yes. The GoalSense Video Vault provides video guides and walkthroughs designed to help users become familiar with the platform.",
  },
  {
    question: "Can beginners use GoalSense?",
    answer:
      "The Academy is designed to help both first-time visitors and existing users understand the platform. Beginners can start with the introductory guides and explore additional resources at their own pace.",
  },
  {
    question: "How can I understand football statistics?",
    answer:
      "You can explore the GoalSense Football Statistics guide to learn about team form, historical results, goals scored, goals conceded and other commonly used football statistics.",
  },
  {
    question: "Does GoalSense guarantee football prediction results?",
    answer:
      "No. Football matches are uncertain, and statistics or predictions cannot guarantee an outcome. GoalSense provides tools and information for exploring football data, not certainty about future results.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://goalsense.live/insights/academy#webpage",
      url: "https://goalsense.live/insights/academy",
      name: "GoalSense Academy | Football Prediction Platform Tutorials & Guides",
      description:
        "Learn how to use GoalSense through platform tutorials, football analysis guides and video walkthroughs.",
      isPartOf: {
        "@id": "https://goalsense.live/#website",
      },
      breadcrumb: {
        "@id": "https://goalsense.live/insights/academy#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://goalsense.live/insights/academy#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://goalsense.live/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Insights",
          item: "https://goalsense.live/insights",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "GoalSense Academy",
          item: "https://goalsense.live/insights/academy",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://goalsense.live/insights/academy#faq",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function AcademyPage() {
  return (
    <main className="min-h-screen bg-[#050807] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.07] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15),transparent_65%)]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            href="/insights"
            className="mb-7 inline-flex items-center gap-2 text-xs font-medium text-gray-400 transition hover:text-emerald-400"
          >
            <ArrowLeft size={15} />
            Back to Insights
          </Link>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-emerald-300">
            <GraduationCap size={14} />
            THE GOALSENSE ACADEMY
          </div>

          <div className="max-w-4xl">
            <h1 className="text-3xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Learn How to Use GoalSense.
              <span className="block text-emerald-400">
                Tutorials, Guides & Platform Education.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              New to GoalSense? Learn how the football prediction platform
              works with practical tutorials, feature explanations and video
              walkthroughs. Discover the prediction generator, match analyser,
              football statistics and other platform tools at your own pace.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs text-gray-400">
            <span className="flex items-center gap-2">
              <Video size={15} className="text-emerald-400" />
              Video tutorials
            </span>
            <span className="flex items-center gap-2">
              <BookOpen size={15} className="text-emerald-400" />
              Step-by-step learning
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-emerald-400" />
              Educational resources
            </span>
          </div>

          <Link
            href="/#goalsense-video-vault"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
          >
            <PlayCircle size={17} />
            Watch GoalSense Tutorials
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              YOUR GOALSENSE LEARNING CENTRE
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Everything you need to understand the GoalSense platform.
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              GoalSense brings football prediction tools, match analysis and
              statistical information together in one platform. The Academy
              helps you understand what these features do and how to navigate
              the information available on the website.
            </p>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Whether you want to learn how to generate a football prediction
              slip, explore the Match Analyser or understand the statistics
              behind football matches, use these learning resources as your
              starting point.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/insights/football-statistics"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                Learn football statistics
                <ArrowRight size={14} />
              </Link>

              <Link
                href="/insights/market-education"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                Explore football markets
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-6 sm:p-7">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                <GraduationCap size={25} />
              </div>

              <h3 className="mt-4 text-xl font-extrabold">
                Learn. Explore. Understand.
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Build your understanding of GoalSense through clear
                explanations and practical platform walkthroughs.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Understand platform features",
                  "Explore football analysis tools",
                  "Learn to interpret statistics",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs text-gray-300"
                  >
                    <ShieldCheck
                      size={15}
                      className="shrink-0 text-emerald-400"
                    />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <Sparkles size={15} />
                The GoalSense learning experience
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="border-y border-white/[0.07] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              YOUR LEARNING JOURNEY
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              GoalSense Tutorials and Learning Topics
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Start with the basics, understand the platform and gradually
              explore its football analysis and prediction features.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {learningTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <article
                  key={topic.number}
                  className="group rounded-xl border border-white/[0.08] bg-[#0b110e] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-400/30 hover:bg-[#0d1510] sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400 transition group-hover:bg-emerald-400/15">
                      <Icon size={20} />
                    </div>

                    <span className="text-xl font-black text-white/[0.12]">
                      {topic.number}
                    </span>
                  </div>

                  <p className="mt-5 text-[9px] font-bold tracking-[0.18em] text-emerald-400">
                    {topic.tag}
                  </p>

                  <h3 className="mt-2 text-base font-bold tracking-tight">
                    {topic.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {topic.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURE GUIDES */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
            EXPLORE MORE LEARNING RESOURCES
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Learn More About Football Analysis
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Understanding football information is an important part of using
            prediction and analysis tools. Explore these additional educational
            resources to build your knowledge.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Link
            href="/insights/football-statistics"
            className="group rounded-xl border border-white/[0.08] bg-[#0b110e] p-5 transition hover:border-emerald-400/30"
          >
            <ChartNoAxesCombined
              size={23}
              className="text-emerald-400"
            />
            <h3 className="mt-4 text-base font-bold">
              Football Statistics Guide
            </h3>
            <p className="mt-2 text-xs leading-6 text-gray-400">
              Understand team form, historical results, goal statistics and
              how football data can be interpreted.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
              Explore statistics
              <ArrowRight size={14} />
            </span>
          </Link>

          <Link
            href="/insights/market-education"
            className="group rounded-xl border border-white/[0.08] bg-[#0b110e] p-5 transition hover:border-emerald-400/30"
          >
            <Target size={23} className="text-emerald-400" />
            <h3 className="mt-4 text-base font-bold">
              Football Markets Explained
            </h3>
            <p className="mt-2 text-xs leading-6 text-gray-400">
              Learn the meaning of common football markets, including goals,
              BTTS, 1X2 and team goal selections.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
              Explore market education
              <ArrowRight size={14} />
            </span>
          </Link>

          <Link
            href="/insights/performance"
            className="group rounded-xl border border-white/[0.08] bg-[#0b110e] p-5 transition hover:border-emerald-400/30"
          >
            <BarChart3 size={23} className="text-emerald-400" />
            <h3 className="mt-4 text-base font-bold">
              GoalSense Performance Insights
            </h3>
            <p className="mt-2 text-xs leading-6 text-gray-400">
              Explore recorded performance information and learn how results
              and historical records are presented.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
              View performance
              <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </section>

      {/* VIDEO VAULT */}
      <section className="border-y border-white/[0.07] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid items-center gap-7 rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-6 sm:p-8 md:grid-cols-2">
            <div>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-400/15 bg-emerald-400/10 text-emerald-400">
                <Video size={22} />
              </div>

              <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
                WATCH AND LEARN
              </p>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Learn GoalSense Through Video Tutorials
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Visit the GoalSense Video Vault for practical platform
                walkthroughs and explanations. See how the website works and
                become familiar with the features available to explore.
              </p>

              <Link
                href="/#goalsense-video-vault"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
              >
                Visit Video Vault
                <ArrowRight size={16} />
              </Link>
            </div>

            <Link
              href="/#goalsense-video-vault"
              aria-label="Explore GoalSense Video Vault tutorials"
              className="group flex min-h-56 flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-black/25 text-center transition hover:border-emerald-400/30 hover:bg-black/35"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-400 transition group-hover:scale-110">
                <PlayCircle size={34} />
              </div>

              <h3 className="mt-5 text-base font-bold">
                GoalSense Video Vault
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Platform walkthroughs and learning resources
              </p>

              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
                Explore tutorials
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* LEARNING PRINCIPLES */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 text-center">
          <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
            THE GOALSENSE APPROACH
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Learn With Clarity and Confidence
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-400">
            The aim is to help visitors understand the tools and information
            available on GoalSense, one feature at a time.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#0b110e] p-5">
            <BookOpen size={22} className="text-emerald-400" />
            <h3 className="mt-4 text-sm font-bold">Learn the Basics</h3>
            <p className="mt-2 text-xs leading-6 text-gray-400">
              Understand the purpose of each feature before exploring more
              detailed football information.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0b110e] p-5">
            <PlayCircle size={22} className="text-emerald-400" />
            <h3 className="mt-4 text-sm font-bold">Follow the Guides</h3>
            <p className="mt-2 text-xs leading-6 text-gray-400">
              Use available video walkthroughs and explanations to become
              familiar with the platform.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0b110e] p-5">
            <ShieldCheck size={22} className="text-emerald-400" />
            <h3 className="mt-4 text-sm font-bold">
              Interpret Information Responsibly
            </h3>
            <p className="mt-2 text-xs leading-6 text-gray-400">
              Football statistics can provide useful context, but they cannot
              remove uncertainty or guarantee future match results.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-white/[0.07] bg-[#080d0a]">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-emerald-400">
              <CircleHelp size={19} />
              <p className="text-[10px] font-bold tracking-[0.2em]">
                FREQUENTLY ASKED QUESTIONS
              </p>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              GoalSense Academy – Common Questions
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Find answers about GoalSense tutorials, platform features and
              learning resources.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-white/[0.08] bg-[#0b110e] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-gray-200 marker:hidden">
                  {faq.question}
                  <span className="shrink-0 text-lg text-emerald-400 transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-7 text-gray-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="px-5 py-12 text-center sm:py-16">
        <Sparkles size={24} className="mx-auto text-emerald-400" />

        <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Start Exploring GoalSense
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
          Continue learning, explore football analysis resources and discover
          the tools available on the GoalSense platform.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400 hover:text-black"
          >
            <ArrowLeft size={15} />
            Back to Insights
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
          >
            Explore GoalSense
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
