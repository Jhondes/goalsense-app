
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Target,
  ChartNoAxesCombined,
  Activity,
  ShieldCheck,
  Search,
  TrendingUp,
  CircleHelp,
  Goal,
  BookOpen,
} from "lucide-react";

import PredictionLinks from "@/components/PredictionLinks";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import ArticleSchema from "@/components/ArticleSchema";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Over 2.5 Goals Predictions Today | Football Tips & Analysis | GoalSense",
  description:
    "Looking for Over 2.5 goals predictions today? Explore football goal statistics, team scoring trends and match analysis with GoalSense. Generate Over 2.5 selections using our football prediction platform.",
  keywords: [
    "over 2.5 goals predictions",
    "over 2.5 goals predictions today",
    "today over 2.5 predictions",
    "best over 2.5 predictions",
    "football over 2.5 tips",
    "over 2.5 goals tips today",
    "matches likely to have over 2.5 goals",
    "over 2.5 football predictions",
    "over 2.5 goals analysis",
    "over 2.5 predictions tomorrow",
    "football predictions over 2.5",
    "teams likely to score over 2.5 goals",
    "over 2.5 goals statistics",
    "football goal predictions",
  ],
  alternates: {
    canonical: "https://goalsense.live/over-2.5-predictions",
  },
  openGraph: {
    title: "Over 2.5 Goals Predictions Today | GoalSense",
    description:
      "Explore Over 2.5 goals football predictions, scoring statistics and match analysis with GoalSense.",
    url: "https://goalsense.live/over-2.5-predictions",
    siteName: "GoalSense",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Over 2.5 Goals Predictions Today | GoalSense",
    description:
      "Find out how to identify Over 2.5 goals opportunities using football statistics, match analysis and GoalSense.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqs = [
  {
    question: "What are Over 2.5 goals predictions?",
    answer:
      "Over 2.5 goals predictions are football match selections based on the expectation that both teams will score at least three goals combined during normal time. A match must finish with three or more goals for the selection to qualify.",
  },
  {
    question: "Where can I find Over 2.5 goals predictions today?",
    answer:
      "You can explore available football fixtures and use the GoalSense prediction generator to generate selections. Choose the Over 2.5 market where it is available with your account access.",
  },
  {
    question: "How do I identify matches likely to produce Over 2.5 goals?",
    answer:
      "Consider both teams' recent scoring records, goals conceded, home and away performances, historical meetings and the strength of the opposition. No single statistic can guarantee three or more goals.",
  },
  {
    question: "What scorelines win Over 2.5 goals?",
    answer:
      "Any scoreline with at least three combined goals qualifies. Examples include 2-1, 3-0, 2-2, 3-1 and 4-0.",
  },
  {
    question: "Does a 1-1 score win Over 2.5 goals?",
    answer:
      "No. A 1-1 result produces two total goals, which is below the three-goal requirement.",
  },
  {
    question: "Does Over 2.5 include extra time?",
    answer:
      "For standard football Over/Under 2.5 markets, settlement normally uses the 90 minutes plus stoppage time. Extra time and penalty shootouts are generally excluded. Always check the specific market rules.",
  },
  {
    question: "Are Over 2.5 goals predictions guaranteed?",
    answer:
      "No. Football results are uncertain. Statistical analysis and prediction tools can help assess possible scoring patterns, but they cannot guarantee that a match will produce three or more goals.",
  },
  {
    question: "What is the difference between Over 1.5 and Over 2.5 goals?",
    answer:
      "Over 1.5 requires at least two combined goals, while Over 2.5 requires at least three combined goals. The difference is the minimum number of goals needed for the selection to qualify.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://goalsense.live/over-2.5-predictions#webpage",
      url: "https://goalsense.live/over-2.5-predictions",
      name: "Over 2.5 Goals Predictions Today | GoalSense",
      description:
        "Explore Over 2.5 goals predictions, football scoring statistics and match analysis with GoalSense.",
      breadcrumb: {
        "@id": "https://goalsense.live/over-2.5-predictions#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://goalsense.live/over-2.5-predictions#breadcrumb",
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
          name: "Over 2.5 Goals Predictions",
          item: "https://goalsense.live/over-2.5-predictions",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://goalsense.live/over-2.5-predictions#faq",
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

const scoringFactors = [
  {
    icon: TrendingUp,
    title: "Recent Goals Scored",
    description:
      "Examine how frequently each team scores and whether its attacking output has been consistent across recent matches.",
  },
  {
    icon: ShieldCheck,
    title: "Goals Conceded",
    description:
      "Look at defensive records. Teams that regularly concede goals may contribute to higher-scoring matches.",
  },
  {
    icon: Activity,
    title: "Home and Away Form",
    description:
      "Compare home scoring performances with away scoring performances instead of relying only on overall team averages.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Historical Scoring Patterns",
    description:
      "Review previous scorelines and relevant head-to-head results, while remembering that past results do not determine future outcomes.",
  },
];

export default function Over25Predictions() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://goalsense.live" },
          {
            name: "Over 2.5 Goals Predictions",
            url: "https://goalsense.live/over-2.5-predictions",
          },
        ]}
      />

      <ArticleSchema
        headline="Over 2.5 Goals Predictions Today: Football Tips and Analysis"
        description="Explore Over 2.5 goals predictions, football scoring statistics, team form and match analysis with GoalSense."
        url="https://goalsense.live/over-2.5-predictions"
        datePublished="2026-07-30"
        dateModified="2026-11-28"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <main className="mx-auto max-w-5xl px-4 py-8 text-white sm:px-6 sm:py-10">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Over 2.5 Goals Predictions" },
          ]}
        />

        {/* HERO */}
        <section className="relative mb-9 mt-7 overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-[#10251a] via-[#080f0b] to-[#050807] p-6 sm:p-9">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/[0.10] blur-3xl" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-emerald-300">
              <Target size={14} />
              GOALSENSE FOOTBALL PREDICTIONS
            </div>

            <h1 className="max-w-3xl text-3xl font-black leading-[1.15] tracking-tight sm:text-5xl">
              Over 2.5 Goals Predictions Today
              <span className="mt-2 block text-emerald-400">
                Football Tips, Statistics & Match Analysis
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
              Looking for football matches likely to produce three or more
              goals? Explore Over 2.5 goals analysis, understand team scoring
              trends and use GoalSense to generate football predictions from
              available fixtures.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
              >
                Generate Football Predictions
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/today-football-predictions"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:text-emerald-400"
              >
                Explore Today's Fixtures
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-gray-400">
              <span className="flex items-center gap-2">
                <ChartNoAxesCombined
                  size={15}
                  className="text-emerald-400"
                />
                Football statistics
              </span>
              <span className="flex items-center gap-2">
                <Target size={15} className="text-emerald-400" />
                Goal market analysis
              </span>
              <span className="flex items-center gap-2">
                <Activity size={15} className="text-emerald-400" />
                Match analysis
              </span>
            </div>
          </div>
        </section>

        {/* QUICK ANSWER */}
        <section className="mb-9 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-5 sm:p-6">
          <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
            QUICK ANSWER
          </p>

          <h2 className="mt-2 text-xl font-extrabold text-white">
            What Does Over 2.5 Goals Mean?
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-300">
            Over 2.5 goals means a football match must produce at least three
            combined goals from both teams during normal time. The goals can
            be scored by either team or shared between them.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { score: "2–1", total: "3 goals", status: "Over 2.5", won: true },
              { score: "3–0", total: "3 goals", status: "Over 2.5", won: true },
              { score: "1–1", total: "2 goals", status: "Under 2.5", won: false },
              { score: "2–0", total: "2 goals", status: "Under 2.5", won: false },
            ].map((item) => (
              <div
                key={item.score}
                className="rounded-xl border border-white/[0.08] bg-black/25 p-3"
              >
                <p className="text-[10px] text-gray-500">Final score</p>
                <p className="mt-1 text-2xl font-black">{item.score}</p>
                <p className="mt-1 text-xs text-gray-400">{item.total}</p>
                <p
                  className={`mt-2 text-[10px] font-bold ${
                    item.won ? "text-emerald-400" : "text-gray-500"
                  }`}
                >
                  {item.status}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FIND PREDICTIONS */}
        <section className="mb-9">
          <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
            FIND OVER 2.5 GOALS SELECTIONS
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
            How to Generate Over 2.5 Goals Predictions With GoalSense
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            GoalSense provides a football prediction generator that helps
            users explore available fixtures and prediction markets. You can
            use it to build Over 2.5 goals selections where the market is
            available with your account access.
          </p>

          <div className="mt-5 space-y-3">
            {[
              {
                number: "01",
                title: "Explore Available Fixtures",
                description:
                  "Visit GoalSense and check the available football matches for the date you want to analyse.",
              },
              {
                number: "02",
                title: "Choose the Over 2.5 Market",
                description:
                  "Select Over 2.5 from the available prediction markets. This feature requires premium access.",
              },
              {
                number: "03",
                title: "Review Your Selections",
                description:
                  "Consider the match information, team form and available statistics before deciding which selections to include.",
              },
              {
                number: "04",
                title: "Build Your Prediction Slip",
                description:
                  "Use the generator to create your selection combination and review the resulting slip.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="flex gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/[0.08] text-sm font-black text-emerald-400">
                  {step.number}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-gray-400 sm:text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
          >
            Try the GoalSense Generator
            <ArrowRight size={16} />
          </Link>
        </section>

        {/* STATISTICS */}
        <section className="mb-9">
          <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
            MATCH ANALYSIS
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
            How to Identify Matches for Over 2.5 Goals
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Finding potential Over 2.5 goals matches involves looking beyond
            a team's name or league reputation. The most useful approach is
            to examine how both teams score, how many goals they concede and
            the conditions surrounding the fixture.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {scoringFactors.map((factor) => {
              const Icon = factor.icon;

              return (
                <article
                  key={factor.title}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5"
                >
                  <Icon size={21} className="text-emerald-400" />

                  <h3 className="mt-3 text-sm font-bold text-white">
                    {factor.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-gray-400">
                    {factor.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-5">
            <h3 className="text-sm font-bold text-white">
              Why both teams matter
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-400">
              A team may score frequently but face an opponent with a strong
              defensive record. Another fixture may involve two teams that
              regularly score and concede. Looking at both sides gives a
              broader picture than relying on one team's attacking statistics.
            </p>
          </div>
        </section>

        {/* SCORE COMPARISON */}
        <section className="mb-9">
          <h2 className="text-xl font-extrabold tracking-tight">
            Over 2.5 vs Over 1.5 Goals
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            These are two different goal markets. Understanding the difference
            helps when comparing football prediction selections.
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.09]">
            <div className="grid grid-cols-3 bg-white/[0.05] text-xs font-bold text-gray-300">
              <div className="p-3">Market</div>
              <div className="p-3">Minimum goals</div>
              <div className="p-3">Example</div>
            </div>

            {[
              ["Over 1.5", "2 goals", "1–1"],
              ["Over 2.5", "3 goals", "2–1"],
              ["Over 3.5", "4 goals", "2–2"],
            ].map((item) => (
              <div
                key={item[0]}
                className="grid grid-cols-3 border-t border-white/[0.07] text-xs text-gray-300"
              >
                <div className="p-3 font-semibold text-emerald-400">
                  {item[0]}
                </div>
                <div className="p-3">{item[1]}</div>
                <div className="p-3">{item[2]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* GOALSENSE ANALYSER */}
        <section className="mb-9 overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-6 sm:p-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
            <ChartNoAxesCombined size={23} />
          </div>

          <p className="mt-4 text-[10px] font-bold tracking-[0.2em] text-emerald-400">
            EXPLORE FOOTBALL DATA
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
            Analyse Football Matches With GoalSense
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Want to understand the numbers behind a football fixture? Explore
            the GoalSense Match Analyser to examine available historical
            statistics, recent team performances and goal-scoring information.
            These details can provide additional context when studying
            potential Over 2.5 goals matches.
          </p>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
          >
            Explore GoalSense
            <ArrowRight size={16} />
          </Link>
        </section>

        {/* FAQ */}
        <section className="mb-9">
          <div className="flex items-center gap-2 text-emerald-400">
            <CircleHelp size={19} />
            <p className="text-[10px] font-bold tracking-[0.2em]">
              OVER 2.5 GOALS QUESTIONS
            </p>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
            Frequently Asked Questions About Over 2.5 Predictions
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Answers to common questions about Over 2.5 goals tips, football
            predictions and match scoring statistics.
          </p>

          <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-gray-200 marker:hidden">
                  {faq.question}
                  <span className="shrink-0 text-lg text-emerald-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-3 pr-6 text-sm leading-7 text-gray-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* RELATED CONTENT */}
        <section className="mb-9 rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
          <div className="flex items-center gap-2">
            <BookOpen size={18} className="text-emerald-400" />
            <h2 className="text-base font-bold text-white">
              Explore More Football Prediction Resources
            </h2>
          </div>

          <p className="mt-2 text-xs leading-6 text-gray-400">
            Build your understanding of football statistics, goal markets and
            other prediction topics.
          </p>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <Link
              href="/today-football-predictions"
              className="text-emerald-400 transition hover:text-emerald-300"
            >
              Today's Football Predictions →
            </Link>

            <Link
              href="/btts-predictions"
              className="text-emerald-400 transition hover:text-emerald-300"
            >
              BTTS Predictions →
            </Link>

            <Link
              href="/premier-league-predictions"
              className="text-emerald-400 transition hover:text-emerald-300"
            >
              Premier League Predictions →
            </Link>

            <Link
              href="/insights/football-statistics"
              className="text-emerald-400 transition hover:text-emerald-300"
            >
              Football Statistics Guide →
            </Link>

            <Link
              href="/insights/market-education"
              className="text-emerald-400 transition hover:text-emerald-300"
            >
              Football Markets Explained →
            </Link>
          </div>
        </section>

        {/* RESPONSIBLE USE */}
        <section className="mb-9 rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-400" />
            <h2 className="text-sm font-bold text-white">
              Important Information
            </h2>
          </div>

          <p className="mt-2 text-xs leading-6 text-gray-400">
            Football predictions are estimates, not guarantees. Historical
            statistics and match analysis cannot predict every outcome.
            If you choose to participate in betting, you must be 18 or older,
            follow applicable local laws and gamble responsibly.
          </p>
        </section>

        {/* FINAL CTA */}
        <section className="mb-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-6 text-center sm:p-8">
          <Goal size={27} className="mx-auto text-emerald-400" />

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight">
            Find Your Next Over 2.5 Goals Selection
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
            Explore available fixtures, use football statistics and discover
            the prediction tools available on GoalSense.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
          >
            Start Generating Predictions
            <ArrowRight size={16} />
          </Link>
        </section>

        <PredictionLinks />
      </main>
    </>
  );
}
