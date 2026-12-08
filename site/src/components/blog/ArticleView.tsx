import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogShell from "@/components/BlogShell";
import ListenArticle from "@/components/ListenArticle";
import PostList from "@/components/blog/PostList";
import { blogPath, formatDate, getAudio, getPost, getPosts, readingTime, renderMarkdown, type Lang } from "@/lib/blog";
import { BLOG_TEXT } from "@/lib/blog-i18n";

const other = (lang: Lang): Lang => (lang === "fr" ? "en" : "fr");

export function articleMetadata(slug: string, lang: Lang): Metadata {
  const post = getPost(slug, lang);
  if (!post) return {};
  const languages: Record<string, string> = { [lang]: blogPath(lang, post.slug) };
  if (post.alt) languages[other(lang)] = blogPath(other(lang), post.alt);
  return {
    title: `${post.title} · Benjamin Arthuys`,
    description: post.excerpt,
    alternates: { canonical: blogPath(lang, post.slug), languages },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      ...(post.cover ? { images: [post.cover] } : {}),
    },
  };
}

// Page d'un écrit, dans une langue.
export default function ArticleView({ slug, lang }: { slug: string; lang: Lang }) {
  const t = BLOG_TEXT[lang];
  const post = getPost(slug, lang);
  if (!post) notFound();
  const others = getPosts(lang).filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <BlogShell lang={lang} altHref={post.alt ? blogPath(other(lang), post.alt) : undefined}>
      <article className="px-6 pt-14 sm:px-10 md:pt-24">
        <header className="mx-auto max-w-[680px]">
          <Link href={blogPath(lang)} className="label transition-colors hover:text-ink">
            {t.allPosts}
          </Link>
          <h1 className="mt-10 text-[clamp(2rem,4.4vw,3rem)] leading-[1.15] font-normal tracking-[-0.025em]">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-xl leading-relaxed italic text-mist">{post.excerpt}</p>}
          <p className="label mt-8 tabular-nums">
            {formatDate(post.date, lang)} · {readingTime(post.body)} {t.minRead}
            {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
          </p>
          <ListenArticle title={post.title} targetId="article-body" audio={getAudio(post.slug, lang)} lang={lang} />
        </header>

        {post.cover && (
          <div className="mx-auto mt-12 max-w-[900px]">
            <img src={post.cover} alt="" className="aspect-[21/9] w-full rounded-md object-cover" />
          </div>
        )}

        <div
          id="article-body"
          className="prose-ba mx-auto mt-14 max-w-[680px] border-t border-line pt-12"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
        />
      </article>

      {others.length > 0 && (
        <section className="mt-24 px-6 sm:px-10">
          <div className="mx-auto max-w-[680px]">
            <h2 className="label border-t border-line pt-10 pb-6">{t.readNext}</h2>
            <PostList posts={others} lang={lang} />
          </div>
        </section>
      )}
    </BlogShell>
  );
}
