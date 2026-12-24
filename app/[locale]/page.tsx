import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { CTASection } from "@/components/ui/CTASection";

type HomeProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const title = t("metaTitle");
  const description = t("metaDescription");
  const documentTitle =
    locale === "nl" ? title : `${title} | AZEC Digital`;
  const socialTitle =
    locale === "nl" ? title : `${title} — AZEC Digital`;
  return {
    title: { absolute: documentTitle },
    description,
    alternates: pageAlternates("/", locale),
    openGraph: { title: socialTitle, description, siteName: "AZEC Digital", locale: locale === "nl" ? "nl_BE" : "en_US", type: "website" },
    twitter: { card: "summary_large_image", title: socialTitle, description },
  };
}
export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <>
      <Hero />
      <Services />
      <FeaturedProjects />
      <About />
      <Capabilities />
      <CTASection
        eyebrow={t("ctaEyebrow")}
        title={t("ctaTitle")}
        subtitle={t("ctaSubtitle")}
        primary={{ label: t("ctaPrimary"), href: locale === "nl" ? "/nl/contact" : "/contact" }}
        secondary={{ label: t("ctaSecondary"), href: locale === "nl" ? "/nl/projects" : "/projects" }}
      />
    </>
  );
}
