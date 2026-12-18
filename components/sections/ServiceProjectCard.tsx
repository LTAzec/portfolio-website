import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";

const projects = {
  automation: {
    name: "AZ Turnhout",
    slug: "az-turnhout-tooling",
    image: "/service-cases/az-turnhout-demo.webp",
    caption: { nl: "Beeld uit de stagevideo: beheer van stamgegevens.", en: "From the internship demo: managing reference data." },
    alt: { nl: "Beheerscherm van het apotheekproject bij AZ Turnhout, met de gegevenslijst onleesbaar gemaakt.", en: "The AZ Turnhout pharmacy project’s management screen with its data list obscured." },
  },
  ai: {
    name: "Aria",
    slug: "aria",
    image: "/service-cases/aria-demo.webp",
    caption: { nl: "Beeld uit de bestaande Aria-demo: de lokale AI wordt gestart.", en: "From the original Aria demo: starting the local AI." },
    alt: { nl: "Aria-demovideo met het opstartscript voor de lokale AI.", en: "The Aria video demo showing the startup script for its local AI." },
  },
} as const;

const copy = {
  "nl": {
    "automation": {
      "category": "Stageproef · Automatisatie",
      "heading": "Van FileMaker naar SQL Server",
      "overview": "Voor mijn stageproef bij AZ Turnhout werkte ik aan interne tools voor het bereidingslogboek van de apotheek. Ik bouwde een migratie die bestaande gegevens omzet en importeert, zodat ze niet handmatig opnieuw ingevoerd hoeven te worden.",
      "highlights": [
        "Leest de bestaande gegevens uit een FileMaker-export.",
        "Zet ze om naar één formaat voor de nieuwe toepassing.",
        "Kan opnieuw worden uitgevoerd zonder dezelfde records dubbel in te voeren."
      ],
      "note": "Voor een klein bedrijf kan datzelfde principe bijvoorbeeld offerteaanvragen uit een formulier automatisch in een klantenoverzicht zetten en ontbrekende gegevens markeren."
    },
    "ai": {
      "category": "Eigen project · AI-integratie",
      "heading": "Van gesproken vraag naar actie",
      "overview": "Aria is mijn eigen spraakassistent. Hij zet een gesproken vraag om in tekst, kiest de juiste functie en geeft de opdracht door. Voor verlichting voert Home Assistant de actie uit.",
      "highlights": [
        "Begrijpt gesproken opdrachten en kan antwoorden voorlezen.",
        "Kiest een afgebakende functie in plaats van zomaar apparaten aan te sturen.",
        "Gebouwd als uitbreidbaar prototype, met verlichting als concreet voorbeeld."
      ],
      "note": "Voor een bedrijf kan dezelfde aanpak bijvoorbeeld helpen om in handleidingen te zoeken en de bron te tonen, of een antwoord klaar te zetten dat iemand vóór verzending kan nakijken."
    }
  },
  "en": {
    "automation": {
      "category": "Internship project · Automation",
      "heading": "From FileMaker to SQL Server",
      "overview": "For my internship project at AZ Turnhout, I worked on internal tools for the pharmacy’s compounding logbook. I built a migration that converts and imports existing records so they do not have to be re-entered manually.",
      "highlights": [
        "Reads existing records from a FileMaker export.",
        "Converts them to a consistent format for the new application.",
        "Can be run again without inserting duplicate records."
      ],
      "note": "For a small business, the same approach could put website enquiries into a customer overview automatically and flag missing information for review."
    },
    "ai": {
      "category": "Personal project · AI integration",
      "heading": "From a spoken request to an action",
      "overview": "Aria is my own voice assistant. It turns a spoken request into text, chooses a function and hands off the action. For lighting, Home Assistant carries it out.",
      "highlights": [
        "Understands spoken requests and can read answers aloud.",
        "Uses a specific function rather than taking unrestricted control of devices.",
        "Built as an extensible prototype, with lighting as a practical example."
      ],
      "note": "In a business, the same approach could search manuals and show the source, or prepare a reply for someone to review before sending."
    }
  }
} as const;

const flow = {
  nl: {
    automation: [["01", "FileMaker-export", "Haal de bestaande gegevens op"], ["02", "Gegevens omzetten", "Maak één vast formaat"], ["03", "SQL Server", "Importeer zonder dubbele records"]],
    ai: [["01", "Gesproken vraag", "Zet spraak om naar tekst"], ["02", "Aria", "Vind de juiste functie"], ["03", "Home Assistant", "Voer de lichtopdracht uit"]],
  },
  en: {
    automation: [["01", "FileMaker export", "Read the existing records"], ["02", "Data conversion", "Make the format consistent"], ["03", "SQL Server", "Import without duplicate records"]],
    ai: [["01", "Spoken request", "Turn speech into text"], ["02", "Aria", "Choose the right function"], ["03", "Home Assistant", "Carry out the lighting request"]],
  },
} as const;

type Kind = keyof typeof projects;

export function ServiceProjectCard({ kind, nl }: { kind: Kind; nl: boolean }) {
  const language = nl ? "nl" : "en";
  const item = copy[language][kind];
  const project = projects[kind];
  const steps = flow[language][kind];

  return (
    <section aria-labelledby="service-project" className="pb-16 sm:pb-24">
      <Container>
        <h2 id="service-project" className="mb-8 text-2xl font-medium tracking-tight sm:text-3xl">{nl ? "Een voorbeeld uit de praktijk" : "A real project example"}</h2>
        <article aria-labelledby={`case-${project.slug}`} className="overflow-hidden rounded-2xl border border-border bg-charcoal/40">
          <figure className="border-b border-border bg-background/80">
            <div className={`relative aspect-[16/10] max-h-[30rem] w-full ${kind === "automation" ? "bg-[#f8f8f8]" : "bg-[#171717]"}`}>
              <Image
                src={project.image}
                alt={project.alt[language]}
                fill
                sizes="(min-width: 1280px) 1180px, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="px-6 py-3 text-xs leading-relaxed text-muted sm:px-8">{project.caption[language]}</figcaption>
          </figure>
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,4fr)] lg:gap-10">
            <div className="min-w-0">
              <p className="text-eyebrow text-accent">{item.category}</p>
              <h3 id={`case-${project.slug}`} className="mt-3 text-2xl font-medium tracking-tight">{project.name}</h3>
              <p className="mt-2 text-base font-medium text-foreground/90">{item.heading}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.overview}</p>
              <ul className="mt-5 space-y-3 border-t border-border pt-5 text-sm leading-relaxed text-foreground/90">
                {item.highlights.map((detail) => (
                  <li key={detail} className="flex gap-3"><span aria-hidden="true" className="text-accent">·</span>{detail}</li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-5 text-[15px] leading-relaxed text-muted">{item.note}</p>
              <Link href={`/projects/${project.slug}`} className="mt-6 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline">
                {nl ? "Bekijk de volledige case" : "Read the full case study"} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="min-w-0">
              <h4 className="text-eyebrow text-accent">{nl ? "Het proces in drie stappen" : "The process in three steps"}</h4>
              <ol className="mt-4 grid gap-3">
                {steps.map(([index, title, detail]) => (
                  <li className="grid grid-cols-[2.4rem_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border bg-charcoal/60 p-4" key={index}>
                    <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg border border-accent/25 bg-accent/10 font-mono text-xs font-medium text-accent">{index}</span>
                    <span>
                      <span className="block text-sm font-medium text-foreground">{title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">{detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
