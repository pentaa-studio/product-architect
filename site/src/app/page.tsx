import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import PostList from "@/components/blog/PostList";
import { CHAPTERS } from "@/content/butterfly";
import { BUTTERFLY_URL, CAFE_URL, CONTACT_URL, LINKEDIN_URL, PENTAA_URL } from "@/content/site";
import { getPosts } from "@/lib/blog";

// Le parcours, dans l'ordre où il s'est vécu. Les étapes sans date restent sans date.
const path: { year?: string; text: string; where?: string }[] = [
  { year: "1986", text: "Né à Toulouse" },
  { year: "2008", text: "Je fonde une marque de vêtements", where: "PEE" },
  { year: "2009", text: "San Francisco, pour la vendre" },
  { year: "2012", text: "Product designer", where: "Mediaswapp" },
  { year: "2012", text: "Trois ans à Barcelone" },
  { year: "2015", text: "Développeur front", where: "Mobintouch" },
  { text: "Rédacteur en chef d’un blog tech" },
  { text: "La van life, dans un camion aménagé de A à Z" },
  { text: "Développeur logiciel, certification d’État" },
  { text: "Le Pays Basque, et les vagues" },
  { year: "2018", text: "Product manager, puis head of product", where: "Syment" },
  { year: "2021", text: "Chief Product Officer", where: "Ternoa" },
  { year: "2023", text: "Product Architect", where: "Pentaa Studio" },
  { text: "J’enseigne aussi l’IA", where: "CCI Bayonne Pays Basque, Maria Schools" },
];

function Section({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-line py-16 md:py-24">
      <Reveal className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-12">
        <h2 className="label pt-1">{label}</h2>
        <div className="max-w-[640px]">{children}</div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  const posts = getPosts("fr");

  return (
    <>
      <SiteHeader />

      <main className="mx-auto max-w-[1040px] px-6 sm:px-10">
        {/* Présentation */}
        <section className="pt-16 pb-20 md:pt-28 md:pb-28">
          <div className="grid gap-8 md:grid-cols-[180px_1fr] md:gap-12">
            <div className="relative size-16 overflow-hidden rounded-full bg-paper md:size-20">
              <Image
                src="/benjamin-arthuys.webp"
                alt="Portrait de Benjamin Arthuys"
                fill
                priority
                sizes="80px"
                className="object-cover grayscale"
              />
            </div>
            <div className="max-w-[680px]">
              <h1 className="text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.25] font-light tracking-[-0.02em]">
                Je conçois des produits numériques depuis une quinzaine d’années, et j’écris sur ce que l’IA change à nos
                façons de créer.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                Product Architect chez{" "}
                <a href={PENTAA_URL} target="_blank" rel="noopener noreferrer" className="link">
                  Pentaa Studio
                </a>
                , au Pays Basque. Designer, développeur, puis responsable produit dans plusieurs startups. Ici, je
                partage ce que j’apprends en chemin.
              </p>
            </div>
          </div>
        </section>

        {/* Écrits */}
        {posts.length > 0 && (
          <Section id="ecrits" label="Écrits">
            <PostList posts={posts.slice(0, 4)} lang="fr" />
            <p className="mt-8 flex gap-6 text-[0.9375rem]">
              <Link href="/blog" className="link">
                Tous les écrits
              </Link>
              <Link href="/en/blog" hrefLang="en" className="link text-mist">
                In English
              </Link>
            </p>
          </Section>
        )}

        {/* Parcours */}
        <Section id="parcours" label="Parcours">
          <p className="text-xl leading-relaxed tracking-tight">Une vie qui ondule.</p>
          <p className="mt-4 leading-relaxed text-mist">
            Une marque de vêtements à 22 ans, San Francisco, Barcelone, la van life, le Pays Basque. Graphiste, designer,
            développeur, rédacteur en chef, CPO. Ça monte, ça descend, comme la vie, et chaque vague m’a appris quelque
            chose.
          </p>
          <ol className="mt-10 border-t border-line">
            {path.map((step, i) => (
              <li key={i} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-line py-3 text-[0.9375rem]">
                <span className="tabular-nums text-mist">{step.year}</span>
                <span>
                  {step.text}
                  {step.where && <span className="text-mist"> · {step.where}</span>}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        {/* Méthode */}
        <Section id="methode" label="Méthode">
          <p className="text-xl leading-relaxed tracking-tight">Le Butterfly Process</p>
          <p className="mt-4 leading-relaxed text-mist">
            Treize chapitres que j’ai façonnés en près de quinze ans de startups, de Barcelone à Biarritz. C’est le fil
            de tout ce que je fais. Je l’ai écrit comme un livre, et il est en accès libre.
          </p>
          <blockquote className="mt-8 border-l border-line pl-5 italic text-mist">
            « Un process qui ne bouge pas est déjà mort. »
          </blockquote>
          <ol className="mt-10 gap-x-8 text-[0.9375rem] sm:columns-2">
            {CHAPTERS.map((title, i) => (
              <li key={title} className="flex break-inside-avoid gap-3 pb-2">
                <span className="w-5 shrink-0 tabular-nums text-mist">{String(i).padStart(2, "0")}</span>
                <span>{title}</span>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[0.9375rem]">
            <a href={BUTTERFLY_URL} target="_blank" rel="noopener noreferrer" className="link">
              Lire le Butterfly Process
            </a>
          </p>
        </Section>

        {/* Un café */}
        <Section id="cafe" label="Un café">
          <p className="text-xl leading-relaxed tracking-tight">On en parle ?</p>
          <p className="mt-4 leading-relaxed text-mist">
            Si tu as envie de parler d’un projet, d’une idée qui te travaille ou simplement d’échanger, je prends
            volontiers quinze minutes pour un café, en visio ou au Pays Basque. Sans rien à vendre.
          </p>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.9375rem]">
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink px-5 py-2.5 transition-colors hover:bg-ink hover:text-bone"
            >
              {CAFE_URL ? "Choisir un créneau" : "M’écrire sur LinkedIn"}
            </a>
            {CAFE_URL && (
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link text-mist">
                ou m’écrire sur LinkedIn
              </a>
            )}
          </p>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
