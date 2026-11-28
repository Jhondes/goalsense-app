
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CircleHelp,
  Goal,
  Layers,
  ShieldCheck,
  Target,
  BarChart3,
  Info,
  TrendingUp,
  Lightbulb,
  ChevronRight,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Football Betting Markets Explained | Beginner's Guide | GoalSense",
  description:
    "Learn how football betting markets work. Understand Over and Under goals, BTTS, 1X2 match results, team goals and common football market terminology with simple examples.",
  keywords: [
    "football betting markets explained",
    "football markets",
    "football betting terminology",
    "over under goals explained",
    "over 2.5 goals meaning",
    "over 1.5 goals meaning",
    "under 2.5 goals meaning",
    "BTTS meaning football",
    "both teams to score explained",
    "1X2 football market explained",
    "football team goals market",
    "football markets for beginners",
    "GoalSense market education",
  ],
  alternates: {
    canonical: "https://goalsense.live/insights/market-education",
  },
  openGraph: {
    title: "Football Betting Markets Explained | GoalSense",
    description:
      "A beginner-friendly guide to football markets, including Over/Under goals, BTTS, 1X2 and team goals.",
    url: "https://goalsense.live/insights/market-education",
    siteName: "GoalSense",
    type: "article",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Football Betting Markets Explained | GoalSense",
    description:
      "Understand common football markets and terminology with simple examples from GoalSense.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lessons = [
  {
    icon: Goal,
    title: "Over / Under Goals",
    description:
      "Understand how total goals are counted across a football match and what different goal thresholds represent.",
    example:
      "Over 2.5 means at least three total goals. Under 2.5 means no more than two total goals.",
    note:
      "The goals scored by both teams are added together when calculating the total.",
  },
  {
    icon: Target,
    title: "Both Teams to Score (BTTS)",
    description:
      "Learn what it means for both teams to score at least one goal during a match.",
    example:
      "BTTS Yes: both teams score at least once. BTTS No: at least one team does not score.",
    note:
      "The final score determines whether both teams scored.",
  },
  {
    icon: Layers,
    title: "Match Results (1X2)",
    description:
      "Understand the three possible outcomes used to describe a football match result.",
    example:
      "1 = Home team wins. X = Draw. 2 = Away team wins.",
    note:
      "This market generally refers to the result at the end of regular time, including stoppage time.",
  },
  {
    icon: BookOpen,
    title: "Team Goals",
    description:
      "Learn how team-goal markets focus on the number of goals scored by one particular side.",
    example:
      "Home Team Over 0.5 means the home team must score at least one goal.",
    note:
      "Team-goal markets focus on one team's score rather than the combined match total.",
  },
];

const marketExamples = [
  {
    market: "Over 1.5 Goals",
    meaning: "At least 2 goals in the match",
    score: "2–0, 1–1, 3–1",
  },
  {
    market: "Over 2.5 Goals",
    meaning: "At least 3 goals in the match",
    score: "2–1, 3–0, 2–2",
  },
  {
    market: "Under 2.5 Goals",
    meaning: "No more than 2 goals in the match",
    score: "0–0, 1–0, 1–1",
  },
  {
    market: "BTTS Yes",
    meaning: "Both teams score at least once",
    score: "1–1, 2–1, 3–2",
  },
  {
    market: "BTTS No",
    meaning: "At least one team does not score",
    score: "0–0, 1–0, 2–0",
  },
  {
    market: "Home Win (1)",
    meaning: "The home team wins",
    score: "1–0, 2–1, 3–0",
  },
];

const relatedArticles = [
  {
    title: "Understanding Common Football Markets",
    category: "MARKET EDUCATION",
    description:
      "A beginner-friendly introduction to common football market terminology.",
    read: "4 min read",
    href: "/insights/articles/understanding-common-football-markets",
    icon: BookOpen,
  },
  {
    title: "Why Football Statistics Matter When Analysing Matches",
    category: "FOOTBALL STATISTICS",
    description:
      "Discover how team form, historical results and match data provide useful context.",
    read: "5 min read",
    href: "/insights/articles/why-football-statistics-matter",
    icon: BarChart3,
  },
];

const faqs = [
  {
    question: "What are football betting markets?",
    answer:
      "Football betting markets are categories used to describe different possible events or outcomes in a football match. Examples include total goals, both teams to score, match results and individual team goals.",
  },
  {
    question: "What does Over 2.5 goals mean?",
    answer:
      "Over 2.5 goals means that at least three goals must be scored by both teams combined. Scores such as 2–1, 3–0 and 2–2 meet this threshold, while 1–1 and 2–0 do not.",
  },
  {
    question: "What does Under 2.5 goals mean?",
    answer:
      "Under 2.5 goals means that the match must finish with no more than two total goals. Examples include 0–0, 1–0, 1–1 and 2–0.",
  },
  {
    question: "What does BTTS mean in football?",
    answer:
      "BTTS stands for Both Teams to Score. BTTS Yes means each team scores at least one goal. BTTS No means at least one of the teams finishes without scoring.",
  },
  {
    question: "What does 1X2 mean in football?",
    answer:
      "1X2 describes the three possible match results: 1 means a home win, X means a draw and 2 means an away win. It generally refers to the result after regular time and stoppage time.",
  },
  {
    question: "What is a team goals market?",
    answer:
      "A team goals market focuses on the goals scored by one particular team rather than the combined total. For example, Home Team Over 0.5 means the home team must score at least one goal.",
  },
  {
    question: "Are football market definitions the same as match predictions?",
    answer:
      "No. A market definition explains what an outcome means and how it is measured. A prediction is an assessment of what might happen in a future match. Understanding a market does not guarantee that a predicted outcome will occur.",
  },
  {
    question: "Do football markets include extra time?",
    answer:
      "Many standard football markets are settled using the result at the end of regular time, including stoppage time, and exclude extra time and penalty shootouts. However, settlement rules can differ, so the specific market rules should always be checked.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://goalsense.live/insights/market-education#webpage",
      url: "https://goalsense.live/insights/market-education",
      name: "Football Betting Markets Explained | GoalSense",
      description:
        "A beginner-friendly guide to football markets, including Over/Under goals, BTTS, 1X2 and team goals.",
      isPartOf: {
        "@id": "https://goalsense.live/#website",
      },
      breadcrumb: {
        "@id": "https://goalsense.live/insights/market-education#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://goalsense.live/insights/market-education#breadcrumb",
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
          name: "Market Education",
          item: "https://goalsense.live/insights/market-education",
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

export default function MarketEducationPage() {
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
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-medium text-gray-400 transition hover:text-emerald-400"
          >
            <ArrowLeft size={15} />
            Back to Insights
          </Link>

          <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-emerald-300">
            <GraduationCap size={14} />
            FOOTBALL MARKETS LEARNING CENTRE
          </div>

          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">
            Football Betting Markets
            <span className="block text-emerald-400">
              Explained for Beginners
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            Learn how common football markets work, from Over and Under goals
            to Both Teams to Score, 1X2 match results and team goals. Explore
            simple explanations and score examples to understand football
            market terminology.
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-medium text-gray-400 sm:text-xs">
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-emerald-400" />
              Educational resources
            </span>
            <span className="flex items-center gap-2">
              <CircleHelp size={15} className="text-emerald-400" />
              Beginner-friendly explanations
            </span>
            <span className="flex items-center gap-2">
              <BookOpen size={15} className="text-emerald-400" />
              Football terminology
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#market-lessons"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-xs font-bold text-black transition hover:bg-emerald-400"
            >
              Explore Football Markets
              <ArrowRight size={15} />
            </a>
            <Link
              href="/insights/football-statistics"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-bold text-gray-200 transition hover:border-emerald-400/30 hover:text-emerald-400"
            >
              Learn Football Statistics
              <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              START WITH THE BASICS
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              What Are Football Betting Markets?
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-7 text-gray-400">
              <p>
                Football markets describe different events and possible
                outcomes within a match. They provide a structured way to
                discuss things such as the final result, total goals, whether
                both teams score and how many goals an individual team
                produces.
              </p>

              <p>
                Each market has its own definition. For example, Over 2.5
                Goals focuses on the combined number of goals scored, while
                Both Teams to Score focuses on whether each side scores at
                least once.
              </p>

              <p>
                Learning these differences makes football statistics and
                match information easier to understand.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-6 sm:p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400">
              <Lightbulb size={21} />
            </div>

            <h3 className="text-lg font-bold">
              Start by understanding the question
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Does a market describe the total goals in a match, the result
              of the game or the performance of one team? Identifying what is
              being measured is the first step to understanding any football
              market.
            </p>

            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <p className="text-xs font-semibold text-emerald-400">
                Different markets measure different things.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MARKET LESSONS */}
      <section
        id="market-lessons"
        className="border-y border-white/[0.07] bg-[#080d0a]"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              THE LEARNING CENTRE
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Four Common Football Markets Explained
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Explore these introductory lessons to understand how common
              football markets are defined and interpreted.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {lessons.map((lesson, index) => {
              const Icon = lesson.icon;

              return (
                <article
                  key={lesson.title}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0b110e] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 sm:p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400 transition group-hover:bg-emerald-400 group-hover:text-black">
                      <Icon size={20} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-gray-600">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {lesson.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {lesson.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-emerald-400/10 bg-emerald-400/[0.04] p-4">
                    <p className="text-[9px] font-bold tracking-[0.16em] text-emerald-400">
                      SIMPLE EXAMPLE
                    </p>

                    <p className="mt-2 text-sm leading-6 text-gray-300">
                      {lesson.example}
                    </p>
                  </div>

                  <div className="mt-4 flex gap-2 text-xs leading-6 text-gray-500">
                    <Info
                      size={15}
                      className="mt-1 shrink-0 text-emerald-400/70"
                    />
                    <p>{lesson.note}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MARKET EXAMPLES TABLE */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
            QUICK REFERENCE GUIDE
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Football Markets and Score Examples
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            These examples show how common market definitions relate to
            possible final scores.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0b110e]">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-white/[0.08] bg-white/[0.03]">
              <tr>
                <th className="px-5 py-4 text-xs font-bold text-emerald-400">
                  MARKET
                </th>
                <th className="px-5 py-4 text-xs font-bold text-emerald-400">
                  WHAT IT MEANS
                </th>
                <th className="px-5 py-4 text-xs font-bold text-emerald-400">
                  EXAMPLE SCORES
                </th>
              </tr>
            </thead>

            <tbody>
              {marketExamples.map((item, index) => (
                <tr
                  key={item.market}
                  className={
                    index !== marketExamples.length - 1
                      ? "border-b border-white/[0.07]"
                      : ""
                  }
                >
                  <td className="px-5 py-4 font-semibold text-white">
                    {item.market}
                  </td>
                  <td className="px-5 py-4 leading-6 text-gray-400">
                    {item.meaning}
                  </td>
                  <td className="px-5 py-4 font-medium text-emerald-300">
                    {item.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-6 text-gray-500">
          These are illustrative examples of market definitions, not
          predictions or recommendations. Other markets may have different
          settlement conditions.
        </p>
      </section>

      {/* UNDERSTANDING TERMINOLOGY */}
      <section className="border-y border-white/[0.07] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              BUILD YOUR KNOWLEDGE
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              How to Understand Football Market Terminology
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Learning the terminology is only the beginning. Understanding
              the information behind each market is equally important.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-white/[0.08] bg-[#0b110e] p-5 sm:p-6">
              <Goal size={22} className="text-emerald-400" />

              <h3 className="mt-4 text-base font-bold">
                Know What Is Being Measured
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Some markets describe the combined performance of both
                teams, while others focus on one team's contribution or the
                final match result.
              </p>
            </article>

            <article className="rounded-2xl border border-white/[0.08] bg-[#0b110e] p-5 sm:p-6">
              <TrendingUp size={22} className="text-emerald-400" />

              <h3 className="mt-4 text-base font-bold">
                Understand the Context
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Competition rules, match duration and the period being
                measured can affect how statistics and market definitions
                should be interpreted.
              </p>
            </article>

            <article className="rounded-2xl border border-white/[0.08] bg-[#0b110e] p-5 sm:p-6">
              <ShieldCheck size={22} className="text-emerald-400" />

              <h3 className="mt-4 text-base font-bold">
                Avoid Assumptions
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Knowing what a market means does not mean it can predict
                exactly what will happen in a future football match.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* RELATED STATISTICS */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-6 rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] via-[#0b1711] to-[#080d0a] p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/[0.08] text-emerald-400">
              <BarChart3 size={22} />
            </div>

            <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
              FOOTBALL STATISTICS GUIDE
            </p>

            <h2 className="mt-3 max-w-xl text-2xl font-extrabold leading-tight sm:text-3xl">
              Learn How Football Statistics Describe These Markets
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
              Explore goals scored, goals conceded, team form and historical
              results to understand the statistics commonly used when
              examining football matches.
            </p>
          </div>

          <Link
            href="/insights/football-statistics"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-3.5 text-xs font-bold text-black transition hover:bg-emerald-400"
          >
            Explore Football Statistics
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* RESPONSIBLE INTERPRETATION */}
      <section className="border-y border-white/[0.07] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="grid gap-6 rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-6 sm:p-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/[0.08] text-emerald-400">
                <ShieldCheck size={22} />
              </div>

              <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
                RESPONSIBLE UNDERSTANDING
              </p>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                Knowledge Before Interpretation.
              </h2>
            </div>

            <div className="space-y-3 text-sm leading-7 text-gray-400">
              <p>
                Understanding football terminology helps you read statistics
                more accurately and recognise what different figures
                represent.
              </p>

              <p>
                A market definition is not a guarantee of a particular match
                outcome. Football remains unpredictable, and no market
                removes that uncertainty.
              </p>

              <p>
                This learning centre explains the language of football data
                and markets for educational purposes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
            FOOTBALL MARKETS FAQ
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Frequently Asked Questions About Football Markets
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Find answers to common questions about football market
            terminology and how different markets are defined.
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
      </section>

      {/* RELATED ARTICLES */}
      <section className="border-y border-white/[0.07] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              CONTINUE LEARNING
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Football Market Education Articles
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
              Explore more educational resources to develop your understanding
              of football markets, statistics and match analysis.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {relatedArticles.map((article) => {
              const Icon = article.icon;

              return (
                <Link
                  key={article.title}
                  href={article.href}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0b110e] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 sm:p-6"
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
        </div>
      </section>

      {/* FOOTER */}
      <section className="px-5 py-14 text-center sm:py-16">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400">
          <BookOpen size={22} />
        </div>

        <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
          Keep Learning With GoalSense
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
          Explore more football knowledge, statistics and educational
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
            href="/insights/football-statistics"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-xs font-bold text-gray-200 transition hover:border-emerald-400/30 hover:text-emerald-400"
          >
            Football Statistics
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
