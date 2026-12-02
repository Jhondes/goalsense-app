
"use client";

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

function getLocalDate() {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function CommunityPicksPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [voteCounts, setVoteCounts] = useState<
    Record<string, VoteCounts>
  >({});
  const [myVotes, setMyVotes] = useState<Record<string, string>>({});

  const [userId, setUserId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(getLocalDate());
  const [selectedLeague, setSelectedLeague] = useState("All");
  const [selectedMarket, setSelectedMarket] = useState("All");

  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Get authenticated user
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

  // Fetch predictions for selected date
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

    const fetchedMatches = (data || []) as Match[];

    setMatches(fetchedMatches);

    // Reset filters when changing date
    setSelectedLeague("All");
    setSelectedMarket("All");

    setLoading(false);
  }, [selectedDate]);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  // Fetch public vote counts and current user's votes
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

  // Submit, change or remove a vote
  const handleVote = async (
    matchId: string,
    vote: "up" | "down"
  ) => {
    if (!userId) {
      window.location.href = "/login";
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

  // Available filters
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

  const filteredMatches = matches.filter((match) => {
    return (
      (selectedLeague === "All" ||
        match.league === selectedLeague) &&
      (selectedMarket === "All" ||
        match.market === selectedMarket)
    );
  });

  const totalVotes = Object.values(voteCounts).reduce(
    (sum, votes) => sum + votes.up + votes.down,
    0
  );

  const totalUp = Object.values(voteCounts).reduce(
    (sum, votes) => sum + votes.up,
    0
  );

  return (
    <main className="min-h-screen bg-gray-950 text-white px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-7">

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
            Explore today's football predictions and see what
            the GoalSense community thinks about each pick.
          </p>
        </div>

        {/* SUMMARY */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-emerald-400">
              {matches.length}
            </p>
            <p className="text-[11px] text-gray-400">Predictions</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-white">
              {totalVotes.toLocaleString()}
            </p>
            <p className="text-[11px] text-gray-400">Total Votes</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-emerald-400">
              {totalVotes
                ? Math.round((totalUp / totalVotes) * 100)
                : 0}%
            </p>
            <p className="text-[11px] text-gray-400">Community Approval</p>
          </div>
        </div>

        {/* DATE AND FILTERS */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-4">

          <div>
            <label className="text-xs text-gray-400 flex items-center gap-2 mb-2">
              <CalendarDays size={14} />
              Select Match Date
            </label>

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full sm:w-auto bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white"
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
            onClick={() => {
              fetchMatches();
              fetchVotes();
            }}
            className="text-xs text-emerald-400 flex items-center gap-2 hover:text-emerald-300"
          >
            <RefreshCw size={13} />
            Refresh predictions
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
        ) : filteredMatches.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 text-center">
            <CalendarDays className="mx-auto text-gray-600 mb-3" size={35} />
            <h3 className="font-semibold text-lg">
              No Predictions Found
            </h3>
            <p className="text-sm text-gray-400 mt-2">
              No predictions are available for this date and filter.
            </p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg">
                Today's Predictions
              </h2>
              <span className="text-xs text-gray-400">
                {filteredMatches.length} picks
              </span>
            </div>

            {/* PREDICTION CARDS */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMatches.map((match) => {
                const votes = voteCounts[match.id] || {
                  up: 0,
                  down: 0,
                };

                const total = votes.up + votes.down;

                const approval = total
                  ? Math.round((votes.up / total) * 100)
                  : 0;

                const myVote = myVotes[match.id];

                const popular =
                  total >= 20 && approval >= 80;

                return (
                  <div
                    key={match.id}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-emerald-500/40 transition space-y-4"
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
                        <span className="text-gray-500 mx-2">vs</span>
                        {match.away_team}
                      </h3>
                    </div>

                    {/* PREDICTION */}
                    <div className="flex items-center justify-between bg-gray-800/70 rounded-lg p-3">
                      <div>
                        <p className="text-[10px] text-gray-400">
                          COMMUNITY PREDICTION
                        </p>
                        <p className="text-emerald-400 font-semibold text-sm mt-1">
                          {match.market}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] text-gray-400">
                          ODDS
                        </p>
                        <p className="font-bold text-white">
                          {Number(match.odds).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* COMMUNITY VOTES */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-emerald-400">
                          👍 {votes.up} ({approval}%)
                        </span>

                        <span className="text-red-400">
                          👎 {votes.down} ({100 - approval}%)
                        </span>
                      </div>

                      <div className="flex h-2 overflow-hidden rounded-full bg-gray-700">
                        <div
                          className="bg-emerald-500 transition-all"
                          style={{ width: `${approval}%` }}
                        />
                        <div className="bg-red-500 flex-1" />
                      </div>

                      <p className="text-[10px] text-gray-500 text-center">
                        {total} community votes
                      </p>
                    </div>

                    {/* VOTING BUTTONS */}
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
                        {myVote === "up" ? "Voted" : "Thumbs Up"}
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
                        {myVote === "down" ? "Voted" : "Thumbs Down"}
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
                  </div>
                );
              })}
            </div>
          </>
        )}

        <p className="text-center text-xs text-gray-500 pt-4">
          Community votes represent user opinions, not guaranteed match outcomes.
        </p>

      </div>
    </main>
  );
}
