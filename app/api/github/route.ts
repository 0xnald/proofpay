// ---------------------------------------------------------------------------
// ProofPay – /api/github?username=<user>
// Server-side route to avoid leaking GITHUB_TOKEN to the client.
// ---------------------------------------------------------------------------

import { NextRequest, NextResponse } from "next/server";
import { fetchGitHubActivity } from "@/lib/github";

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get("username");

  if (!username) {
    return NextResponse.json(
      { error: "Missing 'username' query parameter." },
      { status: 400 }
    );
  }

  try {
    const data = await fetchGitHubActivity(
      username,
      process.env.GITHUB_TOKEN || undefined
    );
    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
