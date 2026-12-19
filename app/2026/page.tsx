import Link from "next/link";
import type { Metadata } from "next";
import { Figtree, Red_Hat_Display } from "next/font/google";
import { Blob } from "@/components/review/Blob";
import { Ring } from "@/components/review/Ring";
import { RingSpin } from "@/components/review/RingSpin";
import { Sticker } from "@/components/review/Sticker";
import github from "@/data/github-2026.json";
import { calendarParts, kickerDate, monthYear, t, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { PROJECTS } from "@/lib/projects";
import {
  reviewDone,
  reviewDropped,
  reviewKeys,
  reviewNotes,
  reviewPatterns,
  reviewQuarters,
  reviewRetro,
  reviewRing,
  reviewSkills,
  reviewSummary,
  reviewWords
} from "@/lib/review2026";
import { pageMeta } from "@/lib/site";
import { textLang } from "@/lib/text";
import {
  WRAP_DONE_TITLE,
  WRAP_DROPPED_TITLE,
  WRAP_NOTES_TITLE,
  WRAP_NUMBERS_TITLE,
  WRAP_PATTERNS_TITLE,
  WRAP_SKILLS_LABEL,
  WRAP_SKILLS_TITLE,
  WRAP_TIMELINE_TITLE,
  say
} from "@/lib/wrap2026";
import { dayLabel, dayRange, getYearReview, monthShort } from "@/lib/year2026";
import type { Category } from "@/lib/posts";
import "./review.css";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-figtree",
  adjustFontFallback: true
});

const redHat = Red_Hat_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["900"],
  display: "swap",
  variable: "--font-redhat",
  adjustFontFallback: true
});

const ACCENT = [
  "var(--rev-red)",
  "var(--rev-yellow)",
  "var(--rev-green)",
  "var(--rev-pink)",
  "var(--rev-blue)"
] as const;

const YEAR_PROJECT_IDS = ["zeai", "verbatim", "site"] as const;
const PROJECT_SHAPES = [2, 1, 0] as const;
const PROJECT_COLORS = ["var(--rev-pink)", "var(--rev-blue)", "var(--rev-yellow)"] as const;

function catClass(category: Category) {
  if (category === "notes") return "rev-cat-notes";
  if (category === "case-study") return "rev-cat-cases";
  if (category === "travel") return "rev-cat-travel";
  if (category === "side-project") return "rev-cat-side";
  return "rev-cat-life";
}

function Title({
  id,
  shape,
  color,
  children
}: {
  id: string;
  shape: number;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <h2 className="rev-title" id={id}>
      <Blob shape={shape} color={color} className="rev-title-blob" />
      <span>{children}</span>
    </h2>
  );
}

function langOf(text: string, page: Lang) {
  const lang = textLang(text, page);
  return lang ? { lang } : {};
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
  const words = reviewWords(lang);
  const projects = YEAR_PROJECT_IDS.map((id) => PROJECTS.find((project) => project.id === id)).filter(
    (project): project is (typeof PROJECTS)[number] => Boolean(project)
  );
  const caseStudies = year.columns.find((column) => column.category === "case-study")?.count ?? 0;
  const stats = [
    { n: year.pieces, label: r.writing, href: "#writing", shape: 1, color: ACCENT[1] },
    { n: caseStudies, label: d.categories["case-study"], href: "#columns", shape: 2, color: ACCENT[2] },
    { n: projects.length, label: r.projects, href: "#projects", shape: 4, color: ACCENT[4] },
    { n: github.contributions, label: r.github, href: "#github", shape: 3, color: ACCENT[3] }
  ];
  const chips =
    lang === "en"
      ? [
          [`${github.contributions} contributions`, `across ${github.activeDays} days`],
          [`Busiest day ${github.busiestDay.count}`, dayLabel(github.busiestDay.date, "en")],
          [
            `Longest streak ${github.longestStreak.days} days`,
            dayRange(github.longestStreak.from, github.longestStreak.to, "en")
          ],
          [
            `${github.publicRepos} public repos`,
            `all created in 2026 (${github.forks} fork${github.forks === 1 ? "" : "s"})`
          ],
          [`${github.stars} stars total`, `${github.topRepo.stars} on ${github.topRepo.name}`]
        ]
      : [
          [r.contributionsLine(github.contributions, github.activeDays), ""],
          [r.busiestDayLine(github.busiestDay.count, dayLabel(github.busiestDay.date, lang)), ""],
          [
            r.streakLine(
              github.longestStreak.days,
              dayRange(github.longestStreak.from, github.longestStreak.to, lang)
            ),
            ""
          ],
          [r.repos(github.publicRepos, github.forks), ""],
          [r.stars(github.stars, github.topRepo.name, github.topRepo.stars), ""]
        ];
  const busiestMonth = calendarParts(github.busiestDay.date).month;
  const streakMonth = calendarParts(github.longestStreak.from).month;
  const keys = reviewKeys(lang);
  const quarters = reviewQuarters(lang);
  const done = reviewDone(lang);
  const dropped = reviewDropped(lang);
  const patterns = reviewPatterns(lang);
  const skills = reviewSkills(lang);
  const notes = reviewNotes(lang);
  const ring = reviewRing(lang);
  const pageTitle = lang === "zh" ? "2026 年度回顾" : "2026 in Review";
  const allWriting = lang === "zh" ? r.back : "All writing";
  const whyLabel = lang === "zh" ? "" : "The real reason";

  return (
    <div className={`${figtree.variable} ${redHat.variable} rev`}>
      <RingSpin />
      <section className="rev-hero" aria-labelledby="hero-title">
        <Blob shape={2} color="var(--rev-red)" className="rev-hb-red" />
        <Blob shape={0} color="var(--rev-green)" className="rev-hb-green" />
        <Blob shape={1} color="var(--rev-pink)" className="rev-hb-pink" />
        <h1 id="hero-title" className="rev-sr">
          {pageTitle}
        </h1>
        <div className="rev-year" aria-hidden="true">
          <span className="rev-dg">2</span>
          <span className="rev-dg rev-d0">
            0<i />
          </span>
          <span className="rev-dg">2</span>
          <span className="rev-dg rev-d6">
            6<i />
          </span>
          <Sticker id="laptop" style={{ left: "1%", top: "-14%", width: "17%" }} delay={300} rot={-6} />
          <Sticker id="hand" style={{ left: "34%", top: "56%", width: "19%" }} delay={550} rot={8} />
          <Sticker id="plane" style={{ left: "84%", top: "-22%", width: "15%" }} delay={800} rot={6} />
          <Sticker id="lens" style={{ left: "60%", top: "-10%", width: "12%" }} delay={1050} rot={-12} />
        </div>
        <p className="rev-words" aria-label={words.join(" ")}>
          <span {...langOf(words[0], lang)}>{words[0]}</span>
          <b style={{ background: "var(--rev-yellow)" }} />
          <span {...langOf(words[1], lang)}>{words[1]}</span>
          <b style={{ background: "var(--rev-blue)" }} />
          <span {...langOf(words[2], lang)}>{words[2]}</span>
        </p>
      </section>

      <div className="rev-nums">
        {stats.map((stat) => (
          <a key={stat.href} href={stat.href} className="rev-num rev-pop">
            <Blob shape={stat.shape} color={stat.color} className="rev-num-blob" />
            <span className="rev-num-n">{stat.n}</span>
            <span className="rev-num-l" {...langOf(stat.label, lang)}>
              {stat.label}
            </span>
          </a>
        ))}
      </div>

      <section className="rev-sec" aria-labelledby="writing">
        <div className="rev-sec-side">
          <Title id="writing" shape={0} color="var(--rev-yellow)">
            {r.writing}
          </Title>
          <p className="rev-meta">{r.pagesLine(year.pages, year.bilingual)}</p>
          <ul className="rev-tally" id="columns" aria-label={r.columns}>
            {year.columns.map((column) => (
              <li key={column.category}>
                <span className={`rev-dot ${catClass(column.category)}`} />
                <span {...langOf(d.categories[column.category], lang)}>{d.categories[column.category]}</span>
                <b>{column.count}</b>
              </li>
            ))}
          </ul>
        </div>
        <div className="rev-sec-main">
          {year.months.map((group) => (
            <div key={`${group.year}-${group.month}`} className="rev-month">
              <h3 className="rev-month-tab">
                {monthYear(`${group.year}-${String(group.month).padStart(2, "0")}-01`, lang)}
              </h3>
              <ul className="rev-posts">
                {group.posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/posts/${post.slug}`} className="rev-post">
                      <span className={`rev-dot ${catClass(post.category)}`} />
                      <span className="rev-post-t" {...langOf(post.title, lang)}>
                        {post.title}
                      </span>
                      <span className="rev-post-m">
                        {d.categories[post.category]} ·{" "}
                        {lang === "zh" ? kickerDate(post.date, lang) : dayLabel(post.date, lang)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rev-sec rev-sec-col" aria-labelledby="projects">
        <Title id="projects" shape={3} color="var(--rev-green)">
          {r.projects}
        </Title>
        <div className="rev-projects">
          {projects.map((project, index) => {
            const external = Boolean(project.url?.startsWith("http"));
            return (
              <article key={project.id} className="rev-proj">
                <div className="rev-proj-head">
                  <Blob
                    shape={PROJECT_SHAPES[index]}
                    color={PROJECT_COLORS[index]}
                    className="rev-proj-blob"
                  />
                  <h3 {...langOf(project.name[lang], lang)}>{project.name[lang]}</h3>
                </div>
                {project.oneLine ? (
                  <p {...langOf(project.oneLine[lang], lang)}>{project.oneLine[lang]}</p>
                ) : null}
                <dl>
                  <dt>{d.projectsPage.role}</dt>
                  <dd>{project.role?.[lang]}</dd>
                  <dt>{d.projectsPage.period}</dt>
                  <dd>{project.period?.[lang]}</dd>
                </dl>
                {project.url ? (
                  <a
                    className="rev-btn rev-btn-line"
                    href={project.url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    Visit {project.name.en}
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section className="rev-sec" aria-labelledby="github">
        <div className="rev-sec-side">
          <Title id="github" shape={4} color="var(--rev-blue)">
            {r.github}
          </Title>
          <p className="rev-meta">Public GitHub activity, snapshot {github.snapshot}</p>
        </div>
        <div className="rev-sec-main">
          <p className="rev-gh-big">{github.contributions}</p>
          <ul className="rev-gh-tags">
            {chips.map(([lead, rest], index) => (
              <li key={lead} style={{ ["--c" as string]: ACCENT[index % 5] }}>
                <b {...langOf(lead, lang)}>{lead}</b>
                {rest ? <span>{rest}</span> : null}
              </li>
            ))}
          </ul>
          <div
            className="rev-ruler"
            aria-label={
              lang === "en"
                ? `Busiest day ${dayLabel(github.busiestDay.date, "en")}, longest streak ${dayRange(
                    github.longestStreak.from,
                    github.longestStreak.to,
                    "en"
                  ).replace("–", " to ")}`
                : `${r.busiestDayLine(github.busiestDay.count, dayLabel(github.busiestDay.date, lang))} ${r.streakLine(
                    github.longestStreak.days,
                    dayRange(github.longestStreak.from, github.longestStreak.to, lang)
                  )}`
            }
          >
            {Array.from({ length: 12 }, (_, index) => {
              const month = index + 1;
              const mark = month === busiestMonth ? "rev-hot" : month === streakMonth ? "rev-streak" : "";
              return (
                <span key={month} className={mark}>
                  {monthShort(month, lang)}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rev-oval" aria-label={reviewSummary(lang)}>
        <div className="rev-oval-stage">
          <div className="rev-oval-wide">
            <Ring text={ring} variant="wide" />
          </div>
          <div className="rev-oval-tall">
            <Ring text={ring} variant="tall" />
          </div>
          <p className="rev-verdict" {...langOf(reviewSummary(lang), lang)}>
            {reviewSummary(lang)}
          </p>
          <Sticker id="rocket" style={{ left: "4%", top: "8%", width: "13%" }} delay={200} rot={-14} />
          <Sticker id="lens" style={{ left: "84%", top: "62%", width: "12%" }} delay={450} rot={10} />
        </div>
      </section>

      <section className="rev-sec rev-sec-col" aria-labelledby="keynums">
        <Title id="keynums" shape={1} color="var(--rev-pink)">
          {say(lang, WRAP_NUMBERS_TITLE)}
        </Title>
        <div className="rev-bubbles">
          {keys.map((item, index) => (
            <div
              key={`${item.big}-${item.text}`}
              className={`rev-bub rev-pop s${item.size}`}
              style={{
                ["--d" as string]: `${index * 90}ms`,
                background: index === 0 ? "var(--rev-red)" : ACCENT[(index + 1) % 5]
              }}
            >
              <span className="rev-bub-n">{item.big}</span>
              <span className="rev-bub-t" {...langOf(item.text, lang)}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rev-sec" aria-labelledby="timeline">
        <div className="rev-sec-side">
          <Title id="timeline" shape={2} color="var(--rev-yellow)">
            {say(lang, WRAP_TIMELINE_TITLE)}
          </Title>
        </div>
        <div className="rev-sec-main rev-thread">
          {quarters.map((quarter, index) => (
            <div key={quarter.q} className="rev-q">
              <h3 className="rev-q-label" style={{ ["--c" as string]: ACCENT[(index + 2) % 5] }}>
                {quarter.q}
              </h3>
              <ul>
                {quarter.items.map((item) => (
                  <li key={item} {...langOf(item, lang)}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rev-sec rev-sec-col" aria-labelledby="top5">
        <Title id="top5" shape={4} color="var(--rev-green)">
          {lang === "en" ? (
            <>
              What I got done <span className="rev-keep">(Top 5)</span>
            </>
          ) : (
            say(lang, WRAP_DONE_TITLE)
          )}
        </Title>
        <ol className="rev-top5">
          {done.map((item, index) => (
            <li key={item.title}>
              <span className="rev-top-n" style={{ color: ACCENT[index % 5] }}>
                {index + 1}
              </span>
              <div>
                <b {...langOf(item.title, lang)}>{item.title}</b>
                {item.body ? <p {...langOf(item.body, lang)}>{item.body}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rev-sec" aria-labelledby="dropped">
        <div className="rev-sec-side">
          <Title id="dropped" shape={1} color="var(--rev-red)">
            {say(lang, WRAP_DROPPED_TITLE)}
          </Title>
        </div>
        <ul className="rev-sec-main rev-dropped">
          {dropped.map((item) => (
            <li key={item.title}>
              <h3 {...langOf(item.title, lang)}>{item.title}</h3>
              {item.body ? <p {...langOf(item.body, lang)}>{item.body}</p> : null}
              {item.why ? (
                <p className="rev-why">
                  {whyLabel ? <span className="rev-why-label">{whyLabel}</span> : null}
                  <span {...langOf(item.why, lang)}>{item.why}</span>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="rev-sec rev-sec-col" aria-labelledby="patterns">
        <Title id="patterns" shape={3} color="var(--rev-blue)">
          {say(lang, WRAP_PATTERNS_TITLE)}
        </Title>
        <ul className="rev-patterns">
          {patterns.map((item, index) => (
            <li key={item.title} style={{ ["--c" as string]: ACCENT[index % 5] }}>
              <h3 {...langOf(item.title, lang)}>{item.title}</h3>
              {item.body ? <p {...langOf(item.body, lang)}>{item.body}</p> : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="rev-sec rev-sec-col" aria-labelledby="skills">
        <Title id="skills" shape={0} color="var(--rev-pink)">
          {lang === "en" ? (
            <>
              How my skills changed: start vs <span className="rev-keep">end of year</span>
            </>
          ) : (
            say(lang, WRAP_SKILLS_TITLE)
          )}
        </Title>
        <div className="rev-skills">
          <div className="rev-sk rev-sk-a">
            <h3>{say(lang, WRAP_SKILLS_LABEL.start)}</h3>
            <p {...langOf(skills.start, lang)}>{skills.start}</p>
          </div>
          <div className="rev-sk-arrow" aria-hidden="true">
            <svg viewBox="0 0 120 40">
              <path
                d="M4 22c20-14 40 10 60-2s30-10 48-2"
                fill="none"
                stroke="var(--rev-orange)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M100 10l12 10-14 8"
                fill="none"
                stroke="var(--rev-orange)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="rev-sk rev-sk-b">
            <h3>{say(lang, WRAP_SKILLS_LABEL.end)}</h3>
            <p {...langOf(skills.end, lang)}>{skills.end}</p>
          </div>
        </div>
        <p className="rev-missing" {...langOf(skills.missing, lang)}>
          {skills.missing}
        </p>
      </section>

      <section className="rev-sec rev-sec-col" aria-labelledby="notes">
        <div className="rev-notes-head">
          <Title id="notes" shape={2} color="var(--rev-green)">
            {say(lang, WRAP_NOTES_TITLE)}
          </Title>
          <Sticker
            id="sprout"
            style={{ position: "relative", width: "clamp(88px, 12vw, 150px)" }}
            delay={0}
            rot={6}
          />
        </div>
        <ol className="rev-notes-list">
          {notes.map((note, index) => (
            <li key={note} style={{ ["--c" as string]: ACCENT[(index + 1) % 5] }}>
              <span className="rev-note-n">{index + 1}</span>
              <p {...langOf(note, lang)}>{note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rev-closing" aria-label={reviewRetro(lang)}>
        <Blob shape={3} color="var(--rev-yellow)" className="rev-close-blob" />
        <p className="rev-retro" {...langOf(reviewRetro(lang), lang)}>
          {reviewRetro(lang)}
        </p>
        <Link className="rev-btn rev-btn-solid" href="/writing">
          {allWriting}
        </Link>
      </section>
    </div>
  );
}
