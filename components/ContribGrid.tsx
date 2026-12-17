import github from "@/data/github-2026.json";
import { monthShort } from "@/lib/year2026";
import type { Lang } from "@/lib/i18n";

type Cell = { date: string; count: number; level: number } | null;

const ROWS = github.rows as Cell[][];
const CELL = 12;
const GAP = 3;
const STEP = CELL + GAP;
const BUSIEST = github.busiestDay.date;

function monthSpans(rows: Cell[][]) {
  const spans: { month: number; weeks: number }[] = [];
  let month = 0;
  let weeks = 0;
  const columns = rows[0]?.length ?? 0;
  for (let col = 0; col < columns; col++) {
    let found = 0;
    for (const row of rows) {
      const cell = row[col];
      if (cell) {
        found = Number(cell.date.slice(5, 7));
        break;
      }
    }
    if (!found) continue;
    if (found !== month) {
      if (month) spans.push({ month, weeks });
      month = found;
      weeks = 1;
    } else {
      weeks += 1;
    }
  }
  if (month) spans.push({ month, weeks });
  return spans;
}

export function ContribGrid({ lang, label }: { lang: Lang; label: string }) {
  const columns = ROWS[0]?.length ?? 0;
  const width = columns * STEP - GAP;
  const height = ROWS.length * STEP - GAP;
  const spans = monthSpans(ROWS);

  return (
    <figure className="yir-cal">
      <div className="yir-cal-scroll">
      <div className="yir-cal-inner">
      <div className="yir-cal-months" aria-hidden="true">
        {spans.map((span) => (
          <span key={span.month} style={{ flex: span.weeks }}>
            {monthShort(span.month, lang)}
          </span>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={label}
        className="yir-grid"
      >
        <title>{label}</title>
        {ROWS[0]?.map((_, col) => (
          <g key={col} className="yir-week" style={{ ["--i" as string]: String(col) }}>
            {ROWS.map((row, rowIndex) => {
              const cell = row[col];
              if (!cell) return null;
              return (
                <rect
                  key={cell.date}
                  x={col * STEP}
                  y={rowIndex * STEP}
                  width={CELL}
                  height={CELL}
                  className={
                    cell.date === BUSIEST ? "yir-cell yir-busiest" : `yir-cell yir-lv${cell.level}`
                  }
                  data-date={cell.date}
                  data-count={cell.count}
                >
                  {cell.count > 0 ? (
                    <title>
                      {cell.count} · {cell.date}
                    </title>
                  ) : null}
                </rect>
              );
            })}
          </g>
        ))}
      </svg>
      </div>
      </div>
    </figure>
  );
}
