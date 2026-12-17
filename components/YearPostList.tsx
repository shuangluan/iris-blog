import Link from "next/link";
import { kickerDate, type Lang } from "@/lib/i18n";
import type { Category } from "@/lib/posts";
import { textLang, titleClass } from "@/lib/text";
import type { YearPost } from "@/lib/year2026";

export function YearPostList({
  posts,
  lang,
  category
}: {
  posts: YearPost[];
  lang: Lang;
  category: (cat: Category) => string;
}) {
  return (
    <ul className="yir-posts">
      {posts.map((post) => (
        <li key={post.slug} className="yir-post">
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
        </li>
      ))}
    </ul>
  );
}
