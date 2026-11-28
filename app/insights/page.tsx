
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Video,
  Clock,
  Sparkles,
  Brain,
  Trophy,
  ShieldCheck,
  Search,
  Activity,
  BookMarked,
  ChevronRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Football Statistics, Analysis & Insights | GoalSense",
  description:
    "Explore football statistics, historical match results, team form, football analysis, betting market education and GoalSense performance records. Learn more about football with GoalSense Insights.",
  keywords: [
    "football statistics",
    "football analysis",
    "historical football results",
    "team form analysis",
    "football data",
    "football market education",
    "GoalSense",
    "football performance records",
  ],
  alternates: {
    canonical: "https://goalsense.live/insights",
  },
  openGraph: {
    title: "Football Statistics, Analysis & Insights | GoalSense",
    description:
      "Explore football data, historical results, performance insights, educational guides and football knowledge with GoalSense.",
    url: "https://goalsense.live/insights",
    siteName: "GoalSense",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Football Statistics, Analysis & Insights | GoalSense",
    description:
      "Explore football statistics, match analysis, performance insights and educational guides with GoalSense.",
  },
};

const categories = [
  {
    title: "Football Data & Statistics",
    description:
      "Explore historical results, team form, goals statistics and football data to understand matches in greater detail.",
    icon: BarChart3,
    tag: "DATA & ANALYSIS",
    number: "01",
    href: "/insights/football-statistics",
  },
  {
    title: "Performance Insights",
    description:
      "Explore historical football prediction records, completed match results and GoalSense performance statistics.",
    icon: TrendingUp,
    tag: "PERFORMANCE",
    number: "02",
    href: "/insights/performance",
  },
  {
    title: "Market Education",
    description:
      "Learn football terminology and understand common markets, definitions and match statistics.",
    icon: BookOpen,
    tag: "LEARN THE BASICS",
    number: "03",
    href: "/insights/market-education",
  },
  {
    title: "GoalSense Academy",
    description:
      "Find practical guides, walkthroughs and tutorials to help you get more from the GoalSense platform.",
    icon: GraduationCap,
    tag: "PLATFORM GUIDES",
    number: "04",
    href: "/insights/academy",
  },
  {
    title: "Football Knowledge Quiz",
    description:
      "Challenge yourself with questions about football history, rules, tactics, competitions and statistics.",
    icon: Brain,
    tag: "TEST YOUR KNOWLEDGE",
    number: "05",
    href: "/insights/football-quiz",
  },
];

const articles = [
  {
    category: "FOOTBALL STATISTICS",
    title: "Why Football Statistics Matter When Analysing Matches",
    description:
      "Discover how team form, historical results and match data provide context for understanding football.",
    read: "5 min read",
    number: "01",
    icon: BarChart3,
    href: "/insights/articles/why-football-statistics-matter",
  },
  {
    category: "MARKET EDUCATION",
    title: "Understanding Common Football Markets",
    description:
      "A beginner-friendly introduction to common football market terminology and definitions.",
    read: "4 min read",
    number: "02",
    icon: BookOpen,
    href: "/insights/articles/understanding-common-football-markets",
  },
  {
    category: "FOOTBALL ANALYSIS",
    title: "How to Interpret Team Form and Historical Results",
    description:
      "Understand recent team form, home and away records, and historical football results.",
    read: "5 min read",
    number: "03",
    icon: TrendingUp,
    href: "/insights/articles/how-to-interpret-team-form",
  },
];

const quickLinks = [
  { label: "Football Statistics", href: "/insights/football-statistics" },
  { label: "Performance", href: "/insights/performance" },
  { label: "Market Education", href: "/insights/market-education" },
  { label: "Academy", href: "/insights/academy" },
  { label: "Football Quiz", href: "/insights/football-quiz" },
];

export default function InsightsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050807] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(16,185,129,0.16),transparent_48%),radial-gradient(ellipse_at_90%_80%,rgba(16,185,129,0.07),transparent_42%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-emerald-300">
              <Sparkles size={13} />
              THE GOALSENSE KNOWLEDGE HUB
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-[62px]">
              Explore Football Statistics.
              <span className="mt-2 block text-emerald-400">
                Go Beyond the Numbers.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
              Explore football statistics, historical match results, team
              form, football analysis and educational guides. Discover useful
              insights to help you better understand the beautiful game.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#explore"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-emerald-400"
              >
                Explore Insights
                <ArrowRight size={16} />
              </a>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3.5 text-sm font-semibold text-gray-200 transition hover:border-emerald-400/40 hover:text-emerald-400"
              >
                Visit GoalSense
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4 text-xs font-medium text-gray-400">
              <span className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-emerald-400" />
                Educational content
              </span>
              <span className="flex items-center gap-2">
                <BarChart3 size={15} className="text-emerald-400" />
                Football data
              </span>
              <span className="flex items-center gap-2">
                <BookOpen size={15} className="text-emerald-400" />
                Practical guides
              </span>
            </div>
          </div>

          {/* KNOWLEDGE PREVIEW */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-[#10231a] via-[#0b110e] to-[#070b09] p-6 shadow-2xl shadow-black/30 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
                    GOALSENSE INTELLIGENCE
                  </p>
                  <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
                    Football, Explained.
                  </h2>
                </div>

                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-400">
                  <BarChart3 size={25} />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  { label: "Football Data", icon: BarChart3 },
                  { label: "Knowledge", icon: BookOpen },
                  { label: "Performance", icon: TrendingUp },
                  { label: "Learning", icon: GraduationCap },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex min-h-[76px] items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                    >
                      <Icon
                        size={19}
                        className="shrink-0 text-emerald-400"
                      />
                      <span className="text-xs font-semibold text-gray-300">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-emerald-400/10 bg-emerald-400/[0.04] p-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={15} className="text-emerald-400" />
                  <span className="text-[10px] font-bold tracking-wider text-emerald-300">
                    KNOWLEDGE. CONTEXT. UNDERSTANDING.
                  </span>
                </div>
                <p className="mt-2 text-xs leading-6 text-gray-500">
                  A smarter way to explore the beautiful game.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK NAVIGATION */}
      <nav className="border-b border-white/[0.06] bg-[#080d0a]">
        <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto px-5 py-4 sm:px-8">
          {quickLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-xs font-semibold text-gray-400 transition hover:border-emerald-400/30 hover:text-emerald-400"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* CATEGORIES */}
      <section
        id="explore"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              EXPLORE THE HUB
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Knowledge. Data. Understanding.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
              Choose an area to explore. From football statistics and
              performance records to practical learning resources, everything
              has its place.
            </p>
          </div>

          <span className="rounded-full border border-white/[0.08] px-3 py-2 text-[10px] font-semibold tracking-widest text-gray-500">
            05 LEARNING AREAS
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                href={category.href}
                className="group relative flex min-h-[235px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b110e] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-[#0d1712] sm:p-7"
              >
                <span className="absolute right-5 top-4 text-5xl font-black text-white/[0.035]">
                  {category.number}
                </span>

                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400 transition group-hover:bg-emerald-400 group-hover:text-black">
                    <Icon size={22} />
                  </div>

                  <span className="text-[9px] font-bold tracking-[0.13em] text-emerald-400">
                    {category.tag}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold tracking-tight transition group-hover:text-emerald-400">
                  {category.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
                  {category.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="text-xs font-bold text-emerald-400">
                    Explore section
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] text-gray-400 transition group-hover:border-emerald-400/30 group-hover:text-emerald-400">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="border-y border-white/[0.06] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-8">
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              EDITOR&apos;S PICK
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Start With the Fundamentals.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
              A good place to begin if you want to understand how football
              statistics can add context to match analysis.
            </p>
          </div>

          <Link
            href="/insights/articles/why-football-statistics-matter"
            className="group grid overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b110e] transition hover:border-emerald-400/30 md:grid-cols-[0.7fr_1.3fr]"
          >
            <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-500/15 via-[#102019] to-[#070b09] p-8">
              <div className="absolute h-52 w-52 rounded-full border border-emerald-400/10" />
              <div className="absolute h-36 w-36 rounded-full border border-emerald-400/15" />
              <BarChart3
                size={92}
                strokeWidth={1}
                className="relative text-emerald-400/80 transition duration-500 group-hover:scale-110"
              />
              <span className="absolute bottom-6 left-6 text-[10px] font-bold tracking-[0.18em] text-emerald-300">
                GOALSENSE INSIGHTS
              </span>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.08] px-3 py-1.5 text-[9px] font-bold tracking-wider text-emerald-400">
                  FOOTBALL STATISTICS
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Clock size={13} />
                  5 min read
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-black leading-snug sm:text-3xl">
                Why Football Statistics Matter When Analysing Matches
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Discover how team form, historical results and match data
                provide context for understanding football performances.
                Learn why looking beyond a team's position or recent score
                can give you a more complete picture.
              </p>

              <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-400">
                Read featured article
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              THE KNOWLEDGE CORNER
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Explore More Insights
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Useful reads to help you understand football and data.
            </p>
          </div>

          <span className="text-[10px] font-semibold tracking-wider text-gray-500">
            03 ARTICLES AVAILABLE
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {articles.map((article) => {
            const Icon = article.icon;

            return (
              <Link
                key={article.title}
                href={article.href}
                className="group flex min-h-[280px] flex-col rounded-2xl border border-white/[0.07] bg-[#0b110e] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/10 bg-emerald-400/[0.08] text-emerald-400">
                    <Icon size={20} />
                  </div>
                  <span className="text-2xl font-black text-white/[0.08]">
                    {article.number}
                  </span>
                </div>

                <p className="mt-6 text-[10px] font-bold tracking-wider text-emerald-400">
                  {article.category}
                </p>

                <h3 className="mt-3 text-lg font-bold leading-7 transition group-hover:text-emerald-400">
                  {article.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
                  {article.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-gray-500">
                  <span>{article.read}</span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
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

      {/* PERFORMANCE INSIGHTS */}
      <section className="border-y border-white/[0.06] bg-[#080d0a]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-[#10231a] via-[#0b110e] to-[#070b09] p-7 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-emerald-500/[0.08] blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-2 text-[10px] font-bold tracking-[0.18em] text-emerald-400">
                  <Activity size={14} />
                  TRANSPARENCY & PERFORMANCE
                </div>

                <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
                  Explore GoalSense
                  <span className="block text-emerald-400">
                    Performance Insights.
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                  Go beyond individual predictions. Explore historical
                  football records, completed-match statistics and
                  performance trends recorded on GoalSense.
                </p>

                <Link
                  href="/insights/performance"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-emerald-400"
                >
                  View Performance Dashboard
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="hidden h-44 w-44 items-center justify-center rounded-full border border-emerald-400/15 bg-emerald-400/[0.04] lg:flex">
                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-emerald-400/15">
                  <TrendingUp
                    size={65}
                    strokeWidth={1.2}
                    className="text-emerald-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTBALL QUIZ */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative isolate overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-[#10231a] via-[#0b110e] to-[#070b09] p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-emerald-400/[0.08]" />
          <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-emerald-400/[0.05] blur-3xl" />

          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-2 text-[10px] font-bold tracking-widest text-emerald-400">
                <Brain size={14} />
                THE GOALSENSE CHALLENGE
              </div>

              <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
                Think You Know Football?
                <span className="block text-emerald-400">Prove It.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400">
                From legendary football moments to tactics, statistics and
                competitions, put your football knowledge to the test and
                see how much you really know.
              </p>

              <div className="mt-5 flex flex-wrap gap-5 text-[10px] font-bold tracking-wider text-gray-400">
                <span>10 QUESTIONS</span>
                <span>INSTANT RESULTS</span>
                <span>FREE TO PLAY</span>
              </div>

              <Link
                href="/insights/football-quiz"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-emerald-400"
              >
                Take the Challenge
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="hidden h-40 w-40 items-center justify-center rounded-full border border-emerald-400/15 bg-emerald-400/[0.04] md:flex">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-emerald-400/10">
                <Trophy
                  size={58}
                  strokeWidth={1.2}
                  className="text-emerald-400"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMY */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-400">
            LEARN WITH GOALSENSE
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            GoalSense Academy
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
            Learn how to use the platform with practical walkthroughs,
            helpful explanations and video guides.
          </p>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-center rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#10251a] to-[#080d0a] p-7 sm:p-9">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400">
              <GraduationCap size={24} />
            </div>

            <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
              PLATFORM GUIDES
            </p>

            <h3 className="mt-3 text-2xl font-extrabold leading-tight">
              Get more from GoalSense.
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Visit our Academy for practical tutorials and explanations
              that help you understand the tools and features available
              on GoalSense.
            </p>

            <Link
              href="/insights/academy"
              className="mt-7 inline-flex items-center gap-2 self-start rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              Explore GoalSense Academy
              <ArrowRight size={16} />
            </Link>
          </div>

          <Link
            href="/#goalsense-video-vault"
            className="group flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0b110e] p-8 text-center transition hover:border-emerald-400/30"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-400 transition group-hover:scale-110">
              <Video size={29} />
            </div>

            <h3 className="mt-5 text-xl font-bold">
              GoalSense Video Guides
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
              Watch helpful walkthroughs and learn how to navigate the
              platform at your own pace.
            </p>

            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-400">
              Visit Video Vault
              <ArrowRight
                size={15}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </Link>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-white/[0.06] px-5 py-16 text-center sm:py-20">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-emerald-400">
          <BookMarked size={21} />
        </div>

        <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
          Keep Exploring. Keep Learning.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
          GoalSense Insights is your place to explore football knowledge,
          statistics, performance records and platform education.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 px-6 py-3.5 text-sm font-bold text-emerald-400 transition hover:bg-emerald-400 hover:text-black"
        >
          Back to Homepage
          <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}
