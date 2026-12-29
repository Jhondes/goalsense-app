
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowRight } from "lucide-react";

type SlipRecord = {
  slip_date: string;
  status: "pending" | "won" | "lost";
};

type MatchRecord = {
  match_date: string;
  status: "won" | "lost";
};

type Stats = {
  matchRate: number;
  matchSettled: number;
  slipRate: number;
  slipSettled: number;
};

function dateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function PerformancePreview() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const [slipResponse, matchResponse] = await Promise.all([
          fetch("/api/admin/premium-performance", {
            cache: "no-store",
          }),
          fetch("/api/match-performance", {
            cache: "no-store",
          }),
        ]);

        if (!slipResponse.ok || !matchResponse.ok) {
          throw new Error("Unable to load performance");
        }

        const [slipResult, matchResult] = await Promise.all([
          slipResponse.json(),
          matchResponse.json(),
        ]);

        const today = new Date();
        const cutoff = new Date(today);
        cutoff.setDate(today.getDate() - 27);

        const startDate = dateKey(cutoff);
        const endDate = dateKey(today);

        const slips: SlipRecord[] = (slipResult.data || []).filter(
          (item: SlipRecord) =>
            item.slip_date >= startDate &&
            item.slip_date <= endDate
        );

        const matches: MatchRecord[] = (matchResult.data || []).filter(
          (item: MatchRecord) =>
            item.match_date >= startDate &&
            item.match_date <= endDate
        );

        const slipWon = slips.filter(
          (item) => item.status === "won"
        ).length;

        const slipSettled = slips.filter(
          (item) =>
            item.status === "won" || item.status === "lost"
        ).length;

        const matchWon = matches.filter(
          (item) => item.status === "won"
        ).length;

        const matchSettled = matches.length;

        if (active) {
          setStats({
            matchRate:
              matchSettled > 0
                ? (matchWon / matchSettled) * 100
                : 0,
            matchSettled,
            slipRate:
              slipSettled > 0
                ? (slipWon / slipSettled) * 100
                : 0,
            slipSettled,
          });
        }
      } catch (error) {
        console.error("Performance preview error:", error);
      }
    }

    loadStats();

    return () => {
      active = false;
    };
  }, []);

  return (
    <Link
      href="/insights/performance"
      className="group relative block overflow-hidden rounded-xl border border-emerald-500/20 bg-gradient-to-r from-[#10251a] via-[#0b1711] to-[#080d0b] px-4 py-3 transition-all duration-300 hover:border-emerald-400/50 hover:shadow-lg hover:shadow-emerald-500/5 active:scale-[0.99] sm:px-5"
    >
      <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-emerald-500/[0.08] blur-3xl" />

      <div className="relative flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/15 bg-emerald-400/10 text-emerald-400">
          <Activity size={21} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-xs font-extrabold tracking-wide text-white sm:text-sm">
              GoalSense Performance
            </h3>

            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
              28-Day Results
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-gray-400 sm:text-xs">
            <span>
              Match Win Rate:{" "}
              <strong className="text-emerald-400">
                {stats
                  ? `${stats.matchRate.toFixed(1)}%`
                  : "--"}
              </strong>
            </span>

            <span className="hidden text-gray-600 sm:inline">•</span>

            <span>
              Premium Slip Win Rate:{" "}
              <strong className="text-emerald-400">
                {stats
                  ? `${stats.slipRate.toFixed(1)}%`
                  : "--"}
              </strong>
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-emerald-400 transition-transform group-hover:translate-x-1 sm:text-xs">
          <span className="hidden sm:inline">View Results</span>
          <ArrowRight size={15} />
        </div>
      </div>

      {/* MOBILE CALL TO ACTION */}
      <div className="relative mt-3 flex items-center justify-between border-t border-emerald-500/15 pt-2 sm:hidden">
        <span className="text-[10px] font-extrabold tracking-wider text-emerald-400">
          VIEW FULL PERFORMANCE
        </span>

        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400">
          Explore Results
          <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  );
}
