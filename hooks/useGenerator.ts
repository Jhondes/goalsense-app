"use client";

import { useState, useEffect, useRef } from "react";
import { generatePredictions } from "@/lib/generatorLogic";
import { supabase } from "@/lib/supabaseClient";

export function useGenerator() {
  const [filters, setFilters] = useState({
    type: "Over 1.5",
    count: 3,
    dates: [] as string[],
    leagues: [] as string[],

    targetOdds: null as number | null,
    mixedMarkets: false,
    luckySlip: false,
  });

  const [results, setResults] = useState<any[]>([]);
  const [totalOdds, setTotalOdds] = useState("0.00");
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<any[]>([]);
  const [availableLeagues, setAvailableLeagues] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  // Remembers fixtures already displayed in the current slip.
const shownFixtureKeys = useRef<Set<string>>(new Set());

const getFixtureKey = (match: any) =>
  [match.home, match.away]
    .map((team: string) => String(team).trim().toLowerCase())
    .sort()
    .join("|");

  const isPremium = profile?.is_premium === true;

  /* =========================
     🔐 FETCH PROFILE (FIXED)
  ========================== */
  useEffect(() => {
    fetchProfile();

    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      fetchProfile();
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  async function fetchProfile() {
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData?.session?.user;

  if (!user) {
    setProfile(null);
    return;
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle(); // ✅ IMPORTANT CHANGE

  if (error) {
    console.error("Profile fetch error:", error);
    return;
  }

  if (!data) {
    console.warn("No profile found for user:", user.id);
    setProfile(null);
    return;
  }

  setProfile(data);
}

  /* =========================
     📊 FETCH MATCHES
  ========================== */
  useEffect(() => {
    fetchMatches();
  }, []);

  async function fetchMatches() {
    try {
      const { data, error } = await supabase
        .from("matches")
        .select("*")
        .order("match_date", { ascending: true });

      if (error) {
        console.error("Supabase error:", error);
        return;
      }

      const formatted = (data || []).map((m: any) => ({
  id: m.id,
  home: m.home_team,
  away: m.away_team,
  league: m.league,
  market: m.market,
  odds: Number(m.odds),
  date: m.match_date
  ? String(m.match_date).split("T")[0]
  : "",
kickoffAt: m.kickoff_at,
modelPercentage: m.model_percentage,
}));

      setMatches(formatted);
    } catch (err) {
      console.error("Failed to fetch matches", err);
    }
  }

  /* =========================
   🏆 AVAILABLE LEAGUES
========================== */
useEffect(() => {
  if (!filters.dates.length) {
    setAvailableLeagues([]);
    return;
  }

  const updateAvailableLeagues = () => {
    const leagueMap: Record<string, { name: string; count: number }> = {};

    const currentTime = Date.now();

    matches.forEach((m) => {
      // Only count fixtures on selected dates
      if (!filters.dates.includes(m.date)) return;

      // Exclude matches without a valid future kickoff time
      if (!m.kickoffAt) return;

      const kickoffTime = new Date(m.kickoffAt).getTime();

      if (!Number.isFinite(kickoffTime) || kickoffTime <= currentTime) {
        return;
      }

      const leagueName = m.league?.trim();

      if (!leagueName) return;

      const key = leagueName.toLowerCase();

      if (!leagueMap[key]) {
        leagueMap[key] = {
          name: leagueName,
          count: 0,
        };
      }

      leagueMap[key].count++;
    });

    setAvailableLeagues(Object.values(leagueMap));
  };

  // Calculate immediately
  updateAvailableLeagues();

  // Refresh counts every minute as matches approach kickoff
  const interval = setInterval(updateAvailableLeagues, 60_000);

  return () => clearInterval(interval);

}, [filters.dates, matches]);

  /* =========================
     ⚡ GENERATE
  ========================== */
  

const generate = async (
  lockedPicks: any[] = [],
  newSlip = false
) => {
  if (!matches.length) {
  setResults([]);
  setTotalOdds("0.00");
  return "no-upcoming-matches";
}

  setLoading(true);

  try {
    if (newSlip) {
      shownFixtureKeys.current.clear();
    }

    let filteredMatches = [...matches];

    const now = new Date();

    const todayKey = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    const datesToUse = filters.dates.length
      ? filters.dates
      : [todayKey];

    filteredMatches = filteredMatches.filter((m) =>
      datesToUse.includes(m.date)
    );

    if (filters.leagues.length) {
      filteredMatches = filteredMatches.filter((m) =>
        filters.leagues.includes(m.league)
      );
    }

    // Exclude matches without a valid future kickoff time
const currentTime = Date.now();

filteredMatches = filteredMatches.filter((m) => {
  if (!m.kickoffAt) return false;

  const kickoffTime = new Date(m.kickoffAt).getTime();

  return Number.isFinite(kickoffTime) && kickoffTime > currentTime;
});

if (filteredMatches.length === 0) {
  setResults([]);
  setTotalOdds("0.00");
  return "no-upcoming-matches";
}

    const lockedKeys = new Set(
      lockedPicks.map(getFixtureKey)
    );

    const eligibleMatches = filteredMatches.filter(
      (m) => !lockedKeys.has(getFixtureKey(m))
    );

    const neededCount = Math.max(
      0,
      filters.count - lockedPicks.length
    );

    const freshMatches = eligibleMatches.filter(
      (m) => !shownFixtureKeys.current.has(getFixtureKey(m))
    );

    let newPicks: any[] = [];

    if (neededCount > 0) {
      const freshData = generatePredictions(
        { ...filters, count: neededCount },
        freshMatches
      );

      newPicks = freshData.picks;

      if (newPicks.length < neededCount) {
        const selectedKeys = new Set(
          newPicks.map(getFixtureKey)
        );

        const remainingCount = neededCount - newPicks.length;

        const fallbackMatches = eligibleMatches.filter(
          (m) => !selectedKeys.has(getFixtureKey(m))
        );

        const fallbackData = generatePredictions(
          { ...filters, count: remainingCount },
          fallbackMatches
        );

        newPicks = [
          ...newPicks,
          ...fallbackData.picks,
        ];
      }
    }

    await new Promise((res) => setTimeout(res, 1200));

    const combined = [
      ...lockedPicks,
      ...newPicks,
    ].slice(0, filters.count);

    combined.forEach((pick) => {
      shownFixtureKeys.current.add(getFixtureKey(pick));
    });

    setResults(combined);

    const odds = combined.reduce(
      (acc, pick) => acc * Number(pick.odds),
      1
    );

    setTotalOdds(
  combined.length ? odds.toFixed(2) : "0.00"
);

return "success";

  } catch (err) {
  console.error("Generator error:", err);
  setResults([]);
  setTotalOdds("0.00");
  return "error";
} finally {
  setLoading(false);
}
};



  return {
    filters,
    setFilters,
    results,
    totalOdds,
    generate,
    loading,
    matches,
    availableLeagues,
    isPremium, // 🔥 THIS IS YOUR MASTER SWITCH
  };
}