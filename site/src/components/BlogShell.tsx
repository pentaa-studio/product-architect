import type { Lang } from "@/lib/blog";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

// Habillage des pages du blog. `altHref` mène à la même page dans l'autre langue, quand elle existe.
export default function BlogShell({
  children,
  lang = "fr",
  altHref,
}: {
  children: React.ReactNode;
  lang?: Lang;
  altHref?: string;
}) {
  return (
    <div lang={lang} className="min-h-screen">
      <SiteHeader lang={lang} altHref={altHref} />
      {children}
      <SiteFooter lang={lang} />
    </div>
  );
}
