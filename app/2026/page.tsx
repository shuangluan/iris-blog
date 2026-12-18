import Link from "next/link";
import type { Metadata } from "next";
import { ContribGrid } from "@/components/ContribGrid";
import { YearPostList } from "@/components/YearPostList";
import { YearSlot } from "@/components/YearSlot";
import github from "@/data/github-2026.json";
import { t, monthYear, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { PROJECTS } from "@/lib/projects";
import { pageMeta } from "@/lib/site";
import { dayLabel, dayRange, getYearReview, monthName } from "@/lib/year2026";

const YEAR_KEYWORD = {
  en: "Exploration",
  zh: "探索"
} as const;

const YEAR_LEAD = {
  en: "In 2026, I left ByteDance and started exploring freely.",
  zh: "2026 年，我离开字节跳动，开始自由探索。"
} as const;

const YEAR_RETRO = {
  en: "2026 was my first year after leaving ByteDance, a year of free exploration. From the visa process and months at home with family to experience graph, Verbatim and ZEAI, I built and tested ideas through experiment after experiment, and completed nine peer reviews. Life got a little harder this year; my inner world was unusually full.",
  zh: "2026 年是我离开字节跳动、开始自由探索的第一年。从签证、回家陪伴家人，到 experience graph、Verbatim 和 ZEAI，我在一次次实验里做出想法、验证想法；也完成了 9 次同行评审。这一年生活质量有所下降，精神世界却异常充实。"
} as const;

const YEAR_TIMELINE = [
  {
    when: { en: "Jan–Mar", zh: "1–3 月" },
    text: {
      en: "I was sorting out my work visa. Once the new visa came through, I started testing the early idea of an experience graph.",
      zh: "我在办工作签证，拿到签证后开始验证 experience graph 的初步想法。"
    }
  },
  {
    when: { en: "Apr–early Jul", zh: "4 月–7 月初" },
    text: {
      en: "I went back home and spent three relaxed months with my child and my parents.",
      zh: "我回老家，和孩子、父母度过了放松的三个月。"
    }
  },
  {
    when: { en: "From early Jul", zh: "7 月初起" },
    text: {
      en: "Back in the US, I moved to a lower-cost state and got back to work, going from experience graph to Verbatim and then ZEAI.",
      zh: "回到美国，把家搬到生活成本更低的州，重新投入工作，从 experience graph 延伸到 Verbatim，再到 ZEAI。"
    }
  },
  {
    when: { en: "All year", zh: "全年" },
    text: {
      en: "I learned more this year than I did working at ByteDance: working closely with AI tools, building an idea as soon as I had it and testing it, not for profit. I explored both consumer and business products, and came to understand how builders around the world think and which channels can promote my projects. I also realized marketing and brand building are hard: I used Verbatim as a GEO project to test organic growth, and in zeai-triage I started trying communities and submissions. Beyond products, I began academic work, completed nine peer reviews, and am preparing to submit a paper in the field.",
      zh: "这一年我学到的比在字节上班时更多：和 AI 工具深度协作，有想法就做出来验证，不以盈利为目的。我试过面向个人的产品，也试过面向企业的产品，更了解各地 builder 的思路，也知道了有哪些渠道能推广自己的项目。我也意识到营销和品牌推广很难：用 Verbatim 验证自然流量推广，在 zeai-triage 里开始尝试社区和投稿。产品之外，我开始做学术研究，完成了 9 次同行评审，正在准备投稿一篇论文。"
    }
  }
] as const;

const GITHUB_SNAPSHOT_LABEL = "Public GitHub activity, snapshot 2026-12-16";

const YEAR_PROJECT_IDS = ["zeai", "verbatim", "site"] as const;

function pick(lang: Lang, copy: { en: string; zh: string }) {
  return lang === "zh" ? copy.zh : copy.en;
}

function MotionLine({ i, rule = false, children }: { i: number; rule?: boolean; children: React.ReactNode }) {
  return (
    <span className="yir-line" style={{ ["--i" as string]: String(i) }}>
      <span className="yir-row">
        {rule ? <span className="yir-join" aria-hidden="true" /> : null}
        {children}
      </span>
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
      <section className="yir-spread yir-scene yir-cover" style={{ ["--pin" as string]: "100svh" }}>
        <div className="yir-stage">
          <h1 className="yir-year yir-swap">
            <YearChars className="yir-swap-fill" />
            <YearChars className="yir-swap-line" hidden />
          </h1>
          <YearSlot text={pick(lang, YEAR_KEYWORD)} className="yir-keyword" />
          <div className="yir-rule" aria-hidden="true" />
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure yir-sticky">
          <p className="yir-ghost" aria-hidden="true">
            {year.pieces}
          </p>
          <p className="yir-num yir-reveal">{year.pieces}</p>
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
          <p className="yir-num yir-reveal">{topColumn?.count ?? 0}</p>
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

      <section className="yir-spread yir-scene yir-october">
        <div className="yir-rise">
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
          <div className="yir-list">
            <YearPostList posts={busiestPosts} lang={lang} category={category} />
            <p className="yir-reading">
              <MotionLine i={busiestPosts.length}>{r.readingLine(year.readingMinutes)}</MotionLine>
            </p>
          </div>
        </div>
        </div>
      </section>

      <section className="yir-spread">
        <div className="yir-figure">
          <p className="yir-num yir-reveal">{projects.length}</p>
          <h2 className="yir-caption">{r.projects}</h2>
        </div>
        <ul className="yir-list yir-projects">
          {projects.map((project, index) => {
            const external = project.url?.startsWith("http");
            return (
              <li key={project.id} className="yir-project">
                <MotionLine i={index} rule>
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
                </MotionLine>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="yir-spread yir-scene yir-github" style={{ ["--pin" as string]: "140svh" }}>
        <div className="yir-stage">
          <div className="yir-figure">
            <p className="yir-num yir-swap">
              <span className="yir-swap-fill">{github.contributions}</span>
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
                  <MotionLine i={index} rule>
                    {fact}
                  </MotionLine>
                </li>
              ))}
            </ul>
            <ContribGrid lang={lang} label={GITHUB_SNAPSHOT_LABEL} />
          </div>
        </div>
      </section>

      <section className="yir-spread yir-timeline">
        <p className="yir-tl-lead">
          <span className="yir-line">
            <span className="yir-row">{pick(lang, YEAR_LEAD)}</span>
          </span>
        </p>
        {YEAR_TIMELINE.map((item) => (
          <div key={item.when.en} className="yir-tl">
            <span className="yir-line">
              <span className="yir-row yir-tl-row">
                <p className="yir-tl-when">{pick(lang, item.when)}</p>
                <p className="yir-tl-text">{pick(lang, item.text)}</p>
              </span>
            </span>
          </div>
        ))}
      </section>

      <section className="yir-spread yir-close">
        <div className="yir-close-copy">
          <span className="yir-line">
            <span className="yir-row">
              <YearSlot text={pick(lang, YEAR_RETRO)} className="yir-retro" />
            </span>
          </span>
          <p className="yir-back">
            <Link href="/writing">{r.back}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
