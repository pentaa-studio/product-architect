import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogShell from "@/components/BlogShell";
import PostList from "@/components/blog/PostList";
import { blogPath, getPosts, type Lang } from "@/lib/blog";
import { BLOG_TEXT } from "@/lib/blog-i18n";

export function blogIndexMetadata(lang: Lang): Metadata {
  const t = BLOG_TEXT[lang];
  return {
    title: t.indexTitleMeta,
    description: t.indexDescription,
    alternates: { canonical: blogPath(lang), languages: { fr: blogPath("fr"), en: blogPath("en") } },
    openGraph: { title: t.indexTitleMeta, description: t.indexDescription, locale: lang === "fr" ? "fr_FR" : "en_US" },
  };
}

// Liste des écrits, dans une langue.
export default function BlogIndexView({ lang }: { lang: Lang }) {
  const t = BLOG_TEXT[lang];
  const posts = getPosts(lang);
  if (posts.length === 0) notFound();
  const other: Lang = lang === "fr" ? "en" : "fr";
  const hasOther = getPosts(other).length > 0;

  return (
    <BlogShell lang={lang} altHref={hasOther ? blogPath(other) : undefined}>
      <main className="mx-auto max-w-[1040px] px-6 sm:px-10">
        <div className="grid gap-6 pt-16 pb-12 md:grid-cols-[180px_1fr] md:gap-12 md:pt-28 md:pb-16">
          <h1 className="label pt-1">{t.indexTitle}</h1>
          <div className="max-w-[640px]">
            <p className="text-[clamp(1.5rem,2.8vw,2.1rem)] leading-[1.3] font-light tracking-[-0.02em]">{t.indexIntro}</p>
            {t.indexNote && <p className="mt-4 text-mist">{t.indexNote}</p>}
          </div>
        </div>
        <div className="grid gap-6 border-t border-line pt-10 md:grid-cols-[180px_1fr] md:gap-12">
          <div />
          <div className="max-w-[640px]">
            <PostList posts={posts} lang={lang} />
          </div>
        </div>
      </main>
    </BlogShell>
  );
}
