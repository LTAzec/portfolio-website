import type { TimelineItem } from "@/lib/types";
import { loc, locArr } from "@/lib/i18n";

/**
 * Background entries for the About page. Sourced from the actual CV.
 * Filtered downstream by `type`:
 *   - "work" / "studio" → BackgroundSection (featured + compact rows)
 *   - "education"       → Education Timeline
 *
 * The current role is featured; earlier experience appears below it.
 */
export const experience: TimelineItem[] = [
  {
    year: loc("2026 – present", "2026 – heden"),
    title: "Software Engineer Industrial Automation & AI",
    meta: "KSE",
    category: loc("Current role", "Huidige functie"),
    featured: true,
    body: locArr(
      [
        "At KSE I develop software for industrial automation. I build tools that take repetitive work off engineers’ hands and help them configure control systems more consistently.",
        "I also explore where AI can help in that workflow, for example by preparing configurations for engineers to review.",
      ],
      [
        "Bij KSE bouw ik software voor industriële automatisatie. Ik ontwikkel tools die terugkerend werk van engineers overnemen en hen helpen om besturingssystemen op een consistente manier in te richten.",
        "Ik onderzoek ook waar AI daarbij kan helpen, bijvoorbeeld door configuraties voor te bereiden die engineers daarna zelf controleren.",
      ],
    ),
    type: "work",
  },
  {
    year: "2024 — 2025",
    title: loc("Software Engineering Internship", "Stage software engineering"),
    meta: loc("AZ Turnhout — regional hospital", "AZ Turnhout — regionaal ziekenhuis"),
    category: loc("Software", "Software"),
    description: loc(
      "I worked on software for the hospital pharmacy and learned how to fit new tools around the work of the people using them every day.",
      "Ik werkte aan software voor de ziekenhuisapotheek en leerde hoe je nieuwe tools laat aansluiten op het dagelijkse werk van gebruikers.",
    ),
    type: "work",
  },
  {
    year: "2023 — 2024",
    title: loc("First Line Support", "Eerstelijns support"),
    meta: "CMC",
    category: loc("Support", "Support"),
    description: loc(
      "First-line IT support — diagnosing incidents, walking non-technical users through fixes, and translating vague problem reports into clear next steps. Where I learned to listen first and reach for the keyboard second.",
      "Eerstelijns IT-support — incidenten diagnosticeren, niet-technische gebruikers door oplossingen loodsen en vage probleemmeldingen vertalen naar duidelijke vervolgstappen. Hier leerde ik eerst te luisteren en pas daarna naar het toetsenbord te grijpen.",
    ),
    type: "work",
  },
  {
    year: "Seasonal",
    title: loc("Snowboard Instructor · Animator", "Snowboardinstructeur · animator"),
    meta: "Ski & Snowboard Kempen",
    category: loc("Coaching", "Coaching"),
    description: loc(
      "Teaching snowboard groups across all levels. Reading a room, breaking complex movements into steps, keeping a group calm and confident. The same soft skills that show up later when explaining a refactor or migration to a non-technical stakeholder.",
      "Snowboardgroepen lesgeven op alle niveaus. Een groep aanvoelen, complexe bewegingen in stappen opdelen, een groep rustig en zelfverzekerd houden. Dezelfde soft skills die later terugkomen bij het uitleggen van een refactor of migratie aan een niet-technische stakeholder.",
    ),
    type: "work",
  },
  {
    year: "2022 — 2025",
    title: loc("Associate Degree · Programmeren", "Associate degree · Programmeren"),
    meta: "Thomas More — Geel",
    description: loc(
      "Three-year associate programme focused on software development: object-oriented programming, databases, REST APIs, full-stack web and mobile, and applied real-world projects. Foundation for everything in the studio today.",
      "Driejarige associate-opleiding gericht op softwareontwikkeling: objectgeoriënteerd programmeren, databases, REST API's, full-stack web en mobiel, en toegepaste praktijkprojecten. De basis voor alles in de studio van vandaag.",
    ),
    type: "education",
  },
];
