
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  ChartBarIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import {
  Target,
  Activity,
  TrendingUp,
  CircleHelp,
  BookOpen,
} from "lucide-react";

import PredictionLinks from "@/components/PredictionLinks";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import ArticleSchema from "@/components/ArticleSchema";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "BTTS Predictions Today | Both Teams To Score Tips & Analysis | GoalSense",
  description:
    "Looking for BTTS predictions today? Explore Both Teams To Score football tips, team scoring statistics and match analysis. Generate football predictions with GoalSense.",
  keywords: [
    "BTTS predictions",
    "BTTS predictions today",
    "both teams to score predictions",
    "both teams to score tips",
    "BTTS tips today",
    "best BTTS predictions",
    "BTTS Yes predictions",
    "BTTS football predictions",
    "football matches both teams to score",
    "BTTS analysis",
    "BTTS statistics",
    "both teams to score tomorrow",
    "football scoring predictions",
    "GoalSense BTTS",
  ],
  alternates: {
    canonical: "https://goalsense.live/btts-predictions",
  },
  openGraph: {
    title: "BTTS Predictions Today | GoalSense",
    description:
      "Explore Both Teams To Score predictions, football scoring trends and match analysis with GoalSense.",
    url: "https://goalsense.live/btts-predictions",
    siteName: "GoalSense",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTTS Predictions Today | GoalSense",
    description:
      "Discover BTTS football tips, scoring statistics and match analysis with GoalSense.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqs = [
  {
    question: "What are BTTS predictions in football?",
    answer:
      "BTTS predictions are football selections based on the expectation that both competing teams will score at least one goal during normal time. A match qualifies for BTTS Yes when each team scores.",
  },
  {
    question: "Where can I find BTTS predictions today?",
    answer:
      "You can explore available football fixtures and use the GoalSense prediction generator to generate selections. The BTTS market is available through the premium prediction features.",
  },
  {
    question: "What does BTTS Yes mean?",
    answer:
      "BTTS Yes means both teams must score at least one goal. Scorelines such as 1-1, 2-1 and 3-2 qualify.",
  },
  {
    question: "What does BTTS No mean?",
    answer:
      "BTTS No means at least one of the two teams must fail to score. Examples include 0-0, 1-0, 2-0 and 0-2.",
  },
  {
    question: "How do I identify potential BTTS matches?",
    answer:
      "Look at both teams' scoring records, goals conceded, recent results, home and away performances and relevant historical statistics. These factors provide context but cannot guarantee a future result.",
  },
  {
    question: "Does a 1-0 result win BTTS?",
    answer:
      "No. A 1-0 result means only one team scored. For BTTS Yes, both teams must score at least one goal.",
  },
  {
    question: "Does BTTS include extra time?",
    answer:
      "Standard football BTTS markets normally settle on the result after 90 minutes plus stoppage time. Extra time and penalty shootouts are generally excluded. Always check the rules of the specific market.",
  },
  {
    question: "Are BTTS predictions guaranteed?",
    answer:
      "No. Football is unpredictable. Statistics and analysis can help assess scoring patterns, but they cannot guarantee that both teams will score in a future match.",
  },
  {
    question: "What is the difference between BTTS and Over 2.5 goals?",
    answer:
      "BTTS requires both teams to score at least once, while Over 2.5 requires at least three combined goals. A 1-1 result qualifies for BTTS Yes but does not reach Over 2.5.",
  },
];

const scoringFactors = [
  {
    icon: TrendingUp,
    title: "Goals Scored",
    description:
      "Check how regularly each team finds the net. Consistent scoring records can help describe a team's attacking output.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Goals Conceded",
    description:
      "Examine how frequently each team allows opponents to score. Defensive records provide another perspective on a potential BTTS fixture.",
  },
  {
    icon: Activity,
    title: "Home and Away Form",
    description:
      "Compare home scoring records with away scoring records. A team's overall statistics may hide important differences between venues.",
  },
  {
    icon: ChartBarIcon,
    title: "Historical Results",
    description:
      "Review recent scorelines and relevant head-to-head records to understand previous scoring patterns.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://goalsense.live/btts-predictions#webpage",
      url: "https://goalsense.live/btts-predictions",
      name: "BTTS Predictions Today | Both Teams To Score Tips & Analysis",
      description:
        "Explore BTTS predictions, Both Teams To Score statistics and football match analysis with GoalSense.",
      breadcrumb: {
        "@id": "https://goalsense.live/btts-predictions#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://goalsense.live/btts-predictions#breadcrumb",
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
          name: "BTTS Predictions",
          item: "https://goalsense.live/btts-predictions",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://goalsense.live/btts-predictions#faq",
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

export default function BTTSPredictions() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://goalsense.live" },
          {
            name: "BTTS Predictions",
            url: "https://goalsense.live/btts-predictions",
          },
        ]}
      />

      <ArticleSchema
  headline="BTTS Predictions Today: Both Teams To Score Tips and Analysis"
  description="Explore BTTS football predictions, Both Teams To Score statistics, team scoring patterns and match analysis with GoalSense."
  url="https://goalsense.live/btts-predictions"
  datePublished="2026-07-30"
  dateModified="2026-11-28"
/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <main className="min-h-screen bg-[#080d12] text-white">
        <div className="mx-auto max-w-5xl px-5 py-7 sm:py-10">
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "BTTS Predictions" },
            ]}
          />

          {/* HERO */}
          <section className="relative mb-9 mt-7 overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-[#10251a] via-[#0c1518] to-[#080d12] p-6 sm:p-9">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/[0.10] blur-3xl" />

            <div className="relative">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-emerald-300">
                <Target size={14} />
                GOALSENSE FOOTBALL PREDICTIONS
              </div>

              <h1 className="max-w-3xl text-3xl font-black leading-[1.15] tracking-tight sm:text-5xl">
                BTTS Predictions Today
                <span className="mt-2 block text-emerald-400">
                  Both Teams To Score Tips, Statistics & Analysis
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                Looking for football matches where both teams can score?
                Explore BTTS predictions, understand team scoring trends and
                use GoalSense to generate football selections from available
                fixtures.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
                >
                  Generate Football Predictions
                  <ArrowRightIcon className="h-4 w-4" />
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
                  <ChartBarIcon className="h-4 w-4 text-emerald-400" />
                  Scoring statistics
                </span>
                <span className="flex items-center gap-2">
                  <Target size={15} className="text-emerald-400" />
                  BTTS market analysis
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
              What Does BTTS Mean in Football?
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-300">
              BTTS stands for Both Teams To Score. It is a football market
              where both competing teams must score at least one goal during
              normal time for a BTTS Yes selection to qualify.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { score: "2–1", total: "Both scored", status: "BTTS Yes", won: true },
                { score: "1–1", total: "Both scored", status: "BTTS Yes", won: true },
                { score: "2–0", total: "One team scored", status: "BTTS No", won: false },
                { score: "0–0", total: "Neither scored", status: "BTTS No", won: false },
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

          {/* GENERATE BTTS PREDICTIONS */}
          <section className="mb-9">
            <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
              FIND BTTS SELECTIONS
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              How to Generate BTTS Predictions With GoalSense
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              GoalSense provides a football prediction generator for exploring
              available fixtures and prediction markets. You can use the
              platform to generate Both Teams To Score selections where the
              BTTS market is available with your premium account access.
            </p>

            <div className="mt-5 space-y-3">
              {[
                {
                  number: "01",
                  title: "Explore Available Football Fixtures",
                  description:
                    "Visit GoalSense and review the available matches for the date you want to analyse.",
                },
                {
                  number: "02",
                  title: "Select the BTTS Market",
                  description:
                    "Choose Both Teams To Score from the available prediction markets. BTTS is a premium feature.",
                },
                {
                  number: "03",
                  title: "Review Match Information",
                  description:
                    "Consider recent results, team scoring records and available match statistics before making your selections.",
                },
                {
                  number: "04",
                  title: "Generate Your Prediction Slip",
                  description:
                    "Use the generator to build your selection combination and review the resulting slip.",
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="flex gap-4 rounded-xl border border-white/[0.08] bg-[#101820] p-4 sm:p-5"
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
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </section>

          {/* ANALYSIS */}
          <section className="mb-9">
            <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
              FOOTBALL MATCH ANALYSIS
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              How to Identify Potential BTTS Matches
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Analysing BTTS matches requires looking at both teams rather
              than focusing on just one side. A team may have a strong
              attacking record, but its opponent's ability to score also
              matters when assessing whether both teams could find the net.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {scoringFactors.map((factor) => {
                const Icon = factor.icon;

                return (
                  <article
                    key={factor.title}
                    className="rounded-xl border border-white/[0.07] bg-[#101820] p-5"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/[0.08]">
                      <Icon className="h-5 w-5 text-emerald-400" />
                    </div>

                    <h3 className="text-sm font-bold text-white">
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
                Why both teams' scoring records matter
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-400">
                BTTS requires contributions from both sides. Looking only at
                a high-scoring team is not enough. You should also consider
                whether its opponent has been scoring consistently and how
                both teams perform defensively.
              </p>
            </div>
          </section>

          {/* BTTS YES VS NO */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold tracking-tight">
              BTTS Yes vs BTTS No: What's the Difference?
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              The BTTS market has two possible selections. Understanding
              the difference is essential before exploring BTTS predictions.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-5">
                <span className="text-[10px] font-bold tracking-[0.15em] text-emerald-400">
                  BTTS YES
                </span>

                <h3 className="mt-2 text-lg font-extrabold">
                  Both Teams Score
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-400">
                  Each team must score at least one goal.
                </p>

                <div className="mt-4 space-y-2 text-sm">
                  {["1–1", "2–1", "3–2", "2–2"].map((score) => (
                    <div
                      key={score}
                      className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-black/20 px-3 py-2"
                    >
                      <span className="font-bold">{score}</span>
                      <span className="text-[10px] text-emerald-400">
                        Both scored
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                <span className="text-[10px] font-bold tracking-[0.15em] text-gray-400">
                  BTTS NO
                </span>

                <h3 className="mt-2 text-lg font-extrabold">
                  At Least One Team Fails to Score
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-400">
                  One or both teams must finish without a goal.
                </p>

                <div className="mt-4 space-y-2 text-sm">
                  {["0–0", "1–0", "2–0", "0–2"].map((score) => (
                    <div
                      key={score}
                      className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-black/20 px-3 py-2"
                    >
                      <span className="font-bold">{score}</span>
                      <span className="text-[10px] text-gray-400">
                        BTTS No
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* BTTS VS OVER 2.5 */}
          <section className="mb-9 rounded-xl border border-white/[0.08] bg-[#101820] p-5 sm:p-6">
            <h2 className="text-xl font-extrabold tracking-tight">
              BTTS vs Over 2.5 Goals
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              BTTS and Over 2.5 goals are different football markets.
              BTTS focuses on whether both teams score, while Over 2.5
              focuses on the total number of goals scored.
            </p>

            <div className="mt-4 overflow-hidden rounded-lg border border-white/[0.08]">
              <div className="grid grid-cols-3 bg-white/[0.05] text-xs font-bold text-gray-300">
                <div className="p-3">Score</div>
                <div className="p-3">BTTS Yes</div>
                <div className="p-3">Over 2.5</div>
              </div>

              {[
                ["1–1", "Yes", "No"],
                ["2–1", "Yes", "Yes"],
                ["3–0", "No", "Yes"],
                ["2–0", "No", "No"],
              ].map((item) => (
                <div
                  key={item[0]}
                  className="grid grid-cols-3 border-t border-white/[0.07] text-xs text-gray-300"
                >
                  <div className="p-3 font-semibold">{item[0]}</div>
                  <div
                    className={`p-3 font-semibold ${
                      item[1] === "Yes"
                        ? "text-emerald-400"
                        : "text-gray-500"
                    }`}
                  >
                    {item[1]}
                  </div>
                  <div
                    className={`p-3 font-semibold ${
                      item[2] === "Yes"
                        ? "text-emerald-400"
                        : "text-gray-500"
                    }`}
                  >
                    {item[2]}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/over-2.5-predictions"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              Explore Over 2.5 Goals Predictions
              <ArrowRightIcon className="h-[15px] w-[15px]" />
            </Link>
          </section>

          {/* MATCH ANALYSER */}
          <section className="mb-9 overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-[#10251a] to-[#080d12] p-6 sm:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
              <ChartBarIcon className="h-6 w-6" />
            </div>

            <p className="mt-4 text-[10px] font-bold tracking-[0.2em] text-emerald-400">
              EXPLORE FOOTBALL DATA
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              Analyse Football Matches With GoalSense
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Explore the GoalSense Match Analyser to examine available
              historical statistics, recent team performances and goal-scoring
              information. These details can provide useful context when
              studying potential BTTS matches.
            </p>

            <Link
              href="/"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              Explore GoalSense
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </section>

          {/* FAQ */}
          <section className="mb-9 border-t border-white/[0.07] pt-7">
            <div className="flex items-center gap-2">
              <CircleHelp className="h-5 w-5 text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400">
                BTTS QUESTIONS
              </span>
            </div>

            <h2 className="mb-4 mt-2 text-xl font-extrabold">
              Frequently Asked Questions About BTTS Predictions
            </h2>

            <p className="mb-4 text-sm leading-6 text-gray-400">
              Find answers to common questions about Both Teams To Score
              predictions, BTTS Yes, BTTS No and football scoring statistics.
            </p>

            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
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
              <BookOpen className="h-5 w-5 text-emerald-400" />
              <h2 className="text-base font-bold text-white">
                Explore More Football Prediction Resources
              </h2>
            </div>

            <p className="mt-2 text-xs leading-6 text-gray-400">
              Discover more football markets, prediction resources and
              educational guides from GoalSense.
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              <Link
                href="/today-football-predictions"
                className="text-emerald-400 transition hover:text-emerald-300"
              >
                Today's Football Predictions →
              </Link>

              <Link
                href="/over-2.5-predictions"
                className="text-emerald-400 transition hover:text-emerald-300"
              >
                Over 2.5 Goals Predictions →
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
                href="/insights/academy"
                className="text-emerald-400 transition hover:text-emerald-300"
              >
                GoalSense Academy →
              </Link>
            </div>
          </section>

          {/* RESPONSIBLE USE */}
          <section className="mb-9 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#101820] p-4">
            <ShieldCheckIcon className="h-5 w-5 shrink-0 text-emerald-400" />

            <div>
              <h2 className="text-xs font-bold text-white">
                Important Information
              </h2>

              <p className="mt-1 text-xs leading-6 text-gray-400">
                Football predictions are estimates, not guarantees.
                Historical statistics and match analysis cannot guarantee
                future results. If you choose to participate in betting,
                you must be 18 or older, follow applicable local laws and
                gamble responsibly.
              </p>
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="mb-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-6 text-center sm:p-8">
            <Target size={27} className="mx-auto text-emerald-400" />

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight">
              Explore BTTS Predictions With GoalSense
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
              Explore available fixtures, review football scoring statistics
              and discover the prediction tools available on GoalSense.
            </p>

            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              Start Generating Predictions
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </section>

          <PredictionLinks />
        </div>
      </main>
    </>
  );
}
