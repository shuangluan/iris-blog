import { calendarParts, type Lang } from "./i18n";
import { getAllPosts, type Category, type PostMeta } from "./posts";

const COLUMN_ORDER: Category[] = [
  "notes",
  "case-study",
  "travel",
  "side-project",
  "life"
];

const MONTH_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const MONTH_ZH = [
  "一月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "十一月",
  "十二月"
];

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

export type YearPost = {
  slug: string;
  title: string;
  /** ISO date used for the index. English date when the two locales differ. */
  date: string;
  category: Category;
};

export type YearReview = {
  pieces: number;
  pages: number;
  bilingual: number;
  readingMinutes: number;
  columns: { category: Category; count: number }[];
  months: { year: number; month: number; posts: YearPost[] }[];
  busiest: { year: number; month: number; count: number };
};

/** Minutes as printed on each post (`readingLabel` rounds the same way). */
function pageMinutes(post: PostMeta) {
  return Math.max(1, Math.round(post.readingMinutes));
}

/**
 * 2026 writing stats from post frontmatter. Pairs collapse to one piece.
 * When the English and Chinese dates differ, the English date wins.
 */
export function getYearReview(lang: Lang, year = 2026): YearReview {
  const pages = getAllPosts().filter((post) => calendarParts(post.date).year === year);
  const groups = new Map<string, PostMeta[]>();
  for (const post of pages) {
    const group = groups.get(post.translationKey) ?? [];
    group.push(post);
    groups.set(post.translationKey, group);
  }

  let bilingual = 0;
  const pieces: YearPost[] = [];
  for (const group of groups.values()) {
    const en = group.find((post) => post.lang === "en");
    const zh = group.find((post) => post.lang === "zh");
    if (en && zh) bilingual += 1;
    const dated = en ?? zh ?? group[0];
    const display = (lang === "zh" ? zh : en) ?? dated;
    pieces.push({
      slug: display.slug,
      title: display.title,
      date: dated.date,
      category: display.category
    });
  }
  pieces.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.title.localeCompare(b.title)));

  const byMonth = new Map<string, YearPost[]>();
  for (const post of pieces) {
    const parts = calendarParts(post.date);
    const key = `${parts.year}-${parts.month}`;
    const list = byMonth.get(key) ?? [];
    list.push(post);
    byMonth.set(key, list);
  }
  const months = [...byMonth.entries()]
    .map(([key, posts]) => {
      const [y, month] = key.split("-").map(Number);
      return { year: y, month, posts };
    })
    .sort((a, b) => a.year - b.year || a.month - b.month);

  const busiest = months.reduce<(typeof months)[number] | undefined>(
    (best, month) => (!best || month.posts.length > best.posts.length ? month : best),
    undefined
  );

  const counts = new Map<Category, number>();
  for (const post of pieces) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  const columns = COLUMN_ORDER.filter((category) => (counts.get(category) ?? 0) > 0).map(
    (category) => ({ category, count: counts.get(category) ?? 0 })
  );

  return {
    pieces: pieces.length,
    pages: pages.length,
    bilingual,
    readingMinutes: pages.reduce((sum, post) => sum + pageMinutes(post), 0),
    columns,
    months,
    busiest: busiest
      ? { year: busiest.year, month: busiest.month, count: busiest.posts.length }
      : { year, month: 1, count: 0 }
  };
}

export function monthName(month: number, lang: Lang) {
  return lang === "zh" ? MONTH_ZH[month - 1] : MONTH_EN[month - 1];
}

export function monthShort(month: number, lang: Lang) {
  return lang === "zh" ? `${month}月` : MONTH_SHORT[month - 1];
}

/** "Feb 8" / "2月8日". */
export function dayLabel(iso: string, lang: Lang) {
  const { month, day } = calendarParts(iso);
  return lang === "zh" ? `${month}月${day}日` : `${MONTH_SHORT[month - 1]} ${day}`;
}

/** "Aug 10–16" / "8月10日–16日". */
export function dayRange(from: string, to: string, lang: Lang) {
  const a = calendarParts(from);
  const b = calendarParts(to);
  if (lang === "zh") {
    if (a.month === b.month) return `${a.month}月${a.day}日–${b.day}日`;
    return `${a.month}月${a.day}日–${b.month}月${b.day}日`;
  }
  if (a.month === b.month) return `${MONTH_SHORT[a.month - 1]} ${a.day}–${b.day}`;
  return `${MONTH_SHORT[a.month - 1]} ${a.day}–${MONTH_SHORT[b.month - 1]} ${b.day}`;
}
