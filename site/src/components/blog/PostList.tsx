import Link from "next/link";
import { blogPath, formatDate, readingTime, type Lang, type Post } from "@/lib/blog";
import { BLOG_TEXT } from "@/lib/blog-i18n";

// Une liste d'écrits, comme la table des matières d'un carnet.
export default function PostList({ posts, lang }: { posts: Post[]; lang: Lang }) {
  const t = BLOG_TEXT[lang];
  return (
    <ul className="divide-y divide-line">
      {posts.map((post) => (
        <li key={post.slug} className="py-7 first:pt-0 last:pb-0">
          <Link href={blogPath(lang, post.slug)} className="group block">
            <p className="label tabular-nums">
              {formatDate(post.date, lang)} · {readingTime(post.body)} {t.min}
            </p>
            <h3 className="mt-2 text-xl leading-snug tracking-tight transition-colors group-hover:text-morpho sm:text-[1.375rem]">
              {post.title}
            </h3>
            {post.excerpt && <p className="mt-2 leading-relaxed text-mist">{post.excerpt}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
