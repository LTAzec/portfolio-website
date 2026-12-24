import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { ServiceProjectCard } from "@/components/sections/ServiceProjectCard";
import { WebsiteCases } from "@/components/sections/WebsiteCases";
import { CTASection } from "@/components/ui/CTASection";
import { isServiceSlug, serviceCopy, serviceSlugs } from "@/data/services-seo";
import { Link } from "@/i18n/navigation";
import { localizedPath, localizedTitle, pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const { title, description } = serviceCopy[locale === "nl" ? "nl" : "en"][slug];
  const socialTitle = locale === "nl" ? title : `${title} | AZEC Digital`;
  return {
    title: localizedTitle(title, locale),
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
  const service = serviceCopy[nl ? "nl" : "en"][slug];
  const { heading, intro, sections, start } = service;

  return (
    <>
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-40">
        <Container>
          <Link href="/#services" className="text-sm text-accent hover:underline">{nl ? "Alle diensten" : "All services"}</Link>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">{heading}</h1>
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">{intro}</p>
        </Container>
      </section>
      {slug === "websites" ? <WebsiteCases nl={nl} /> : <ServiceProjectCard kind={slug} nl={nl} />}
      <section aria-labelledby="approach-heading" className="pb-16 sm:pb-24">
        <Container>
          <h2 id="approach-heading" className="text-2xl font-medium tracking-tight sm:text-3xl">{nl ? "Hoe pak ik het aan?" : "How I approach it"}</h2>
          <dl className="mt-6 max-w-3xl divide-y divide-border border-y border-border">
            {[...sections, start].map(([title, detail]) => (
              <div key={title} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6">
                <dt className="font-medium text-foreground">{title}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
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
