import { Container } from "@/components/layout/Container";
import { WebsiteCaseVideo } from "./WebsiteCaseVideo";
import { Link } from "@/i18n/navigation";

const media = [
  {
    name: "Jansen Car Detailing",
    slug: "jansen-car-detailing",
    video: "/project_afbeeldingen/jansencardetailing/video%20website%20jansencardetailing.mp4",
    poster: "/service-cases/jansen-home.webp",
  },
  {
    name: "BSMetallic",
    slug: "bsmetallic",
    video: "/project_afbeeldingen/bsmetallic/Video%20Website%20BSMetallic.mp4",
    poster: "/service-cases/bsmetallic-home.webp",
  },
] as const;

const copy = {
  nl: {
    title: "Twee websites, elk gebouwd rond een ander vak",
    intro: "Van autodetailing tot maatwerk in staal: het ontwerp en de inhoud volgen wat de klant wil laten zien en wat bezoekers willen weten.",
    project: "Bekijk de volledige case",
    demo: "Videorondleiding",
    cases: {
      "jansen-car-detailing": {
        category: "Autodetailing · Diensten en aanvragen",
        heading: "Van behandeling kiezen tot offerte aanvragen",
        overview: "Voor Arno bouwde ik een donkere, mobiele website die zijn werk toont zonder dat bezoekers eerst door sociale media moeten zoeken. Je ziet welke detailingbehandelingen hij aanbiedt, hoe afgewerkte auto’s eruitzien en hoe je een offerte aanvraagt.",
        highlights: [
          "Een dienstenoverzicht voor buitenkant, interieur, polijsten en detailing aan huis.",
          "Afgewerkte auto’s bij elkaar op een aparte pagina met realisaties.",
          "Een duidelijke weg naar een offerteaanvraag, ook op gsm.",
        ],
      },
      bsmetallic: {
        category: "Metaalmaatwerk · Fotografie en realisaties",
        heading: "Het metaalwerk spreekt voor zich",
        overview: "Voor Bram koos ik een lichtere opmaak waarin grote foto’s de ruimte krijgen. Bezoekers kunnen ideeën opdoen tussen zijn realisaties, van stalen deuren tot meubels op maat, en hem daarna aanspreken over hun eigen project.",
        highlights: [
          "Een overzicht van diensten zoals laswerk, constructies en stalen of glazen deuren.",
          "Realisaties met aparte detailpagina’s, zodat bezoekers het materiaal en de afwerking kunnen bekijken.",
          "Een contactpagina om een idee voor maatwerk te bespreken.",
        ],
      },
    },
  },
  en: {
    title: "Two websites built around two different trades",
    intro: "From car detailing to custom steelwork, each design reflects what the business wants to show and what visitors need to find.",
    project: "Read the full case study",
    demo: "Website video tour",
    cases: {
      "jansen-car-detailing": {
        category: "Car detailing · Services and enquiries",
        heading: "From choosing a treatment to requesting a quote",
        overview: "I built a dark, mobile-friendly site that shows Arno’s work without sending visitors to social media. They can see which treatments are available, browse finished cars and request a quote.",
        highlights: [
          "An overview of exterior and interior detailing, polishing and on-site services.",
          "Completed cars collected on a dedicated projects page.",
          "A clear route to a quote request, including on mobile.",
        ],
      },
      bsmetallic: {
        category: "Custom metalwork · Photography and projects",
        heading: "Let the metalwork speak for itself",
        overview: "For Bram, I chose a lighter layout with room for large photos. Visitors can explore work ranging from steel doors to custom furniture before getting in touch about a project of their own.",
        highlights: [
          "A clear overview of welding, metal structures and steel or glazed doors.",
          "Individual project galleries that show materials and finishes in detail.",
          "A contact page for discussing custom work.",
        ],
      },
    },
  },
} as const;

export function WebsiteCases({ nl }: { nl: boolean }) {
  const local = copy[nl ? "nl" : "en"];
  return (
    <section aria-labelledby="website-cases" className="pb-16 sm:pb-24">
      <Container>
        <div className="mb-8 max-w-2xl sm:mb-10">
          <h2 id="website-cases" className="text-balance text-2xl font-medium tracking-tight sm:text-3xl">{local.title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{local.intro}</p>
        </div>
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {media.map(({ name, slug, video, poster }) => {
            const item = local.cases[slug];
            return (
              <article aria-labelledby={`case-${slug}`} key={slug} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-charcoal/40">
                <figure className="overflow-hidden border-b border-border bg-background">
                  <WebsiteCaseVideo
                    name={name}
                    label={nl ? "Speel de websitevideo af" : "Play the website tour"}
                    video={video}
                    poster={poster}
                  />
                  <figcaption className="px-6 py-3 text-xs text-muted sm:px-8">{local.demo} · {name}</figcaption>
                </figure>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-eyebrow text-accent">{item.category}</p>
                  <h3 id={`case-${slug}`} className="mt-3 text-2xl font-medium tracking-tight">{name}</h3>
                  <p className="mt-2 text-base font-medium text-foreground/90">{item.heading}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.overview}</p>
                  <ul className="mt-5 space-y-3 border-t border-border pt-5 text-sm leading-relaxed text-foreground/90">
                    {item.highlights.map((detail) => (
                      <li key={detail} className="flex gap-3"><span aria-hidden="true" className="text-accent">·</span>{detail}</li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <Link href={`/projects/${slug}`} aria-label={`${local.project}: ${name}`} className="text-sm font-medium text-accent underline-offset-4 hover:underline">
                      {local.project} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
