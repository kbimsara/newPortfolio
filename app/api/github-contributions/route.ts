import { NextResponse } from 'next/server';
import { fetchGitHubContributions } from '@/lib/github-contributions';

// ── Route Handler ───────────────────────────────────────────────────────────

export async function GET() {
  try {
    const data = await fetchGitHubContributions();

    if (!data) {
      return NextResponse.json(
        { error: 'Unable to load GitHub contributions' },
        { status: 502 }
      );
    }

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    });
  } catch (err) {
    console.error('GitHub contributions GET error:', err);
    return NextResponse.json(
      { error: 'Unable to load GitHub contributions' },
      { status: 500 }
    );
  }
}
