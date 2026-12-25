
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

type ActivityRow = {
  user_id: string;
};

async function fetchAllActivity(
  supabase: ReturnType<typeof createClient>,
  table: "prediction_votes" | "prediction_comments"
): Promise<ActivityRow[]> {
  const rows: ActivityRow[] = [];
  const pageSize = 1000;
  const maxPages = 20;

  for (let page = 0; page < maxPages; page++) {
    const from = page * pageSize;
    const to = from + pageSize - 1;

    const { data, error } = await supabase
      .from(table)
      .select("user_id")
      .range(from, to);

    if (error) throw error;

    rows.push(...(data || []));

    if (!data || data.length < pageSize) break;
  }

  return rows;
}

export async function GET() {
  try {
    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        { error: "Server configuration is incomplete." },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const [votes, comments] = await Promise.all([
      fetchAllActivity(supabase, "prediction_votes"),
      fetchAllActivity(supabase, "prediction_comments"),
    ]);

    const activity = new Map<
      string,
      { votes: number; comments: number }
    >();

    votes.forEach(({ user_id }) => {
      if (!user_id) return;

      const current = activity.get(user_id) || {
        votes: 0,
        comments: 0,
      };

      current.votes++;
      activity.set(user_id, current);
    });

    comments.forEach(({ user_id }) => {
      if (!user_id) return;

      const current = activity.get(user_id) || {
        votes: 0,
        comments: 0,
      };

      current.comments++;
      activity.set(user_id, current);
    });

    const userIds = Array.from(activity.keys());

    if (!userIds.length) {
      return NextResponse.json({
        activeContributorCount: 0,
        contributors: [],
      });
    }

    // Match activity users with their existing profiles.
    const { data: profiles, error: profilesError } = await supabase
      .from("profiles")
      .select("id, email")
      .in("id", userIds);

    if (profilesError) throw profilesError;

    const emails = (profiles || [])
      .map((profile) => profile.email?.trim().toLowerCase())
      .filter((email): email is string => Boolean(email));

    // Retrieve saved usernames where available.
    const { data: users, error: usersError } = emails.length
      ? await supabase
          .from("users")
          .select("email, username")
          .in("email", emails)
      : { data: [], error: null };

    if (usersError) throw usersError;

    const usernameByEmail = new Map(
      (users || [])
        .filter((user) => user.email)
        .map((user) => [
          user.email.trim().toLowerCase(),
          user.username?.trim() || "",
        ])
    );

    const contributors = (profiles || [])
      .map((profile) => {
        const email = profile.email?.trim().toLowerCase();

        if (!email) return null;

        const savedUsername = usernameByEmail.get(email);

        // Use the saved username, or fall back to the email prefix.
        const username =
          savedUsername || email.split("@")[0];

        if (!username) return null;

        const counts = activity.get(profile.id);

        if (!counts) return null;

        return {
          username,
          votes: counts.votes,
          comments: counts.comments,
          total: counts.votes + counts.comments,
        };
      })
      .filter(
        (person): person is NonNullable<typeof person> =>
          person !== null
      )
      .sort((a, b) => b.total - a.total);

    return NextResponse.json(
      {
        activeContributorCount: contributors.length,
        contributors: contributors.slice(0, 5),
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Active contributors error:", error);

    return NextResponse.json(
      { error: "Unable to load active contributors." },
      { status: 500 }
    );
  }
}
