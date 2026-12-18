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
            <li
              key={key}
              className="flex flex-col rounded-xl border border-border bg-charcoal/40 p-6 sm:p-8"
            >
              <span aria-hidden="true" className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-pretty text-xl font-medium tracking-tight text-foreground">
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
              <Link href={servicePaths[key]} className="mt-5 self-start text-sm font-medium text-accent hover:underline">
                {t(`${key}.more`)} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
