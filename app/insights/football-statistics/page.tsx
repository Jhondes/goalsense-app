
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CalendarDays,
  ChartNoAxesCombined,
  Clock,
  Goal,
  History,
  ShieldCheck,
  TrendingUp,
  Activity,
  BookOpen,
  Search,
  Lightbulb,
  ChevronRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Football Statistics & Data Analysis Guide | GoalSense",
  description:
    "Learn how to understand football statistics, team form, historical match results, goals scored, clean sheets and match data. Explore the GoalSense football statistics guide.",
  keywords: [
    "football statistics",
    "football data analysis",
    "football stats",
    "team form analysis",
    "historical football results",
    "football goals statistics",
    "match statistics",
    "football performance analysis",
    "home and away statistics",
    "GoalSense football statistics",
  ],
  alternates: {
    canonical: "https://goalsense.live/insights/football-statistics",
  },
  openGraph: {
    title: "Football Statistics & Data Analysis Guide | GoalSense",
    description:
      "Understand football statistics, team form, historical results and match performance with the GoalSense educational guide.",
    url: "https://goalsense.live/insights/football-statistics",
    siteName: "GoalSense",
    type: "article",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Football Statistics & Data Analysis Guide | GoalSense",
    description:
      "Learn how to interpret football statistics, team form and historical match data.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const topics = [
  {
    icon: History,
    title: "Historical Football Results",
    description:
      "Explore previous match results across football competitions and seasons. Historical records help provide context about how teams have performed over time.",
    detail:
      "Look beyond individual results. Consider the competition, opponents, venue and period in which each match was played.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Team Form and Performance",
    description:
      "Understand how recent wins, draws, defeats and overall performances help describe a football team's current form.",
    detail:
      "Compare recent home and away performances. A team's last five matches can offer useful context, but they do not tell the entire story.",
  },
  {
    icon: Goal,
    title: "Football Goals Statistics",
    description:
      "Learn about goals scored, goals conceded, scoring frequency, clean sheets and other goal-related statistics.",
    detail:
      "Goals data can help explain a team's attacking output and defensive record across a selected period.",
  },
  {
    icon: BarChart3,
    title: "Football Match Statistics",
    description:
      "Discover how possession, shots, shots on target, corners and other match statistics describe what happened during a game.",
    detail:
      "Different statistics measure different aspects of a match. Possession, for example, does not automatically mean a team played better.",
  },
];

const articles = [
  {
    category: "FOOTBALL STATISTICS",
    title: "Why Football Statistics Matter When Analysing Matches",
    description:
      "Discover how team form, historical results and match data provide useful context when studying football.",
    read: "5 min read",
    href: "/insights/articles/why-football-statistics-matter",
    icon: BarChart3,
  },
  {
    category: "FOOTBALL ANALYSIS",
    title: "How to Interpret Team Form and Historical Results",
    description:
      "Understand recent team form, home and away records, and historical football results.",
    read: "5 min read",
    href: "/insights/articles/how-to-interpret-team-form",
    icon: TrendingUp,
  },
];

const faqs = [
  {
    question: "What are football statistics?",
    answer:
      "Football statistics are recorded numbers and measurements that describe team and player performances, match events and results. Examples include goals scored, goals conceded, possession, shots, corners, wins, draws and defeats.",
  },
  {
    question: "Why are football statistics important?",
    answer:
      "Football statistics help people understand patterns in team performances and match results. They provide useful context for comparing teams, studying recent form and examining historical performances.",
  },
  {
    question: "What is team form in football?",
    answer:
      "Team form describes how a football team has performed over a recent series of matches. It is commonly assessed using wins, draws, defeats, goals scored and goals conceded.",
  },
  {
    question: "What are over 1.5 and over 2.5 goals statistics?",
    answer:
      "Over 1.5 goals refers to matches that finish with at least two total goals. Over 2.5 goals refers to matches that finish with at least three total goals. These statistics can be used to study goal patterns across previous matches.",
  },
  {
    question: "Can football statistics predict match results?",
    answer:
      "Statistics can help identify patterns and provide information for match analysis, but they cannot guarantee future results. Injuries, team selection, tactics, motivation and match conditions can all influence an outcome.",
  },
  {
    question: "Should I compare home and away football statistics?",
    answer:
      "Yes. Comparing home and away performances can reveal differences in how a team performs in different venues. It is useful to consider the sample size, opponents and competition when making comparisons.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://goalsense.live/insights/football-statistics#webpage",
      url: "https://goalsense.live/insights/football-statistics",
      name: "Football Statistics & Data Analysis Guide | GoalSense",
      description:
        "Learn how to understand football statistics, team form, historical results and match performance.",
      isPartOf: {
        "@id": "https://goalsense.live/#website",
      },
      breadcrumb: {
        "@id": "https://goalsense.live/insights/football-statistics#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://goalsense.live/insights/football-statistics#breadcrumb",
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
          name: "Football Statistics",
          item: "https://goalsense.live/insights/football-statistics",
        },
      ],
    },
    {
      "@type": "FAQPage",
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

export default function FootballStatisticsPage() {
  return (
    <main className="min-h-screen bg-[#050807] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15),transparent_65%)]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <Link
            href="/insights"
            className="mb-9 inline-flex items-center gap-2 text-xs font-medium text-gray-400 transition hover:text-emerald-400"
          >
            <ArrowLeft size={15} />
            Back to Insights
          </Link>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[9px] font-bold tracking-[0.17em] text-emerald-300">
            <BarChart3 size={13} />
            FOOTBALL DATA & ANALYSIS
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">
            Football Statistics
            <span className="block text-emerald-400">
              & Data Analysis
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            Learn how to understand football statistics and the numbers behind
            the game. Explore historical match results, team form, goals
            statistics and performance data to develop a clearer understanding
            of football.
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-medium text-gray-400 sm:text-xs">
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-emerald-400" />
              Educational resources
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays size={15} className="text-emerald-400" />
              Historical match data
            </span>
            <span className="flex items-center gap-2">
              <Activity size={15} className="text-emerald-400" />
              Team performance
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#football-statistics-topics"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-xs font-bold text-black transition hover:bg-emerald-400"
            >
              Explore Football Statistics
              <ArrowRight size={15} />
            </a>
            <Link
              href="/insights/performance"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-bold text-gray-200 transition hover:border-emerald-400/30 hover:text-emerald-400"
            >
              View Performance Insights
              <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              THE BASICS
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Understanding the Numbers Behind Football
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-7 text-gray-400">
              <p>
                Football is more than the final score. Every match produces
                information about how teams attack, defend, create
                opportunities and perform under different conditions.
              </p>
              <p>
                Football statistics help organise this information into
                measurable records. By studying results, goals, team form and
                match data, supporters and analysts can better understand
                patterns across individual games and entire seasons.
              </p>
              <p>
                The important part is knowing what each statistic measures,
                which period it covers and what its limitations are.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-6 sm:p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400">
              <Lightbulb size={21} />
            </div>
            <h3 className="text-lg font-bold">
              Why context matters
            </h3>
            <p className="mt-3 text-xs leading-6 text-gray-400 sm:text-sm">
              A team's recent results may look impressive, but the strength of
              its opponents, home and away conditions, competition and sample
              size can all change how those results should be interpreted.
            </p>
            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <p className="text-xs font-semibold text-emerald-400">
                Good analysis starts with better questions, not just more
                numbers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section
        id="football-statistics-topics"
        className="border-y border-white/[0.06] bg-[#080d0a]"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              EXPLORE THE NUMBERS
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Four Important Areas of Football Statistics
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Learn about the main types of football data and how they help
              describe team and match performance.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {topics.map((topic, index) => {
              const Icon = topic.icon;

              return (
                <article
                  key={topic.title}
                  className="group rounded-2xl border border-white/[0.07] bg-[#0b110e] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 sm:p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400 transition group-hover:bg-emerald-400 group-hover:text-black">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-gray-600">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight">
                    {topic.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {topic.description}
                  </p>

                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <p className="text-xs leading-6 text-gray-500">
                      {topic.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GOALS STATISTICS */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
            UNDERSTANDING GOAL DATA
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Common Football Goals Statistics Explained
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-400">
            Goal-related statistics are frequently used when examining
            attacking and defensive performance. Here are some common terms
            and what they mean.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b110e]">
          {[
            {
              term: "Goals scored",
              meaning:
                "The total number of goals a team has scored during a selected period.",
            },
            {
              term: "Goals conceded",
              meaning:
                "The total number of goals scored against a team during a selected period.",
            },
            {
              term: "Over 1.5 goals",
              meaning:
                "A match with at least two goals scored by both teams combined.",
            },
            {
              term: "Over 2.5 goals",
              meaning:
                "A match with at least three goals scored by both teams combined.",
            },
            {
              term: "Both Teams To Score (BTTS)",
              meaning:
                "A match in which each team scores at least one goal.",
            },
            {
              term: "Clean sheet",
              meaning:
                "A match in which a team does not concede any goals.",
            },
          ].map((item, index) => (
            <div
              key={item.term}
              className={`grid gap-2 p-5 sm:grid-cols-[0.8fr_1.2fr] sm:gap-6 ${
                index !== 5 ? "border-b border-white/[0.07]" : ""
              }`}
            >
              <h3 className="text-sm font-bold text-emerald-400">
                {item.term}
              </h3>
              <p className="text-sm leading-6 text-gray-400">
                {item.meaning}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW TO READ STATISTICS */}
      <section className="border-y border-white/[0.06] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              BUILD YOUR UNDERSTANDING
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              How to Analyse Football Statistics
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Numbers become more meaningful when they are compared
              appropriately and viewed in context.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-white/[0.07] bg-[#0b110e] p-5 sm:p-6">
              <History size={22} className="mb-4 text-emerald-400" />
              <h3 className="text-base font-bold">
                Consider the Time Period
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Recent performances and longer historical records can tell
                different stories. Always understand the number of matches
                included and the period being studied.
              </p>
            </article>

            <article className="rounded-2xl border border-white/[0.07] bg-[#0b110e] p-5 sm:p-6">
              <BarChart3 size={22} className="mb-4 text-emerald-400" />
              <h3 className="text-base font-bold">
                Compare Relevant Data
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Compare similar competitions, opponents and home or away
                performances wherever possible. Different conditions can
                produce different patterns.
              </p>
            </article>

            <article className="rounded-2xl border border-white/[0.07] bg-[#0b110e] p-5 sm:p-6">
              <ShieldCheck size={22} className="mb-4 text-emerald-400" />
              <h3 className="text-base font-bold">
                Understand the Limitations
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Statistics describe recorded performances. They cannot
                account for every factor that may influence a future match,
                and small samples can be misleading.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* PERFORMANCE INSIGHTS */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-6 rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/[0.08] text-emerald-400">
              <TrendingUp size={22} />
            </div>

            <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
              GOALSENSE PERFORMANCE INSIGHTS
            </p>

            <h2 className="mt-3 max-w-xl text-2xl font-extrabold leading-tight sm:text-3xl">
              Explore Football Performance Records
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
              Go beyond general football statistics. Explore the GoalSense
              performance section to see recorded prediction results and
              performance information.
            </p>
          </div>

          <Link
            href="/insights/performance"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-3.5 text-xs font-bold text-black transition hover:bg-emerald-400"
          >
            Explore Performance
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-white/[0.06] bg-[#080d0a]">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              FOOTBALL STATISTICS FAQ
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Find answers to common questions about football statistics,
              goals data and team performance analysis.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-white/[0.08] bg-[#0b110e] p-5 open:border-emerald-400/25"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold leading-6 text-gray-200 marker:hidden">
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

      {/* RELATED ARTICLES */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
            CONTINUE LEARNING
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Football Statistics and Analysis Articles
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
            Explore more educational articles to improve your understanding
            of football data, team form and match analysis.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {articles.map((article) => {
            const Icon = article.icon;

            return (
              <Link
                key={article.title}
                href={article.href}
                className="group rounded-2xl border border-white/[0.07] bg-[#0b110e] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 sm:p-6"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/[0.08] text-emerald-400">
                  <Icon size={19} />
                </div>

                <p className="text-[9px] font-bold tracking-widest text-emerald-400">
                  {article.category}
                </p>

                <h3 className="mt-3 text-base font-bold leading-7 transition group-hover:text-emerald-400">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {article.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-gray-500">
                  <span>{article.read}</span>
                  <span className="inline-flex items-center gap-2 font-bold text-emerald-400">
                    Read article
                    <ArrowRight
                      size={14}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="border-t border-white/[0.06] bg-[#080d0a] px-5 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400">
            <BookOpen size={22} />
          </div>

          <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
            Keep Exploring. Keep Learning.
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Continue exploring football knowledge, statistics and educational
            resources through the GoalSense Insights hub.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-xs font-bold text-black transition hover:bg-emerald-400"
            >
              <ArrowLeft size={15} />
              Back to Insights
            </Link>

            <Link
              href="/insights/market-education"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-xs font-bold text-gray-200 transition hover:border-emerald-400/30 hover:text-emerald-400"
            >
              Explore Market Education
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
