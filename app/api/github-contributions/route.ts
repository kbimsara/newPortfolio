import { NextResponse } from 'next/server';

const GITHUB_USERNAME = 'kbimsara';

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionsPayload {
  username: string;
  total: number;
  days: ContributionDay[];
}

// ── Strategy 1: GitHub GraphQL API (when GITHUB_TOKEN is provided) ──────────

async function fetchViaGraphQL(token: string): Promise<ContributionsPayload | null> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'kbimsara-portfolio',
    },
    body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  const json = await res.json();
  const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar?.weeks) return null;

  const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };

  const days: ContributionDay[] = [];
  for (const week of calendar.weeks) {
    for (const day of week.contributionDays) {
      days.push({
        date: String(day.date),
        count: Number(day.contributionCount) || 0,
        level: levelMap[day.contributionLevel] ?? 0,
      });
    }
  }

  return {
    username: GITHUB_USERNAME,
    total: Number(calendar.totalContributions) || days.reduce((s, d) => s + d.count, 0),
    days,
  };
}

// ── Strategy 2: GitHub Public Contributions HTML Endpoint ───────────────────

async function fetchViaPublicHtml(): Promise<ContributionsPayload | null> {
  const res = await fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; kbimsara-portfolio/1.0)',
      Accept: 'text/html',
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  const html = await res.text();

  // Extract tooltip counts keyed by cell id (e.g. for="contribution-day-component-0-12")
  const tooltipCounts = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tipMatch[1];
    const text = tipMatch[2].replace(/<[^>]+>/g, '').trim();
    const numMatch = text.match(/(\d[\d,]*)\s+contribution/i);
    tooltipCounts.set(id, numMatch ? parseInt(numMatch[1].replace(/,/g, ''), 10) : 0);
  }

  // Extract each day cell's id, data-date, and data-level
  const days: ContributionDay[] = [];
  const tdRegex = /<td\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const date = tdMatch[1];
    const levelMatch = tag.match(/data-level="([0-4])"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    const level = (levelMatch ? Number(levelMatch[1]) : 0) as 0 | 1 | 2 | 3 | 4;
    const count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? 0) : 0;

    days.push({ date, count, level });
  }

  if (days.length === 0) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));

  const headingMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const parsedTotal = headingMatch
    ? parseInt(headingMatch[1].replace(/,/g, ''), 10)
    : days.reduce((sum, d) => sum + d.count, 0);

  return {
    username: GITHUB_USERNAME,
    total: parsedTotal,
    days,
  };
}

// ── Strategy 3: Public Contributions JSON Mirror Fallback ───────────────────

async function fetchViaFallbackApi(): Promise<ContributionsPayload | null> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
    {
      headers: { Accept: 'application/json' },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) return null;
  const json = (await res.json()) as {
    total?: { lastYear?: number };
    contributions?: { date: string; count: number; level: number }[];
  };

  if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
    return null;
  }

  const days: ContributionDay[] = json.contributions.map((c) => ({
    date: c.date,
    count: Number(c.count) || 0,
    level: Math.max(0, Math.min(4, Number(c.level) || 0)) as 0 | 1 | 2 | 3 | 4,
  }));

  const total =
    typeof json.total?.lastYear === 'number'
      ? json.total.lastYear
      : days.reduce((sum, d) => sum + d.count, 0);

  return {
    username: GITHUB_USERNAME,
    total,
    days,
  };
}

// ── Route Handler ───────────────────────────────────────────────────────────

export async function GET() {
  try {
    let data: ContributionsPayload | null = null;

    if (process.env.GITHUB_TOKEN) {
      data = await fetchViaGraphQL(process.env.GITHUB_TOKEN).catch(() => null);
    }

    if (!data) {
      data = await fetchViaPublicHtml().catch(() => null);
    }

    if (!data) {
      data = await fetchViaFallbackApi().catch(() => null);
    }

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
