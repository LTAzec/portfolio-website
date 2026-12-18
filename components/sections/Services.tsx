import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { servicePaths } from "@/data/services-seo";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = ["websites", "automation", "custom"] as const;
const examples = ["first", "second"] as const;

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-28 lg:py-32">
      <Container>
        <SectionHeading index="02" eyebrow={t("eyebrow")} title={t("title")} />

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((key, index) => (
            <li key={key} className="min-w-0">
              <Link
                href={servicePaths[key]}
                aria-labelledby={`service-${key}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-charcoal/40 p-6 transition-colors hover:border-accent/70 hover:bg-charcoal/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-8"
              >
                <span aria-hidden="true" className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 id={`service-${key}`} className="mt-5 text-pretty text-xl font-medium tracking-tight text-foreground">
                  {t(`${key}.title`)}
                </h3>
                <p className="mt-3 mb-5 text-[15px] leading-relaxed text-muted">
                  {t(`${key}.description`)}
                </p>
                <ul className="mt-auto space-y-2 border-t border-border pt-4 text-sm leading-relaxed text-foreground/90">
                  {examples.map((example) => (
                    <li key={example} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-accent">·</span>
                      {t(`${key}.${example}`)}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 self-start text-sm font-medium text-accent group-hover:underline">
                  {t(`${key}.more`)} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
