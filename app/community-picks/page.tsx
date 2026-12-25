
"use client";
import { useUser } from "@/context/UserContext";
import { Lock, Crown } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ThumbsUp,
  ThumbsDown,
  CalendarDays,
  Users,
  RefreshCw,
  Trophy,
} from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import PredictionComments from "@/components/PredictionComments";

type Match = {
  id: string;
  home_team: string;
  away_team: string;
  league: string;
  match_date: string;
  market: string;
  odds: number;
};

type VoteCounts = {
  up: number;
  down: number;
};

type ActiveContributor = {
  username: string;
  votes: number;
  comments: number;
  total: number;
};

function getLocalDate() {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function CommunityPicksPage() {

  // PREMIUM ACCESS
  const {
  hasPremium,
  loading: userLoading,
} = useUser();

  const isPremiumMarket = (market: string) => {
    const premiumMarkets = ["Over 2.5", "BTTS"];

    return premiumMarkets.includes(market?.trim());
  };

  // EXISTING STATES
  const [matches, setMatches] = useState<Match[]>([]);

  const [voteCounts, setVoteCounts] = useState<
    Record<string, VoteCounts>
  >({});

  const [myVotes, setMyVotes] = useState<Record<string, string>>({});

  const [commentCounts, setCommentCounts] = useState<
  Record<string, number>
>({});

  const [userId, setUserId] = useState<string | null>(null);

  const [selectedDate, setSelectedDate] = useState(getLocalDate());
  const [selectedLeague, setSelectedLeague] = useState("All");
  const [selectedMarket, setSelectedMarket] = useState("All");

  const [activeTab, setActiveTab] = useState<
    "all" | "favourites" | "most-voted"
  >("all");

  const [sortBy, setSortBy] = useState("default");

  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [contributors, setContributors] = useState<ActiveContributor[]>([]);
const [activeContributorCount, setActiveContributorCount] = useState(0);
const [contributorsLoading, setContributorsLoading] = useState(true);

  // AUTHENTICATION
  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setUserId(data.session?.user.id ?? null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // FETCH MATCHES
  const fetchMatches = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("matches")
      .select(
        "id, home_team, away_team, league, match_date, market, odds"
      )
      .eq("match_date", selectedDate)
      .order("league", { ascending: true });

    if (error) {
      console.error("Community picks error:", error);
      setError("Unable to load predictions. Please try again.");
      setMatches([]);
      setLoading(false);
      return;
    }

    setMatches((data || []) as Match[]);

    setSelectedLeague("All");
    setSelectedMarket("All");

    setLoading(false);
  }, [selectedDate]);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  // FETCH VOTES
  const fetchVotes = useCallback(async () => {
    if (!matches.length) {
      setVoteCounts({});
      setMyVotes({});
      return;
    }

    const ids = matches.map((match) => match.id);

    const { data: counts, error: countError } = await supabase.rpc(
      "get_prediction_vote_counts",
      { p_match_ids: ids }
    );

    if (countError) {
      console.error("Vote count error:", countError);
      setError("Unable to load community votes.");
      return;
    }

    const countMap: Record<string, VoteCounts> = {};

    ids.forEach((id) => {
      countMap[id] = { up: 0, down: 0 };
    });

    (counts || []).forEach((item: any) => {
      countMap[item.match_id] = {
        up: Number(item.up_votes),
        down: Number(item.down_votes),
      };
    });

    setVoteCounts(countMap);

    if (userId) {
      const { data, error: voteError } = await supabase
        .from("prediction_votes")
        .select("match_id, vote")
        .in("match_id", ids);

      if (voteError) {
        console.error("My votes error:", voteError);
        return;
      }

      const userVoteMap: Record<string, string> = {};

      (data || []).forEach((item: any) => {
        userVoteMap[item.match_id] = item.vote;
      });

      setMyVotes(userVoteMap);
    } else {
      setMyVotes({});
    }
  }, [matches, userId]);

  useEffect(() => {
    fetchVotes();
  }, [fetchVotes]);

  // FETCH COMMENT COUNTS
const fetchCommentCounts = useCallback(async () => {
  if (!matches.length) {
    setCommentCounts({});
    return;
  }

  const ids = matches.map((match) => match.id);

  const { data, error } = await supabase.rpc(
    "get_prediction_comment_counts",
    { p_match_ids: ids }
  );

  if (error) {
    console.error("Comment count error:", error);
    return;
  }

  const countMap: Record<string, number> = {};

  ids.forEach((id) => {
    countMap[id] = 0;
  });

  (data || []).forEach((item: any) => {
    countMap[item.match_id] = Number(item.comment_count);
  });

  setCommentCounts(countMap);
}, [matches]);

useEffect(() => {
  fetchCommentCounts();
}, [fetchCommentCounts]);
// FETCH MOST ACTIVE USERS
const fetchActiveContributors = useCallback(async () => {
  setContributorsLoading(true);

  try {
    const response = await fetch(
      "/api/community/active-contributors",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Unable to load contributors");
    }

    const data = await response.json();

    setContributors(data.contributors || []);
    setActiveContributorCount(data.activeContributorCount || 0);
  } catch (error) {
    console.error("Contributor loading error:", error);
  } finally {
    setContributorsLoading(false);
  }
}, []);

useEffect(() => {
  fetchActiveContributors();
}, [fetchActiveContributors]);

  // VOTING
  const handleVote = async (
    matchId: string,
    vote: "up" | "down"
  ) => {
    if (!userId) {
  window.location.href = "/login";
  return;
}

if (userLoading) return;

const selectedMatch = matches.find(
  (match) => match.id === matchId
);

if (
  selectedMatch &&
  isPremiumMarket(selectedMatch.market) &&
  !hasPremium
) {
  setError("This is a Premium prediction. Upgrade to vote.");
  return;
}

if (voting) return;

    setVoting(matchId);
    setError("");

    const existingVote = myVotes[matchId];

    let result;

    if (existingVote === vote) {
      result = await supabase
        .from("prediction_votes")
        .delete()
        .eq("match_id", matchId)
        .eq("user_id", userId);
    } else {
      result = await supabase
        .from("prediction_votes")
        .upsert(
          {
            match_id: matchId,
            user_id: userId,
            vote,
          },
          { onConflict: "match_id,user_id" }
        );
    }

    if (result.error) {
      console.error("Voting error:", result.error);
      setError("Your vote could not be saved. Please try again.");
    } else {
      await fetchVotes();
    }

    setVoting(null);
  };

  // FILTER OPTIONS
  const leagues = [
    "All",
    ...Array.from(
      new Set(matches.map((m) => m.league).filter(Boolean))
    ),
  ];

  const markets = [
    "All",
    ...Array.from(
      new Set(matches.map((m) => m.market).filter(Boolean))
    ),
  ];

  // ORIGINAL FILTERS
  const filteredMatches = matches.filter((match) => {
    return (
      (selectedLeague === "All" ||
        match.league === selectedLeague) &&
      (selectedMarket === "All" ||
        match.market === selectedMarket)
    );
  });

  // COMMUNITY DISCOVERY TABS
  const displayedMatches = filteredMatches
    .filter((match) => {
      const votes = voteCounts[match.id] || {
        up: 0,
        down: 0,
      };

      const total = votes.up + votes.down;

      const approval = total
        ? (votes.up / total) * 100
        : 0;

      if (activeTab === "favourites") {
        return total >= 20 && approval >= 80;
      }

      return true;
    })
    .sort((a, b) => {
      const votesA = voteCounts[a.id] || { up: 0, down: 0 };
      const votesB = voteCounts[b.id] || { up: 0, down: 0 };

      const totalA = votesA.up + votesA.down;
      const totalB = votesB.up + votesB.down;

      const approvalA = totalA
        ? votesA.up / totalA
        : 0;

      const approvalB = totalB
        ? votesB.up / totalB
        : 0;

      if (activeTab === "most-voted") {
        return totalB - totalA;
      }

      if (activeTab === "favourites") {
        return approvalB - approvalA;
      }

      if (sortBy === "most-voted") {
        return totalB - totalA;
      }

      if (sortBy === "highest-approval") {
        return approvalB - approvalA;
      }

      return 0;
    });

  // SUMMARY STATISTICS
  const totalVotes = Object.values(voteCounts).reduce(
    (sum, votes) => sum + votes.up + votes.down,
    0
  );

  const totalUp = Object.values(voteCounts).reduce(
    (sum, votes) => sum + votes.up,
    0
  );

  const selectedDateLabel = new Date(
    `${selectedDate}T00:00:00`
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-gray-950 text-white px-3 sm:px-4 py-6 sm:py-8">

      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-7">

        
{/* BACK TO HOME */}
<div className="flex justify-start">
  <Link
    href="/"
    className="inline-flex items-center gap-2 rounded-lg border border-gray-800 bg-gray-900 px-3 py-2 text-sm font-medium text-gray-300 transition hover:border-emerald-500/50 hover:text-emerald-400"
  >
    <span>←</span>
    Back to GoalSense Home
  </Link>
</div>

{/* PAGE HEADER */}
<div className="text-center space-y-2">


          <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold">
            <Users size={17} />
            GOALSENSE COMMUNITY
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Community <span className="text-emerald-400">Picks</span>
          </h1>

          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Explore football predictions and see what
            the GoalSense community thinks about each pick.
          </p>

        </div>

        {/* SUMMARY */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-2.5 sm:p-3 text-center">
            <p className="text-xl sm:text-2xl font-bold text-emerald-400">
              {matches.length}
            </p>
            <p className="text-[11px] text-gray-400">
              Predictions
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-2.5 sm:p-3 text-center">
            <p className="text-xl sm:text-2xl font-bold text-white">
              {totalVotes.toLocaleString()}
            </p>
            <p className="text-[11px] text-gray-400">
              Total Votes
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-2.5 sm:p-3 text-center">
            <p className="text-xl sm:text-2xl font-bold text-emerald-400">
              {totalVotes
                ? Math.round((totalUp / totalVotes) * 100)
                : 0}%
            </p>
            <p className="text-[11px] text-gray-400">
              Community Approval
            </p>
          </div>

        </div>


{/* COMMUNITY CHAMPIONS */}
<div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-5 space-y-4">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      <Trophy className="text-emerald-400" size={20} />
      <div>
        <h2 className="font-bold text-base">Community Champions</h2>
        <p className="text-xs text-gray-400">
          Our most active community members
        </p>
      </div>
    </div>

    <span className="text-xs text-gray-400">
      {activeContributorCount} contributors
    </span>
  </div>

  {contributorsLoading ? (
    <p className="text-sm text-gray-400 text-center py-4">
      Loading community champions...
    </p>
  ) : contributors.length === 0 ? (
    <p className="text-sm text-gray-400 text-center py-4">
      No contributor activity yet.
    </p>
  ) : (
    <div className="space-y-2">
      {contributors.map((person, index) => (
        <div
          key={person.username}
          className="flex items-center justify-between gap-3 bg-gray-800/60 rounded-lg px-3 py-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className={`font-bold text-sm w-6 text-center ${
              index === 0
                ? "text-yellow-400"
                : index === 1
                ? "text-gray-300"
                : index === 2
                ? "text-amber-600"
                : "text-gray-500"
            }`}>
              #{index + 1}
            </span>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {person.username}
              </p>
              <p className="text-[11px] text-gray-400">
                {person.votes} votes · {person.comments} comments
              </p>
            </div>
          </div>

          <span className="text-emerald-400 font-bold text-sm whitespace-nowrap">
            {person.total} activity
          </span>
        </div>
      ))}
    </div>
  )}
</div>


        {/* DATE AND FILTERS */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 sm:p-4 space-y-4">

          <div>
            <label className="text-xs text-gray-400 flex items-center gap-2 mb-2">
              <CalendarDays size={14} />
              Select Match Date
            </label>

            <input
  type="date"
  value={selectedDate}
  onChange={(e) => setSelectedDate(e.target.value)}
  className="block w-full sm:w-auto min-w-0 max-w-full box-border appearance-none bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white"
/>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">

            <div>
              <label className="text-xs text-gray-400 mb-2 block">
                League
              </label>

              <select
                value={selectedLeague}
                onChange={(e) => setSelectedLeague(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm"
              >
                {leagues.map((league) => (
                  <option key={league} value={league}>
                    {league === "All" ? "All Leagues" : league}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-400 mb-2 block">
                Prediction Market
              </label>

              <select
                value={selectedMarket}
                onChange={(e) => setSelectedMarket(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm"
              >
                {markets.map((market) => (
                  <option key={market} value={market}>
                    {market === "All" ? "All Markets" : market}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button
            onClick={fetchMatches}
            disabled={loading}
            className="text-xs text-emerald-400 flex items-center gap-2 hover:text-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <RefreshCw
              size={13}
              className={loading ? "animate-spin" : ""}
            />
            {loading ? "Refreshing..." : "Refresh predictions"}
          </button>

        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm">
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading ? (

          <div className="text-center py-16 text-gray-400">
            <RefreshCw className="animate-spin mx-auto mb-3" size={25} />
            Loading community predictions...
          </div>

        ) : (

          <>

            {/* SECTION HEADER */}
            <div className="flex justify-between items-center">

              <h2 className="font-bold text-lg">
                {activeTab === "all"
                  ? `Predictions for ${selectedDateLabel}`
                  : activeTab === "favourites"
                  ? "Community Favourites"
                  : "Most Voted Predictions"}
              </h2>

              <span className="text-xs text-gray-400">
                {displayedMatches.length} picks
              </span>

            </div>

            {/* COMMUNITY DISCOVERY TABS */}
            <div className="space-y-3">

              <div className="grid grid-cols-3 gap-2">

                <button
                  onClick={() => setActiveTab("all")}
                  className={`rounded-lg py-2.5 sm:py-3 px-1.5 sm:px-2 text-[11px] sm:text-sm font-semibold border transition ${
                    activeTab === "all"
                      ? "bg-emerald-500/15 border-emerald-500 text-emerald-400"
                      : "bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600"
                  }`}
                >
                  All Picks
                </button>

                <button
                  onClick={() => setActiveTab("favourites")}
                  className={`rounded-lg py-2.5 sm:py-3 px-1.5 sm:px-2 text-[11px] sm:text-sm font-semibold border transition ${
                    activeTab === "favourites"
                      ? "bg-emerald-500/15 border-emerald-500 text-emerald-400"
                      : "bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600"
                  }`}
                >
                  🏆 Favourites
                </button>

                <button
                  onClick={() => setActiveTab("most-voted")}
                  className={`rounded-lg py-2.5 sm:py-3 px-1.5 sm:px-2 text-[11px] sm:text-sm font-semibold border transition ${
                    activeTab === "most-voted"
                      ? "bg-emerald-500/15 border-emerald-500 text-emerald-400"
                      : "bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600"
                  }`}
                >
                  🔥 Most Voted
                </button>

              </div>

              {activeTab === "all" && (
                <div className="flex justify-end">

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-xs text-gray-300"
                  >
                    <option value="default">Default Order</option>
                    <option value="most-voted">Most Votes</option>
                    <option value="highest-approval">Highest Approval</option>
                  </select>

                </div>
              )}

            </div>

            {/* EMPTY STATE OR PREDICTION CARDS */}
            {displayedMatches.length === 0 ? (

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-7 sm:p-10 text-center">

                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CalendarDays className="text-emerald-400" size={26} />
                </div>

                <h3 className="font-bold text-lg sm:text-xl text-white">
                  {matches.length === 0
                    ? "No Predictions Available"
                    : activeTab === "favourites"
                    ? "No Community Favourites Yet"
                    : "No Matching Predictions"}
                </h3>

                <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto leading-relaxed">
                  {matches.length === 0
                    ? `There are no predictions available for ${selectedDateLabel}. Try selecting another match date.`
                    : activeTab === "favourites"
                    ? "Community Favourites appear when a prediction receives at least 20 votes and maintains 80% approval. Check back as more people vote."
                    : "No predictions match your current league and market filters. Try adjusting your filters to explore more picks."}
                </p>

                {matches.length === 0 ? (

                  <button
                    onClick={() => setSelectedDate(getLocalDate())}
                    className="mt-5 px-5 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white text-sm font-semibold hover:border-emerald-500 transition"
                  >
                    View Today's Predictions
                  </button>

                ) : activeTab === "favourites" ? (

                  <button
                    onClick={() => setActiveTab("all")}
                    className="mt-5 px-5 py-2.5 rounded-lg bg-emerald-500 text-black text-sm font-bold hover:bg-emerald-400 transition"
                  >
                    Explore All Picks
                  </button>

                ) : (

                  <button
                    onClick={() => {
                      setSelectedLeague("All");
                      setSelectedMarket("All");
                    }}
                    className="mt-5 px-5 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white text-sm font-semibold hover:border-emerald-500 transition"
                  >
                    Clear Filters
                  </button>

                )}

              </div>

            ) : (

              /* PREDICTION CARDS */
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

                {displayedMatches.map((match) => {

                  const votes = voteCounts[match.id] || {
                    up: 0,
                    down: 0,
                  };

                  const total = votes.up + votes.down;

                  const approval = total
                    ? Math.round((votes.up / total) * 100)
                    : 0;

                  const myVote = myVotes[match.id];

                  const lockedPremium =
  isPremiumMarket(match.market) &&
  (userLoading || !hasPremium);

                  const popular =
                    total >= 20 && approval >= 80;

                  return (

                    <div
                      key={match.id}
                      className="bg-gray-900 border border-gray-800 rounded-xl p-3.5 sm:p-4 hover:border-emerald-500/40 transition-all duration-200 space-y-4"
                    >

                      {/* MATCH DETAILS */}
                      <div>

                        <div className="flex justify-between gap-2">

                          <span className="text-[10px] text-gray-500 uppercase tracking-wide">
                            {match.league}
                          </span>

                          {popular && (
                            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                              <Trophy size={12} />
                              Community Favourite
                            </span>
                          )}

                        </div>

                        <h3 className="font-bold text-base mt-2">
                          {match.home_team}
                          <span className="text-gray-500 mx-2">
                            vs
                          </span>
                          {match.away_team}
                        </h3>

                      </div>

                      {/* PREDICTION */}
<div className="bg-gray-800/70 rounded-lg p-3">
  {lockedPremium ? (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-[10px] text-gray-400">
          PREMIUM PREDICTION
        </p>
        <p className="text-emerald-400 font-semibold text-sm mt-1 flex items-center gap-2">
          <Lock size={14} />
          Locked Market
        </p>
      </div>

      <div className="text-right">
        <p className="text-[10px] text-gray-400">ODDS</p>
        <p className="font-bold text-gray-500">••••</p>
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[10px] text-gray-400">
          COMMUNITY PREDICTION
        </p>
        <p className="text-emerald-400 font-semibold text-sm mt-1">
          {match.market}
        </p>
      </div>

      <div className="text-right">
        <p className="text-[10px] text-gray-400">ODDS</p>
        <p className="font-bold text-white">
          {Number(match.odds).toFixed(2)}
        </p>
      </div>
    </div>
  )}
</div>

                      {/* COMMUNITY VOTES */}
                      <div className="space-y-2">

                        <div className="flex justify-between text-xs">

                          <span className="text-emerald-400">
                            👍 {votes.up} ({approval}%)
                          </span>

                          <span className="text-red-400">
                            👎 {votes.down} ({total ? 100 - approval : 0}%)
                          </span>

                        </div>

                        <div className="flex h-2 overflow-hidden rounded-full bg-gray-700">

                          <div
                            className="bg-emerald-500 transition-all"
                            style={{ width: `${approval}%` }}
                          />

                          <div
                            className="bg-red-500 transition-all"
                            style={{
                              width: total ? `${100 - approval}%` : "0%",
                            }}
                          />

                        </div>

                        <p className="text-[10px] text-gray-500 text-center">
                          {total} community votes
                        </p>

                      </div>

                      {/* VOTING BUTTONS */}
{lockedPremium ? (
  <Link
    href="/pricing"
    className="flex items-center justify-center gap-2 w-full rounded-lg py-3 bg-emerald-500 text-black text-sm font-bold hover:bg-emerald-400 transition"
  >
    <Crown size={16} />
    Upgrade to Premium
  </Link>
) : (
  <>
    <div className="grid grid-cols-2 gap-2">
      <button
        disabled={voting === match.id}
        onClick={() => handleVote(match.id, "up")}
        className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold border transition disabled:opacity-50 ${
          myVote === "up"
            ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
            : "bg-gray-800 border-gray-700 text-gray-300 hover:border-emerald-500 hover:text-emerald-400"
        }`}
      >
        <ThumbsUp size={16} />
        {voting === match.id
          ? "Saving..."
          : myVote === "up"
          ? "Voted"
          : "Thumbs Up"}
      </button>

      <button
        disabled={voting === match.id}
        onClick={() => handleVote(match.id, "down")}
        className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold border transition disabled:opacity-50 ${
          myVote === "down"
            ? "bg-red-500/20 border-red-500 text-red-400"
            : "bg-gray-800 border-gray-700 text-gray-300 hover:border-red-500 hover:text-red-400"
        }`}
      >
        <ThumbsDown size={16} />
        {voting === match.id
          ? "Saving..."
          : myVote === "down"
          ? "Voted"
          : "Thumbs Down"}
      </button>
    </div>

    {!userId && (
      <p className="text-center text-[11px] text-gray-500">
        <Link
          href="/login"
          className="text-emerald-400 hover:underline"
        >
          Login
        </Link>{" "}
        to cast your vote.
      </p>
    )}
  </>
)}

{/* PREDICTION COMMENTS */}
<PredictionComments
  matchId={match.id}
  userId={userId}
  isLocked={lockedPremium}
  commentCount={commentCounts[match.id] || 0}
  onCountChange={(count) =>
    setCommentCounts((current) => ({
      ...current,
      [match.id]: count,
    }))
  }
/>

                    </div>
                  );
                })}

              </div>

            )}

          </>

        )}

        <p className="text-center text-xs text-gray-500 pt-4">
          Community votes represent user opinions, not guaranteed match outcomes.
        </p>

      </div>

    </main>
  );
}
