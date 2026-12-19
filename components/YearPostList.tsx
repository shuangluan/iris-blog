import Link from "next/link";
import { kickerDate, type Lang } from "@/lib/i18n";
import type { Category } from "@/lib/posts";
import { textLang, titleClass } from "@/lib/text";
import type { YearPost } from "@/lib/year2026";

export function YearPostList({
  posts,
  lang,
  category,
  start = 0
}: {
  posts: YearPost[];
  lang: Lang;
  category: (cat: Category) => string;
  /** Stagger index of the first row. The final title stays in the HTML. */
  start?: number;
}) {
  return (
    <ul className="yir-posts">
      {posts.map((post, index) => (
        <li key={post.slug} className="yir-post">
          <span className="yir-line" style={{ ["--i" as string]: String(start + index) }}>
            <span className="yir-row">
              <span className="yir-join" aria-hidden="true" />
              <Link
                href={`/posts/${post.slug}`}
                className={titleClass("yir-post-title", post.title)}
                lang={textLang(post.title, lang)}
              >
                {post.title}
              </Link>
              <p className="yir-post-meta">
                {category(post.category)} · {kickerDate(post.date, lang)}
              </p>
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
