import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { CTASection } from "@/components/ui/CTASection";
import { isServiceSlug, serviceCopy, serviceSlugs } from "@/data/services-seo";
import { Link } from "@/i18n/navigation";
import { localizedPath, pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const { title, description } = serviceCopy[locale === "nl" ? "nl" : "en"][slug];
  const socialTitle = `${title} | AZEC Digital`;
  return {
    title,
    description,
    alternates: pageAlternates(`/services/${slug}`, locale),
    openGraph: { title: socialTitle, description, siteName: "AZEC Digital", locale: locale === "nl" ? "nl_BE" : "en_US", type: "website" },
    twitter: { card: "summary", title: socialTitle, description },
  };
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  setRequestLocale(locale);
  const nl = locale === "nl";
  const { heading, intro, sections, cases } = serviceCopy[nl ? "nl" : "en"][slug];

  return (
    <>
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-40">
        <Container>
          <Link href="/#services" className="text-sm text-accent hover:underline">{nl ? "Alle diensten" : "All services"}</Link>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">{heading}</h1>
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">{intro}</p>
        </Container>
      </section>
      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {sections.map(([title, detail], index) => (
              <article key={title} className="rounded-xl border border-border bg-charcoal/40 p-6 sm:p-8">
                <h2 className="text-xl font-medium">{title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{detail}</p>
                {index === 2 && cases.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-accent">
                    {cases.map(([name, project]) => <li key={project}><Link className="hover:underline" href={"/projects/" + project}>{name}</Link></li>)}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CTASection
        eyebrow={nl ? "Een vraag of project" : "A question or a project"}
        title={nl ? "Vertel me waar je {op vastloopt.}" : "Tell me {what you want to improve.}"}
        primary={{ label: nl ? "Vertel over je project" : "Tell me about your project", href: localizedPath("/contact", locale) }}
        secondary={{ label: nl ? "Bekijk mijn werk" : "See my work", href: localizedPath("/projects", locale) }}
      />
    </>
  );
}
