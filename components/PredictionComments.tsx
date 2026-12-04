
"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Send, Trash2, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

type Comment = {
  id: string;
  user_id: string;
  content: string;
  created_at: string;
};

type Props = {
  matchId: string;
  userId: string | null;
  isLocked: boolean;
  commentCount: number;
  onCountChange: (count: number) => void;
};

export default function PredictionComments({
  matchId,
  userId,
  isLocked,
  commentCount,
  onCountChange,
}: Props) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  const loadComments = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("prediction_comments")
      .select("id, user_id, content, created_at")
      .eq("match_id", matchId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Comments loading error:", error);
      setError("Unable to load comments. Please try again.");
    } else {
      const loadedComments = (data || []) as Comment[];

setComments(loadedComments);
onCountChange(loadedComments.length);
setLoaded(true);
    }

    setLoading(false);
  };

  const toggleComments = async () => {
    const nextExpanded = !expanded;
    setExpanded(nextExpanded);

    if (nextExpanded && !loaded) {
      await loadComments();
    }
  };

  const submitComment = async () => {
    const trimmedContent = content.trim();

    if (!userId) return;

    if (!trimmedContent || submitting || isLocked) return;

    if (trimmedContent.length > 1000) {
      setError("Comments cannot exceed 1,000 characters.");
      return;
    }

    setSubmitting(true);
    setError("");

    const { error } = await supabase
      .from("prediction_comments")
      .insert({
        match_id: matchId,
        user_id: userId,
        content: trimmedContent,
      });

    if (error) {
      console.error("Comment submission error:", error);
      setError(
        error.code === "42501"
          ? "You don't have permission to comment on this prediction."
          : "Your comment could not be posted. Please try again."
      );
    } else {
  setContent("");
  await loadComments();
}

    setSubmitting(false);
  };

  const deleteComment = async (commentId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this comment?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("prediction_comments")
      .delete()
      .eq("id", commentId)
      .eq("user_id", userId);

    if (error) {
      console.error("Comment deletion error:", error);
      setError("Unable to delete comment. Please try again.");
      return;
    }

    setComments((current) => {
  const updatedComments = current.filter(
    (comment) => comment.id !== commentId
  );

  onCountChange(updatedComments.length);

  return updatedComments;
});
  };

  return (
    <div className="border-t border-gray-800 pt-3 space-y-3">
      <button
        type="button"
        onClick={toggleComments}
        className="flex w-full items-center justify-between text-sm text-gray-300 hover:text-emerald-400 transition"
      >
        <span className="flex items-center gap-2">
  <MessageCircle size={16} />
  Discussion

  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
    {commentCount}
  </span>
</span>

        <span className="text-xs text-gray-500">
          {expanded ? "Hide" : "View comments"}
        </span>
      </button>

      {expanded && (
        <div className="space-y-3">
          {loading ? (
            <div className="flex justify-center py-4 text-gray-400">
              <Loader2 size={20} className="animate-spin" />
            </div>
          ) : (
            <>
              {comments.length === 0 ? (
                <p className="text-xs text-gray-500 text-center py-3">
                  No comments yet. Start the discussion!
                </p>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="bg-gray-800/60 rounded-lg p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-emerald-400">
                          {comment.user_id === userId
                            ? "You"
                            : "Community member"}
                        </span>

                        <span className="text-[10px] text-gray-500">
                          {new Date(comment.created_at).toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                            }
                          )}
                        </span>
                      </div>

                      <p className="text-sm text-gray-300 whitespace-pre-wrap break-words">
                        {comment.content}
                      </p>

                      {comment.user_id === userId && (
                        <button
                          type="button"
                          onClick={() => deleteComment(comment.id)}
                          className="flex items-center gap-1 text-[11px] text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={12} />
                          Delete
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {isLocked ? (
                <Link
                  href="/pricing"
                  className="block text-center rounded-lg bg-emerald-500 py-2.5 text-sm font-bold text-black hover:bg-emerald-400 transition"
                >
                  Upgrade to comment
                </Link>
              ) : userId ? (
                <div className="space-y-2">
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    maxLength={1000}
                    rows={3}
                    placeholder="Share your thoughts on this prediction..."
                    className="w-full resize-none rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm text-white placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] text-gray-500">
                      {content.length}/1000
                    </span>

                    <button
                      type="button"
                      onClick={submitComment}
                      disabled={!content.trim() || submitting}
                      className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-black hover:bg-emerald-400 disabled:opacity-50 transition"
                    >
                      {submitting ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Send size={15} />
                      )}
                      {submitting ? "Posting..." : "Post comment"}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-center text-xs text-gray-500">
                  <Link
                    href="/login"
                    className="text-emerald-400 hover:underline"
                  >
                    Login
                  </Link>{" "}
                  to join the discussion.
                </p>
              )}
            </>
          )}

          {error && (
            <p className="text-xs text-red-400">{error}</p>
          )}
        </div>
      )}
    </div>
  );
}
