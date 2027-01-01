import Link from "next/link";
import { CONTACT_URL, LINKEDIN_URL, PENTAA_URL } from "@/content/site";
import { blogPath, type Lang } from "@/lib/blog";
import { BLOG_TEXT } from "@/lib/blog-i18n";

// En-tête et pied de page communs : le nom, quelques liens, rien de plus.

export function SiteHeader({ lang = "fr", altHref }: { lang?: Lang; altHref?: string }) {
  const t = BLOG_TEXT[lang];
  const links =
    lang === "fr"
      ? [
          { href: blogPath("fr"), label: t.writing },
          { href: "/#parcours", label: t.path },
          { href: "/#methode", label: t.method },
          { href: "/#cafe", label: t.coffee },
        ]
      : [
          { href: blogPath("en"), label: t.writing },
          { href: CONTACT_URL, label: t.coffee },
        ];

  return (
    <header className="mx-auto flex max-w-[1040px] flex-col gap-3 px-6 pt-8 pb-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-10 sm:pt-10">
      <Link href="/" className="font-medium tracking-tight">
        Benjamin Arthuys
      </Link>
      <nav className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.9375rem] text-mist">
        {links.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="transition-colors hover:text-ink"
          >
            {l.label}
          </Link>
        ))}
        {altHref && (
          <Link
            href={altHref}
            hrefLang={lang === "fr" ? "en" : "fr"}
            aria-label={t.otherLanguageLabel}
            className="transition-colors hover:text-ink"
          >
            {t.otherLanguage}
          </Link>
        )}
      </nav>
    </header>
  );
}

export function SiteFooter({ lang = "fr" }: { lang?: Lang }) {
  return (
    <footer className="mx-auto mt-24 max-w-[1040px] px-6 sm:px-10">
      <div className="flex flex-col gap-3 border-t border-line py-10 text-sm text-mist sm:flex-row sm:justify-between">
        <p>
          Benjamin Arthuys · {new Date().getFullYear()}
        </p>
        <div className="flex gap-5">
          <a href={PENTAA_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
            Pentaa Studio
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
            LinkedIn
          </a>
          <Link
            href={blogPath(lang === "fr" ? "en" : "fr")}
            hrefLang={lang === "fr" ? "en" : "fr"}
            className="transition-colors hover:text-ink"
          >
            {lang === "fr" ? "In English" : "En français"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
