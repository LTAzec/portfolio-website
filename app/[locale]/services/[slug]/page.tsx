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
  const { heading, intro, sections, project, start } = serviceCopy[nl ? "nl" : "en"][slug];

  return (
    <>
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-40">
        <Container>
          <Link href="/#services" className="text-sm text-accent hover:underline">{nl ? "Alle diensten" : "All services"}</Link>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">{heading}</h1>
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">{intro}</p>
        </Container>
      </section>
      <section aria-labelledby="example-heading" className="pb-16 sm:pb-24">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-border bg-charcoal/40">
            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
              <div className="min-w-0 space-y-4">
                <p className="text-eyebrow text-accent">{project.label} / {project.name}</p>
                <h2 id="example-heading" className="text-balance text-2xl font-medium tracking-tight sm:text-3xl">{project.heading}</h2>
                <div className="max-w-prose space-y-4 text-[15px] leading-relaxed text-muted">
                  <p>{project.context}</p>
                  <p>{project.work}</p>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm font-medium text-accent">
                  <Link href={`/projects/${project.slug}`} className="underline-offset-4 hover:underline">
                    {nl ? "Bekijk het project:" : "View the project:"} {project.name} <span aria-hidden="true">→</span>
                  </Link>
                  {"secondary" in project && (
                    <Link href={`/projects/${project.secondary[1]}`} className="underline-offset-4 hover:underline">
                      {nl ? "Bekijk ook" : "See also"} {project.secondary[0]} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </div>
              <aside className="min-w-0 rounded-xl border border-border bg-background/60 p-5 sm:p-6">
                <h3 className="text-sm font-medium text-foreground">{nl ? "Zo werkt het" : "How it works"}</h3>
                <ol className="mt-4 divide-y divide-border">
                  {project.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 py-3 text-sm leading-relaxed text-foreground/90">
                      <span aria-hidden="true" className="mt-0.5 shrink-0 font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
            <div className="border-t border-border px-6 py-6 sm:px-10">
              <h3 className="font-medium">{nl ? "Wat kan dat voor jouw bedrijf betekenen?" : "What could this mean for your business?"}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted">{project.takeaway}</p>
            </div>
          </div>
        </Container>
      </section>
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
