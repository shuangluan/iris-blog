import Link from "next/link";
import type { Metadata } from "next";
import { CountUp } from "@/components/CountUp";
import { ContribGrid } from "@/components/ContribGrid";
import { YearPostList } from "@/components/YearPostList";
import { YearSlot } from "@/components/YearSlot";
import github from "@/data/github-2026.json";
import { t, monthYear, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { PROJECTS } from "@/lib/projects";
import { pageMeta } from "@/lib/site";
import { dayLabel, dayRange, getYearReview, monthName } from "@/lib/year2026";

/** Iris: replace this one line. */
const YEAR_KEYWORD = {
  en: "[Keyword - Iris to provide]",
  zh: "[年度关键词 · 待 Iris 提供]"
} as const;

/** Iris: replace this one line. */
const YEAR_RETRO = {
  en: "[Retrospective - Iris to provide]",
  zh: "[年度回顾 · 待 Iris 提供]"
} as const;

const GITHUB_SNAPSHOT_LABEL = "Public GitHub activity, snapshot 2026-12-16";

const YEAR_PROJECT_IDS = ["zeai", "verbatim", "site"] as const;

function pick(lang: Lang, copy: { en: string; zh: string }) {
  return lang === "zh" ? copy.zh : copy.en;
}

function MotionLine({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <span className="yir-line" style={{ ["--i" as string]: String(i) }}>
      <span>{children}</span>
    </span>
  );
}

function YearChars({ className, hidden = false }: { className: string; hidden?: boolean }) {
  return (
    <span className={className} aria-hidden={hidden ? true : undefined}>
      <span className="yir-ch yir-ch-a">2</span><span className="yir-ch yir-ch-b">0</span><span className="yir-ch yir-ch-a">2</span><span className="yir-ch yir-ch-b">6</span>
    </span>
  );
}

export function generateMetadata(): Metadata {
  const lang = getLang();
  const year = getYearReview(lang);
  const title = lang === "zh" ? "2026 年度回顾" : "2026 in Review";
  const description =
    lang === "zh"
      ? `${year.pieces} 篇文章，阅读 ${year.readingMinutes} 分钟，以及截至 ${github.snapshot} 的公开 GitHub 活动。`
      : `${year.pieces} posts, ${year.readingMinutes} minutes of reading, and public GitHub activity snapshotted ${github.snapshot}.`;
  return pageMeta({
    title,
    description,
    path: "/2026",
    locale: lang === "zh" ? "zh" : "en"
  });
}

export default function Year2026Page() {
  const lang = getLang();
  const d = t(lang);
  const r = d.review;
  const year = getYearReview(lang);
  const projects = YEAR_PROJECT_IDS.map((id) => PROJECTS.find((project) => project.id === id)).filter(
    (project): project is (typeof PROJECTS)[number] => Boolean(project)
  );
  const topColumn = year.columns.reduce<(typeof year.columns)[number] | undefined>(
    (best, column) => (!best || column.count > best.count ? column : best),
    undefined
  );
  const maxColumn = topColumn?.count ?? 1;
  const busiestPosts =
    year.months.find((group) => group.year === year.busiest.year && group.month === year.busiest.month)
      ?.posts ?? [];
  const category = (cat: (typeof year.columns)[number]["category"]) => d.categories[cat];
  const monthNameText = monthName(year.busiest.month, lang);
  let line = 0;
  const writingMonths = year.months.map((group) => {
    const labelI = line;
    line += 1;
    const start = line;
    line += group.posts.length;
    return { group, labelI, start };
  });
  const facts = [
    r.contributionsLine(github.contributions, github.activeDays),
    r.busiestDayLine(github.busiestDay.count, dayLabel(github.busiestDay.date, lang)),
    r.streakLine(
      github.longestStreak.days,
      dayRange(github.longestStreak.from, github.longestStreak.to, lang)
    ),
    r.repos(github.publicRepos, github.forks),
    r.stars(github.stars, github.topRepo.name, github.topRepo.stars)
  ];

  return (
    <div className="yir">
      <section className="yir-spread yir-scene yir-cover" style={{ ["--pin" as string]: "60svh" }}>
        <div className="yir-stage">
          <h1 className="yir-year yir-swap">
            <YearChars className="yir-swap-fill" />
            <YearChars className="yir-swap-line" hidden />
          </h1>
          <YearSlot text={pick(lang, YEAR_KEYWORD)} />
          <div className="yir-rule" aria-hidden="true" />
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure yir-sticky">
          <p className="yir-ghost" aria-hidden="true">
            {year.pieces}
          </p>
          <p className="yir-num yir-reveal">
            <CountUp value={year.pieces} />
          </p>
          <h2 className="yir-caption">{r.writing}</h2>
          <p className="yir-aside">{r.pagesLine(year.pages, year.bilingual)}</p>
        </div>
        <div className="yir-list">
          {writingMonths.map(({ group, labelI, start }) => (
            <section key={`${group.year}-${group.month}`} className="yir-month-group">
              <h3 className="yir-month-label">
                <MotionLine i={labelI}>
                  {monthYear(`${group.year}-${String(group.month).padStart(2, "0")}-01`, lang)}
                </MotionLine>
              </h3>
              <YearPostList posts={group.posts} lang={lang} category={category} start={start} />
            </section>
          ))}
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <p className="yir-num yir-reveal">
            <CountUp value={topColumn?.count ?? 0} />
          </p>
          <h2 className="yir-caption">{topColumn ? d.categories[topColumn.category] : r.columns}</h2>
        </div>
        <div className="yir-list">
          <h2 className="yir-label">{r.columns}</h2>
          <ul className="yir-bars">
            {year.columns.map((column, index) => (
              <li key={column.category} className="yir-bar-line" style={{ ["--i" as string]: String(index) }}>
                <span className="yir-bar-label">{d.categories[column.category]}</span>
                <span className="yir-bar-track">
                  <span
                    className="yir-bar"
                    style={{ ["--w" as string]: String(column.count / maxColumn) }}
                  />
                  <span className="yir-bar-count">{column.count}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="yir-spread yir-scene yir-october" style={{ ["--pin" as string]: "100svh" }}>
        <div className="yir-stage">
          <p className="yir-bgnum" aria-hidden="true">
            10
          </p>
          <div className="yir-figure">
            <p className="yir-month yir-swap">
              <span className="yir-swap-fill">{monthNameText}</span>
              <span className="yir-swap-line" aria-hidden="true">
                {monthNameText}
              </span>
            </p>
            <h2 className="yir-caption">{r.busiest}</h2>
          </div>
          <div className="yir-list yir-fore">
            <YearPostList posts={busiestPosts} lang={lang} category={category} />
            <p className="yir-reading">
              <MotionLine i={busiestPosts.length}>{r.readingLine(year.readingMinutes)}</MotionLine>
            </p>
          </div>
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <p className="yir-num yir-reveal">
            <CountUp value={projects.length} />
          </p>
          <h2 className="yir-caption">{r.projects}</h2>
        </div>
        <ul className="yir-list yir-projects">
          {projects.map((project, index) => {
            const external = project.url?.startsWith("http");
            return (
              <li key={project.id} className="yir-project" style={{ ["--i" as string]: String(index) }}>
                <span className="yir-join" aria-hidden="true" />
                <MotionLine i={index}>
                  <h3 className="yir-project-name">
                    {project.url ? (
                      <a
                        href={project.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                      >
                        {project.name[lang]}
                      </a>
                    ) : (
                      project.name[lang]
                    )}
                  </h3>
                </MotionLine>
                {project.oneLine ? <p className="yir-one yir-late">{project.oneLine[lang]}</p> : null}
                <p className="yir-meta yir-late">
                  {project.role ? project.role[lang] : null}
                  {project.role && project.period ? " · " : null}
                  {project.period ? project.period[lang] : null}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="yir-spread yir-scene yir-github" style={{ ["--pin" as string]: "80svh" }}>
        <div className="yir-stage">
          <div className="yir-figure">
            <p className="yir-num yir-swap">
              <span className="yir-swap-fill">
                <CountUp value={github.contributions} />
              </span>
              <span className="yir-swap-line" aria-hidden="true">
                {github.contributions}
              </span>
            </p>
            <h2 className="yir-caption">{r.github}</h2>
          </div>
          <div className="yir-list">
            <p className="yir-snapshot">{GITHUB_SNAPSHOT_LABEL}</p>
            <ul className="yir-facts">
              {facts.map((fact, index) => (
                <li key={fact}>
                  <MotionLine i={index}>{fact}</MotionLine>
                </li>
              ))}
            </ul>
            <ContribGrid lang={lang} label={GITHUB_SNAPSHOT_LABEL} />
          </div>
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <YearSlot text={pick(lang, YEAR_RETRO)} />
        </div>
        <div className="yir-list">
          <p className="yir-back">
            <Link href="/writing">{r.back}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
