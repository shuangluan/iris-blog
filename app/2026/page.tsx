import Link from "next/link";
import type { Metadata } from "next";
import { CountUp } from "@/components/CountUp";
import { ContribGrid } from "@/components/ContribGrid";
import { YearSlot } from "@/components/YearSlot";
import github from "@/data/github-2026.json";
import { t, monthYear, kickerDate, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { PROJECTS } from "@/lib/projects";
import { pageMeta } from "@/lib/site";
import { textLang, titleClass } from "@/lib/text";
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

  return (
    <div className="yir">
      <section className="yir-spread yir-cover">
        <h1 className="yir-year">2026</h1>
        <YearSlot text={pick(lang, YEAR_KEYWORD)} />
        <div className="yir-rule" aria-hidden="true" />
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <div className="yir-drift">
            <p className="yir-num">
              <CountUp value={year.pieces} />
            </p>
            <h2 className="yir-caption">{r.writing}</h2>
            <p className="yir-aside">{r.pagesLine(year.pages, year.bilingual)}</p>
          </div>
        </div>
        <div className="yir-list">
          {year.months.map((group) => (
            <section key={`${group.year}-${group.month}`} className="yir-month-group">
              <h3 className="yir-month-label">{monthYear(`${group.year}-${String(group.month).padStart(2, "0")}-01`, lang)}</h3>
              <ul className="yir-posts">
                {group.posts.map((post) => (
                  <li key={post.slug} className="yir-post">
                    <Link
                      href={`/posts/${post.slug}`}
                      className={titleClass("yir-post-title", post.title)}
                      lang={textLang(post.title, lang)}
                    >
                      {post.title}
                    </Link>
                    <p className="yir-post-meta">
                      {d.categories[post.category]} · {kickerDate(post.date, lang)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <div className="yir-drift">
            <p className="yir-num">
              <CountUp value={topColumn?.count ?? 0} />
            </p>
            <h2 className="yir-caption">{topColumn ? d.categories[topColumn.category] : r.columns}</h2>
          </div>
        </div>
        <div className="yir-list">
          <h2 className="yir-label">{r.columns}</h2>
          <ul className="yir-bars">
            {year.columns.map((column) => (
              <li key={column.category} className="yir-bar-row">
                <p className="yir-bar-name">
                  <span>{d.categories[column.category]}</span>
                  <span>{column.count}</span>
                </p>
                <div
                  className="yir-bar"
                  style={{ ["--w" as string]: String(column.count / maxColumn) }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <div className="yir-drift">
            <p className="yir-month">{monthName(year.busiest.month, lang)}</p>
            <h2 className="yir-caption">{r.busiest}</h2>
          </div>
        </div>
        <div className="yir-list">
          <p className="yir-stat">
            <CountUp value={year.busiest.count} />
            <span>{r.postsWord}</span>
          </p>
          <p className="yir-stat">
            <CountUp value={year.readingMinutes} />
            <span>{r.minutesWord}</span>
          </p>
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <div className="yir-drift">
            <p className="yir-num">
              <CountUp value={projects.length} />
            </p>
            <h2 className="yir-caption">{r.projects}</h2>
          </div>
        </div>
        <ul className="yir-list yir-projects">
          {projects.map((project) => {
            const external = project.url?.startsWith("http");
            return (
              <li key={project.id} className="yir-project">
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
                {project.oneLine ? <p className="yir-one">{project.oneLine[lang]}</p> : null}
                <p className="yir-meta">
                  {project.role ? project.role[lang] : null}
                  {project.role && project.period ? " · " : null}
                  {project.period ? project.period[lang] : null}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <div className="yir-drift">
            <p className="yir-num">
              <CountUp value={github.contributions} />
            </p>
            <h2 className="yir-caption">{r.github}</h2>
          </div>
        </div>
        <div className="yir-list">
          <p className="yir-snapshot">{GITHUB_SNAPSHOT_LABEL}</p>
          <ul className="yir-facts">
            <li>{r.contributionsLine(github.contributions, github.activeDays)}</li>
            <li>{r.busiestDayLine(github.busiestDay.count, dayLabel(github.busiestDay.date, lang))}</li>
            <li>
              {r.streakLine(
                github.longestStreak.days,
                dayRange(github.longestStreak.from, github.longestStreak.to, lang)
              )}
            </li>
            <li>{r.repos(github.publicRepos, github.forks)}</li>
            <li>{r.stars(github.stars, github.topRepo.name, github.topRepo.stars)}</li>
          </ul>
          <ContribGrid lang={lang} label={GITHUB_SNAPSHOT_LABEL} />
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <div className="yir-drift">
            <YearSlot text={pick(lang, YEAR_RETRO)} />
          </div>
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
