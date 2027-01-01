'use client';

import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ContributionDay,
  ContributionsPayload,
} from '@/lib/github-contributions';

interface FormattedDay extends ContributionDay {
  idx: number;
  formattedDate: string;
}

// ── Constants ───────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-ink/[0.08] border border-ink/[0.06]',
  1: 'bg-[#0e4429]/90 border border-[#1a5c3a]/50 dark:bg-[#0e4429]',
  2: 'bg-[#006d32]/90 border border-[#0b8040]/50 dark:bg-[#006d32]',
  3: 'bg-[#26a641] border border-[#34b850]/50',
  4: 'bg-[#39d353] border border-[#5be072]/60',
};

// ── Calendar Helpers ────────────────────────────────────────────────────────

function formatDateLabel(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function buildWeeks(days: ContributionDay[]) {
  if (days.length === 0) {
    return {
      weeks: [] as (FormattedDay | null)[][],
      months: [] as { label: string; col: number }[],
      formattedDays: [] as FormattedDay[],
    };
  }

  const formattedDays: FormattedDay[] = days.map((day, idx) => ({
    ...day,
    idx,
    formattedDate: formatDateLabel(day.date),
  }));

  const firstParts = days[0].date.split('-').map(Number);
  const firstDate = new Date(Date.UTC(firstParts[0], firstParts[1] - 1, firstParts[2]));
  const startDow = firstDate.getUTCDay();

  const padded: (FormattedDay | null)[] = [
    ...Array.from({ length: startDow }, () => null),
    ...formattedDays,
  ];

  const weeks: (FormattedDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const months: { label: string; col: number }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, colIdx) => {
    const firstValid = week.find((d) => d !== null);
    if (!firstValid) return;
    const monthIdx = Number(firstValid.date.split('-')[1]) - 1;
    if (monthIdx !== lastMonth) {
      if (months.length === 0 || colIdx - months[months.length - 1].col >= 3) {
        months.push({ label: MONTH_NAMES[monthIdx] ?? '', col: colIdx });
      }
      lastMonth = monthIdx;
    }
  });

  return { weeks, months, formattedDays };
}

// ── Grid Subcomponent ───────────────────────────────────────────────────────

const ContributionGrid = memo(function ContributionGrid({
  weeks,
  months,
  total,
  onSelectIdx,
  onClear,
}: {
  weeks: (FormattedDay | null)[][];
  months: { label: string; col: number }[];
  total: number;
  onSelectIdx: (idx: number) => void;
  onClear: () => void;
}) {
  const handleEvent = useCallback(
    (e: React.SyntheticEvent<HTMLDivElement>) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        '[data-day-idx]'
      );
      if (!target) return;
      const idx = Number(target.dataset.dayIdx);
      if (!Number.isNaN(idx)) onSelectIdx(idx);
    },
    [onSelectIdx]
  );

  return (
    <div className="overflow-x-auto pb-2">
      <div
        className="min-w-[680px]"
        role="img"
        aria-label={`GitHub contribution calendar for @kbimsara: ${total.toLocaleString()} contributions in the last year`}
      >
        <div className="flex items-center gap-2 mb-2 text-[11px] font-mono text-ink-soft" aria-hidden="true">
          <div className="w-7 flex-shrink-0" />
          <div className="flex-1 relative h-4">
            {months.map((m) => (
              <span
                key={`${m.label}-${m.col}`}
                style={{ left: `${(m.col / weeks.length) * 100}%` }}
                className="absolute top-0 whitespace-nowrap"
              >
                {m.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-stretch gap-2">
          <div className="w-7 flex-shrink-0 flex flex-col justify-between py-[2px] text-[10px] font-mono text-ink-soft select-none" aria-hidden="true">
            <span className="h-3 leading-3 opacity-0">Sun</span>
            <span className="h-3 leading-3">Mon</span>
            <span className="h-3 leading-3 opacity-0">Tue</span>
            <span className="h-3 leading-3">Wed</span>
            <span className="h-3 leading-3 opacity-0">Thu</span>
            <span className="h-3 leading-3">Fri</span>
            <span className="h-3 leading-3 opacity-0">Sat</span>
          </div>

          <div
            className="flex-1 grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
            onClick={handleEvent}
            onMouseOver={handleEvent}
            onMouseLeave={onClear}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                {week.map((day, dIdx) =>
                  day ? (
                    <span
                      key={day.date}
                      data-day-idx={day.idx}
                      title={`${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${day.formattedDate}`}
                      className={`block aspect-square w-full rounded-[3px] md:transition-transform md:duration-100 md:hover:scale-125 cursor-pointer ${LEVEL_CLASSES[day.level]}`}
                    />
                  ) : (
                    <span
                      key={`empty-${wIdx}-${dIdx}`}
                      className="block aspect-square w-full rounded-[3px]"
                    />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

// ── Main Component ──────────────────────────────────────────────────────────

export default function GitHubContributions({
  initialData = null,
}: {
  initialData?: ContributionsPayload | null;
}) {
  const hasInitialData =
    Array.isArray(initialData?.days) && initialData.days.length > 0;
  const [data, setData] = useState<ContributionsPayload | null>(
    hasInitialData ? initialData : null
  );
  const [loading, setLoading] = useState(!hasInitialData);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (hasInitialData) return;

    let active = true;

    const load = async () => {
      try {
        const res = await fetch('/api/github-contributions');
        if (!res.ok) throw new Error('failed');
        const json = (await res.json()) as ContributionsPayload;
        if (active && Array.isArray(json.days) && json.days.length > 0) {
          setData(json);
        }
      } catch {
        // fail gracefully
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [hasInitialData]);

  const { weeks, months, formattedDays } = useMemo(
    () => buildWeeks(data?.days ?? []),
    [data?.days]
  );

  const handleClear = useCallback(() => setHoveredIdx(null), []);
  const hovered = hoveredIdx !== null ? formattedDays[hoveredIdx] ?? null : null;

  return (
    <section
      id="contributions"
      aria-labelledby="contributions-heading"
      className="pb-12 md:pb-16"
    >
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
          <div>
            <p className="font-mono text-[11px] text-accent tracking-wide uppercase mb-1">
              GitHub Activity
            </p>
            <h2
              id="contributions-heading"
              className="font-serif text-2xl sm:text-3xl text-ink leading-tight min-h-[32px] sm:min-h-[36px]"
            >
              {loading
                ? 'Loading contributions...'
                : data
                  ? `${data.total.toLocaleString()} contributions in the last year`
                  : 'GitHub Contributions'}
            </h2>
          </div>

          <a
            href="https://github.com/kbimsara"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="@kbimsara GitHub profile"
            className="font-mono text-xs text-ink-muted hover:text-accent transition-colors rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            @kbimsara ↗
          </a>
        </div>

        {/* Heatmap Container with reserved height to prevent CLS */}
        <div className="min-h-[214px] flex flex-col justify-center">
          {loading ? (
            <div className="h-[214px] rounded-2xl bg-paper/35 border border-rule animate-pulse" />
          ) : data && weeks.length > 0 ? (
            <div className="rounded-2xl border border-rule bg-paper/45 p-4 sm:p-5">
              <ContributionGrid
                weeks={weeks}
                months={months}
                total={data.total}
                onSelectIdx={setHoveredIdx}
                onClear={handleClear}
              />

              <div className="mt-3 pt-3 border-t border-rule/70 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-ink-soft">
                <span className="min-w-0">
                  {hovered
                    ? `${hovered.count} ${hovered.count === 1 ? 'contribution' : 'contributions'} on ${hovered.formattedDate}`
                    : 'Select or hover a day to inspect activity'}
                </span>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span>Less</span>
                  {([0, 1, 2, 3, 4] as const).map((lvl) => (
                    <span
                      key={lvl}
                      className={`inline-block w-3 h-3 rounded-[3px] ${LEVEL_CLASSES[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="min-h-[214px] rounded-2xl border border-rule bg-paper/35 p-5 flex items-center justify-between gap-4 text-xs text-ink-muted">
              <span>Live contribution graph is temporarily unavailable.</span>
              <a
                href="https://github.com/kbimsara"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Kavindu Bimsara GitHub profile"
                className="text-ink hover:text-accent underline underline-offset-4 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                View on GitHub ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
