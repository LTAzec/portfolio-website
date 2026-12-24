import type { Project } from "@/lib/types";
import { applyProjectMedia } from "@/lib/apply-project-media";
import { loc, locArr, resolveLocalizedDeep, type Locale } from "@/lib/i18n";

/**
 * Single source of truth for portfolio projects.
 * Featured projects render in <FeaturedProjects /> and on /projects.
 * Each project has a case study page at /projects/[slug].
 *
 * Projects with `caseStudy.longForm` get the editorial long-form layout;
 * everything else falls back to the basic case-study renderer.
 *
 * Static assets live under `public/projects/<slug>/` (public URL `/projects/...`).
 * Card + basic gallery media for Jansen are merged from
 * `data/project-media-manifest.ts` (regenerate: `npm run media:discover`).
 *
 * AZ Turnhout nested folders are not renamed — paths use percent-encoding
 * where directory or file names contain spaces. `assetExists` decodes first.
 */

const AZ_BASE = "/project_afbeeldingen/az-turnhout/Afbeeldingen_Stage";
const AZ_VOORRAAD = `${AZ_BASE}/voorraadbeheer`;
const AZ_LICENSE = `${AZ_BASE}/LicentieTool`;
const AZ_SERVICEDESK = `${AZ_BASE}/ServiceDesk%20Dashboard`;
const AZ_INSTALLER = `${AZ_BASE}/Installer%20tool`;

const AZ_VIDEO_VOORRAAD = `${AZ_VOORRAAD}/voorraadbeheer%20nieuwe%20video%20met%20blur.mp4`;
const AZ_VIDEO_INSTALLER = `${AZ_INSTALLER}/installer%20tool.mp4`;
const AZ_CARD_VIDEO = AZ_VIDEO_VOORRAAD;

// Auto-discovery roots for the four internal-project showcases on the
// AZ Turnhout case-study page. Files dropped into these folders are
// picked up at render time by `discoverInternalProjectMedia`.
const AZ_PROJECTS_BASE = "/project_afbeeldingen/az-turnhout/projects";
const AZ_PROJECT_VOORRAAD = `${AZ_PROJECTS_BASE}/voorraadbeheer`;
const AZ_PROJECT_INSTALLER = `${AZ_PROJECTS_BASE}/Installer%20tool`;
const AZ_PROJECT_LICENSE = `${AZ_PROJECTS_BASE}/LicentieTool`;
const AZ_PROJECT_SERVICEDESK = `${AZ_PROJECTS_BASE}/ServiceDesk%20Dashboard`;

const baseProjects: Project[] = [
  {
    slug: "bsmetallic",
    title: loc("BSMetallic", "BSMetallic"),
    heading: loc("BSMetallic", "Website voor BSMetallic"),
    seoTitle: loc(
      "BSMetallic",
      "Website BSMetallic voor metaalmaatwerk: case | AZEC Digital",
    ),
    seoDescription: loc(
      "Premium website for custom metalwork.",
      "Hoe ik voor BSMetallic een website bouwde waarin grote foto’s van het metaalmaatwerk centraal staan, met aparte pagina’s per realisatie. Bekijk de case.",
    ),
    tagline: loc(
      "Premium website for custom metalwork.",
      "Premium website voor maatwerk in metaal.",
    ),
    description: loc(
      "A complete design and development project for BSMetallic — an editorial, photography-led website that brings custom metalwork, completed projects, contact and moderated customer reviews together in one production-ready platform.",
      "Een volledig ontwerp- en ontwikkeltraject voor BSMetallic — een editoriale, fotografiegedreven website die metaalmaatwerk, realisaties, contact en gemodereerde klantreviews samenbrengt in één productieklare omgeving.",
    ),
    role: loc("Designer & Developer", "Designer en ontwikkelaar"),
    year: 2026,
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Resend",
      "GitHub API",
      "Vercel",
    ],
    highlights: locArr(
      [
        "Designed and developed end-to-end for a real custom metalwork business",
        "Project portfolio with dynamic detail pages and curated realisation galleries",
        "Moderated review flow using signed links, Resend and the GitHub Contents API",
      ],
      [
        "Van ontwerp tot ontwikkeling uitgevoerd voor een echt maatwerkbedrijf",
        "Realisatieportfolio met dynamische detailpagina's en zorgvuldig opgebouwde galerijen",
        "Gemodereerde reviewflow met ondertekende links, Resend en de GitHub Contents API",
      ],
    ),
    status: "live",
    featured: true,
    accent: "cyan",
    links: {
      live: "https://www.bsmetallic.com",
    },
    media: {
      type: "video",
      src: "/project_afbeeldingen/bsmetallic/Video%20Website%20BSMetallic.mp4",
      alt: loc(
        "BSMetallic website preview",
        "Preview van de BSMetallic-website",
      ),
    },
    caseStudy: {
      overview: loc(
        "BSMetallic creates custom steel and metalwork, from steel-and-glass doors and window constructions to furniture, railings and one-off structures. The website was designed and built to give that craftsmanship the visual space it deserves and turn interest into direct contact.",
        "BSMetallic maakt maatwerk in staal en metaal, van stalen en glazen deuren en raamconstructies tot meubels, leuningen en unieke constructies. De website werd ontworpen en gebouwd om dat vakmanschap visueel centraal te zetten en interesse om te zetten in rechtstreeks contact.",
      ),
      problem: loc(
        "The work is highly visual and project-specific, but it needed a coherent digital presentation. Visitors had to understand the range quickly, browse real work without losing context, and reach Bram just as easily on mobile as on desktop.",
        "Het werk is sterk visueel en projectspecifiek, maar had nood aan een samenhangende digitale presentatie. Bezoekers moesten het aanbod snel begrijpen, echte realisaties met context kunnen bekijken en Bram op mobiel even eenvoudig bereiken als op desktop.",
      ),
      solution: loc(
        "A responsive editorial website built around real photography, restrained typography and a structured realisation portfolio. Contact, Instagram and customer reviews sit inside the same experience, with production mail and moderation flows behind the visible interface.",
        "Een responsieve editoriale website rond echte fotografie, rustige typografie en een gestructureerd realisatieportfolio. Contact, Instagram en klantreviews maken deel uit van dezelfde ervaring, met productieklare mail- en moderatieflows achter de zichtbare interface.",
      ),
      result: loc(
        "A complete commercial web presence on its own domain: clear positioning, seven project routes, responsive navigation, direct contact, moderated social proof and a production SEO baseline.",
        "Een volledige commerciële webaanwezigheid op een eigen domein: duidelijke positionering, zeven projectroutes, responsieve navigatie, rechtstreeks contact, gemodereerde social proof en een productieklare SEO-basis.",
      ),
      longForm: {
        contextTags: locArr(
          ["Client work", "Metalwork", "Design & development", "Belgium"],
          ["Klantwerk", "Metaalmaatwerk", "Design en development", "België"],
        ),
        heroLayout: "split",
        heroMedia: {
          kind: "video",
          src: "/project_afbeeldingen/bsmetallic/Video%20Website%20BSMetallic.mp4",
          alt: loc(
            "BSMetallic website preview",
            "Preview van de BSMetallic-website",
          ),
          caption: loc(
            "BSMetallic · live website walkthrough",
            "BSMetallic · rondleiding door de live website",
          ),
          aspect: "aspect-[1/1]",
          fit: "contain",
        },
        mediaDir: "/project_afbeeldingen/bsmetallic/showcase",
        mediaOrder: [
          "dubbele-stalen-deur-met-glas-dressing-01.jpg",
          "asymmetrische-stalen-boekenkast-houten-planken-01.jpg",
          "trapleuning-01.jpeg",
        ],
        mediaOverrides: {
          "dubbele-stalen-deur-met-glas-dressing-01.jpg": {
            alt: loc(
              "Custom steel-and-glass double doors by BSMetallic",
              "Dubbele stalen deuren met glas op maat van BSMetallic",
            ),
            caption: loc(
              "custom steel-and-glass double doors",
              "dubbele stalen deuren met glas op maat",
            ),
            aspect: "aspect-[3/4]",
            objectPosition: "center center",
          },
          "asymmetrische-stalen-boekenkast-houten-planken-01.jpg": {
            alt: loc(
              "Asymmetric custom steel bookcase with wooden shelves",
              "Asymmetrische stalen maatwerkkast met houten legvlakken",
            ),
            caption: loc(
              "custom steel bookcase with wooden shelves",
              "stalen maatwerkkast met houten legvlakken",
            ),
            aspect: "aspect-[3/4]",
          },
          "trapleuning-01.jpeg": {
            alt: loc(
              "Minimal custom steel stair railing by BSMetallic",
              "Minimalistische stalen trapleuning op maat van BSMetallic",
            ),
            caption: loc(
              "minimal steel stair railing",
              "minimalistische stalen trapleuning",
            ),
            aspect: "aspect-[3/4]",
          },
        },
        sectionLabels: {
          problem: { eyebrow: loc("The brief", "De opdracht") },
          tooling: {
            eyebrow: loc("Design direction", "Designrichting"),
            heading: loc(
              "Quiet design, strong craftsmanship",
              "Rustig ontwerp, sterk vakmanschap",
            ),
            description: loc(
              "The interface stays deliberately restrained so the project photography, materials and details remain the focus.",
              "De interface blijft bewust ingetogen zodat de projectfotografie, materialen en details centraal blijven staan.",
            ),
          },
          showcase: {
            eyebrow: loc("Selected work", "Geselecteerd werk"),
            heading: loc(
              "Real projects, not stock imagery",
              "Echte realisaties, geen stockbeelden",
            ),
            description: loc(
              "A selection of the photography that shapes the live website and its project portfolio.",
              "Een selectie uit de fotografie die de live website en het realisatieportfolio vormgeeft.",
            ),
          },
          engineering: {
            eyebrow: loc("Development", "Ontwikkeling"),
            heading: loc(
              "A small site with complete production flows",
              "Een compacte site met volledige productieflows",
            ),
            description: loc(
              "The visible experience stays simple; the implementation behind contact, reviews and publishing does the heavier work.",
              "De zichtbare ervaring blijft eenvoudig; de implementatie achter contact, reviews en publicatie doet het zwaardere werk.",
            ),
          },
          results: {
            eyebrow: loc("Outcome", "Resultaat"),
            heading: loc(
              "A complete digital home for BSMetallic",
              "Een volledige digitale thuis voor BSMetallic",
            ),
          },
          closing: { eyebrow: loc("Live", "Online") },
        },
        context: locArr(
          [
            "BSMetallic is Bram's custom metalwork business in Zoersel. The work ranges from steel-and-glass doors and large window constructions to furniture, railings and smaller one-off pieces. Every commission is different, which made the real project photography the most important content on the site.",
            "I handled both design and development. The goal was not to turn the company into a generic construction brand, but to build a calm, premium frame around the work: enough structure to explain the offer, enough space to let each realisation speak for itself.",
          ],
          [
            "BSMetallic is Brams maatwerkbedrijf in Zoersel. Het werk gaat van stalen en glazen deuren en grote raamconstructies tot meubels, leuningen en kleinere unieke stukken. Elke opdracht is anders, waardoor de echte projectfotografie de belangrijkste inhoud van de site werd.",
            "Ik stond in voor zowel design als development. Het doel was niet om van het bedrijf een generiek bouwmerk te maken, maar om een rustig, premium kader rond het werk te bouwen: genoeg structuur om het aanbod uit te leggen en genoeg ruimte om elke realisatie voor zichzelf te laten spreken.",
          ],
        ),
        problemDetail: {
          paragraphs: locArr(
            [
              "The website had to communicate range without becoming a catalogue. A visitor looking for a steel door should immediately recognise the service, while someone interested in a custom cabinet or railing still needs to feel that the same maker can help them.",
              "The second constraint was trust. This is commissioned work in people's homes, so clear contact, real photography, readable project context and a polished mobile experience mattered more than decorative effects.",
              "Finally, the production layer had to be real: a working contact flow, a safe review process, proper metadata and a deployment setup that could keep the site current after launch.",
            ],
            [
              "De website moest het brede aanbod tonen zonder een catalogus te worden. Een bezoeker die een stalen deur zoekt, moest die dienst meteen herkennen, terwijl iemand met interesse in een kast of leuning ook moest voelen dat dezelfde maker kan helpen.",
              "De tweede uitdaging was vertrouwen. Het gaat om maatwerk in woningen, waardoor duidelijke contactmogelijkheden, echte fotografie, leesbare projectcontext en een verzorgde mobiele ervaring belangrijker waren dan decoratieve effecten.",
              "Ten slotte moest ook de productielaag echt werken: een contactflow, een veilige reviewprocedure, correcte metadata en een deploymentopzet waarmee de site na lancering actueel kan blijven.",
            ],
          ),
          media: [],
        },
        tooling: [
          {
            eyebrow: loc("01 · Art direction", "01 · Beeldrichting"),
            title: loc("Photography leads", "Fotografie leidt"),
            description: loc(
              "Large, rounded image frames and deliberate crops give the real metalwork priority throughout the site.",
              "Grote afgeronde beeldkaders en bewuste uitsneden geven het echte metaalwerk overal voorrang.",
            ),
          },
          {
            eyebrow: loc("02 · Typography", "02 · Typografie"),
            title: loc("Editorial, not industrial", "Editoriaal, niet industrieel"),
            description: loc(
              "Cormorant Garamond brings character to headings; Manrope keeps navigation, labels and body copy precise and accessible.",
              "Cormorant Garamond geeft karakter aan de titels; Manrope houdt navigatie, labels en lopende tekst precies en toegankelijk.",
            ),
          },
          {
            eyebrow: loc("03 · Structure", "03 · Structuur"),
            title: loc("From overview to detail", "Van overzicht naar detail"),
            description: loc(
              "A central project model drives the realisations overview, dynamic detail pages, galleries and related-project navigation.",
              "Een centraal projectmodel stuurt het realisatieoverzicht, dynamische detailpagina's, galerijen en navigatie naar andere projecten aan.",
            ),
          },
          {
            eyebrow: loc("04 · Responsive", "04 · Responsief"),
            title: loc("The same hierarchy at every size", "Dezelfde hiërarchie op elk formaat"),
            description: loc(
              "The editorial grids collapse cleanly, while the compact mobile header keeps every page and Instagram within reach.",
              "De editoriale grids schalen helder terug, terwijl de compacte mobiele header elke pagina en Instagram bereikbaar houdt.",
            ),
          },
        ],
        showcase: [],
        engineering: [
          {
            index: "01",
            title: loc("Dynamic realisation architecture", "Dynamische realisatiearchitectuur"),
            body: loc(
              "Seven project routes are generated from one typed data source, including galleries, multi-realisation groupings and deterministic related-project cards.",
              "Zeven projectroutes worden vanuit één getypeerde databron opgebouwd, inclusief galerijen, groeperingen van realisaties en deterministische kaarten met gerelateerde projecten.",
            ),
          },
          {
            index: "02",
            title: loc("Production contact flow", "Productieklare contactflow"),
            body: loc(
              "The contact form validates and escapes input server-side, uses a honeypot, and sends through Resend with the visitor address as reply-to.",
              "Het contactformulier valideert en escaped invoer server-side, gebruikt een honeypot en verzendt via Resend met het adres van de bezoeker als reply-to.",
            ),
          },
          {
            index: "03",
            title: loc("Moderated customer reviews", "Gemodereerde klantreviews"),
            body: loc(
              "Submissions never publish immediately. Bram receives signed approve/reject links; approval strips the email and writes the public review through the GitHub Contents API, triggering the normal deployment flow.",
              "Inzendingen verschijnen nooit meteen. Bram ontvangt ondertekende goedkeurings- en afwijzingslinks; bij goedkeuring wordt het e-mailadres verwijderd en schrijft de GitHub Contents API de publieke review weg, waarna de gewone deploymentflow start.",
            ),
          },
          {
            index: "04",
            title: loc("SEO and production polish", "SEO en productiepolish"),
            body: loc(
              "Unique metadata, canonical URLs, Open Graph data, sitemap and robots routes support the custom-domain Vercel deployment.",
              "Unieke metadata, canonicals, Open Graph-data, sitemap- en robotsroutes ondersteunen de Vercel-deployment op het eigen domein.",
            ),
          },
        ],
        results: {
          paragraphs: locArr(
            [
              "The result is a focused commercial website that makes the work understandable without over-explaining it. Visitors can move from the homepage into individual realisations, compare related projects and contact Bram without losing the visual thread.",
              "The finished build combines the parts a small business site actually needs: responsive presentation, a maintainable project model, direct Instagram access, reliable email delivery, moderated reviews and a production SEO baseline on a custom domain.",
              "For AZEC Digital, BSMetallic is a complete client case: brand-sensitive design and frontend craft, backed by the less visible server and publishing flows needed to keep the site useful after launch.",
            ],
            [
              "Het resultaat is een gerichte commerciële website die het werk begrijpelijk maakt zonder het te oververklaren. Bezoekers gaan van de homepage naar afzonderlijke realisaties, vergelijken verwante projecten en nemen contact op zonder de visuele lijn te verliezen.",
              "De afgewerkte build combineert wat een website voor een klein bedrijf echt nodig heeft: responsieve presentatie, een onderhoudbaar projectmodel, rechtstreekse Instagram-toegang, betrouwbare e-mail, gemodereerde reviews en een productieklare SEO-basis op een eigen domein.",
              "Voor AZEC Digital is BSMetallic een volledige klantcase: merkgevoelig design en frontendafwerking, ondersteund door de minder zichtbare server- en publicatieflows die de site ook na lancering bruikbaar houden.",
            ],
          ),
        },
        closing: locArr(
          [
            "BSMetallic is live at bsmetallic.com. The case is a good example of the kind of client work I like most: a tangible craft, strong source material and a digital product that stays quiet enough to let both speak.",
          ],
          [
            "BSMetallic staat live op bsmetallic.com. De case is een goed voorbeeld van het soort klantwerk dat ik het liefst doe: tastbaar vakmanschap, sterk bronmateriaal en een digitaal product dat rustig genoeg blijft om beide te laten spreken.",
          ],
        ),
      },
    },
  },
  {
    slug: "az-turnhout-tooling",
    title: loc("AZ Turnhout — internal tooling", "AZ Turnhout — interne tooling"),
    tagline: loc(
      "Internal applications and migration tooling for the AZ Turnhout pharmacy compounding workflow.",
      "Interne applicaties en migratietooling voor het bereidingsproces van de apotheek van AZ Turnhout.",
    ),
    description: loc(
      "A focused suite of internal tools around the AZ Turnhout pharmacy compounding workflow — a SQL Server back-end with a repository layer of stored procedures, a Python pipeline that migrates legacy FileMaker data into the new schema, and an internal CLI for AD-bound Microsoft 365 license management.",
      "Een gerichte set interne tools rond het bereidingsproces van de apotheek van AZ Turnhout — een SQL Server-backend met een repository-laag van stored procedures, een Python-pipeline die de oude FileMaker-data naar het nieuwe schema migreert, en een interne CLI voor Microsoft 365-licentiebeheer gekoppeld aan Active Directory.",
    ),
    role: loc("Developer", "Ontwikkelaar"),
    year: 2025,
    stack: [
      "Next.js",
      "TypeScript",
      "SQL Server",
      "Python",
      "PowerShell",
      "Tailwind",
    ],
    highlights: locArr(
      [
        "Repository-style stored-procedure layer on SQL Server — Activate · Delete · Filter · Get · Insert · Sorteer · Update per entity",
        "Idempotent migration pipeline from a legacy FileMaker export through a normalised xlsx staging layer into SQL Server",
        "Audit-friendly logging on every preparation, with strict per-entity permissions",
      ],
      [
        "Repository-laag van stored procedures op SQL Server — Activate · Delete · Filter · Get · Insert · Sorteer · Update per entiteit",
        "Idempotente migratiepipeline van een oude FileMaker-export via een genormaliseerde xlsx-staginglaag naar SQL Server",
        "Controleerbare logging bij elke bereiding, met strikte rechten per entiteit",
      ],
    ),
    status: "private",
    featured: true,
    accent: "cyan",
    // Wired to the project.media slot so home / projects / about-shelf
    // cards render the real autoplay loop instead of a generic placeholder.
    media: {
      type: "video",
      src: AZ_CARD_VIDEO,
      alt: loc("AZ Turnhout internal tooling — product preview", "AZ Turnhout interne tooling — productpreview"),
    },
    caseStudy: {
      overview: loc(
        "AZ Turnhout is a regional Belgian hospital. The brief was a small set of internal applications around the pharmacy's preparation logbook — replacing a long-running FileMaker setup with a SQL Server back-end, a Next.js front-end for daily use, and the surrounding migration and operations tooling.",
        "AZ Turnhout is een regionaal Belgisch ziekenhuis. De opdracht was een kleine set interne applicaties rond het bereidingslogboek van de apotheek — een jarenlange FileMaker-opzet vervangen door een SQL Server-backend, een Next.js-frontend voor dagelijks gebruik en de bijbehorende migratie- en beheertooling.",
      ),
      problem: loc(
        "The pharmacy ran on a legacy FileMaker database with growing edge-cases, fragile reporting, and no clean way to introduce new workflows. Data integrity drifted over time and onboarding new staff to the existing system was slow.",
        "De apotheek draaide op een verouderde FileMaker-database met steeds meer randgevallen, kwetsbare rapportage en geen nette manier om nieuwe workflows toe te voegen. De data-integriteit liep na verloop van tijd weg en nieuwe medewerkers inwerken op het bestaande systeem ging traag.",
      ),
      solution: loc(
        "A new SQL Server schema with a repository layer of stored procedures, a Next.js front-end that maps cleanly onto those operations, and a Python migration pipeline that converts the FileMaker export into normalised, idempotent SQL inserts. Alongside the main app, an internal CLI handles AD-bound Microsoft 365 licence assignments for endpoints.",
        "Een nieuw SQL Server-schema met een repository-laag van stored procedures, een Next.js-frontend die netjes op die operaties aansluit, en een Python-migratiepipeline die de FileMaker-export omzet naar genormaliseerde, idempotente SQL-inserts. Naast de hoofdapplicatie regelt een interne CLI de toewijzing van Microsoft 365-licenties, gekoppeld aan Active Directory.",
      ),
      result: loc(
        "Compounding records, stamdata and inventory now live in a single auditable system. Migration runs are repeatable; legacy data was lifted across without manual reconciliation. The pharmacy team works from a UI built for their actual workflow rather than a generic admin panel.",
        "Bereidingsgegevens, stamdata en voorraad zitten nu in één controleerbaar systeem. Migraties zijn herhaalbaar; de oude data werd overgezet zonder handmatige correctie. Het apotheekteam werkt vanuit een UI die op hun echte workflow is gebouwd, niet vanuit een generiek adminpaneel.",
      ),

      /* ──────────────────────────────────────────────────────────
         Long-form editorial layout
         ────────────────────────────────────────────────────────── */
      longForm: {
        contextTags: locArr(
          ["Internal", "Healthcare", "Belgium", "Pharmacy compounding"],
          ["Intern", "Gezondheidszorg", "België", "Bereidingen apotheek"],
        ),

        heroMedia: {
          kind: "video",
          src: AZ_VIDEO_VOORRAAD,
          alt: loc("Voorraadbeheer module — inventory screen in motion", "Voorraadbeheermodule — voorraadscherm in beweging"),
          caption:
            loc(
              "Voorraadbeheer · inventory view (looped capture, identifiers redacted at source)",
              "Voorraadbeheer · voorraadweergave (opname in lus, identificatiegegevens aan de bron onleesbaar gemaakt)",
            ),
        },

        /* ── 2. Context ────────────────────────────────────────── */
        context: [
          loc(
            "AZ Turnhout is a regional hospital in the Kempen. The pharmacy department runs the compounding workflow that prepares patient-specific oncology mixtures — drugs like Fluorouracil, Paclitaxel and Oxaliplatin diluted in NaCl 0.9% or Glucose 5%, each with their own preparation method, holding time and traceability requirements.",
            "AZ Turnhout is een regionaal ziekenhuis in de Kempen. De apotheek verzorgt het bereidingsproces voor patiëntspecifieke oncologische mengsels — geneesmiddelen zoals Fluorouracil, Paclitaxel en Oxaliplatin, verdund in NaCl 0,9% of Glucose 5%, elk met een eigen bereidingswijze, bewaartijd en eisen rond traceerbaarheid.",
          ),
          loc(
            "Behind that workflow sat a long-lived FileMaker database. It worked, but every new request meant working around it. The brief was to lift the system into a modern stack without disrupting daily operations — a SQL Server back-end, a focused Next.js front-end for the people who actually use it, and a migration path that didn't require manual cleanup.",
            "Achter dat proces zat een FileMaker-database die al lang meeging. Ze werkte, maar voor elke nieuwe vraag moest er omheen gewerkt worden. De opdracht was om het systeem naar een moderne stack over te zetten zonder de dagelijkse werking te verstoren — een SQL Server-backend, een gerichte Next.js-frontend voor de mensen die het echt gebruiken, en een migratietraject zonder handmatige opschoning.",
          ),
          loc(
            "The audience is internal: pharmacy technicians (bereiders), supervising pharmacists (apothekers), and a small group of admins. Nobody on the floor has time for a clever UI. The product has to read like an instrument, not a dashboard.",
            "De gebruikers zijn intern: apotheekassistenten (bereiders), toezichthoudende apothekers en een kleine groep beheerders. Niemand op de werkvloer heeft tijd voor een vernuftige interface. Het product moet aanvoelen als een instrument, niet als een dashboard.",
          ),
        ],

        /* ── 3. Problem detail ─────────────────────────────────── */
        problemDetail: {
          paragraphs: [
            loc(
              "The legacy FileMaker export held years of preparation records: every batch with its teller, lot number, preparation date, product, method and solvent. Schema-wise it was flat and tolerant — the fields were strings, the relationships were implicit, and the validation lived in muscle memory.",
              "De oude FileMaker-export bevatte jaren aan bereidingsgegevens: elke batch met zijn teller, lotnummer, bereidingsdatum, product, methode en oplosmiddel. Het schema was vlak en verdraagzaam — de velden waren tekst, de verbanden waren impliciet en de controle zat in het spiergeheugen van de gebruikers.",
            ),
            loc(
              "Beyond the data itself, the harder problem was that the system had no clean seam to extend from. New workflows landed as patches on the existing layout. Filtering and sorting the bereidings-logboek across years, lot numbers and products was slow; reporting required exporting and post-processing in Excel.",
              "Los van de data zelf was het grotere probleem dat het systeem geen nette basis had om op verder te bouwen. Nieuwe werkwijzen kwamen erbij als lapmiddelen op de bestaande opmaak. Het bereidings-logboek filteren en sorteren op jaren, lotnummers en producten ging traag; voor rapporten moest je exporteren en in Excel nabewerken.",
            ),
            loc(
              "Three constraints shaped the rewrite: nothing could be lost in migration, the new system had to be auditable end-to-end, and the daily workflow had to feel familiar — same vocabulary, same shortcuts, same speed of entry.",
              "Drie randvoorwaarden bepaalden de nieuwe versie: er mocht niets verloren gaan bij de migratie, het nieuwe systeem moest van begin tot eind controleerbaar zijn en de dagelijkse werkwijze moest vertrouwd aanvoelen — dezelfde termen, dezelfde sneltoetsen, dezelfde invoersnelheid.",
            ),
          ],
          media: [
            {
              src: `${AZ_VOORRAAD}/1FilemakerRuweOutput.png`,
              slot: loc("Raw FileMaker export — the starting point of the migration.", "Ruwe FileMaker-export — het vertrekpunt van de migratie."),
              alt: loc("Legacy FileMaker export of preparation records", "Oude FileMaker-export van bereidingsgegevens"),
              caption: loc("Raw FileMaker export · pre-migration", "Ruwe FileMaker-export · vóór migratie"),
              aspect: "aspect-[16/9]",
              mask: "fade-bottom",
              blurZones: [
                { x: 0, y: 38, w: 100, h: 62, intensity: "soft" },
              ],
            },
            {
              src: `${AZ_VOORRAAD}/3MigratieOutput.png`,
              slot: loc(
                "Normalised xlsx after the Python staging step — the tabbed structure the SQL generator reads from.",
                "Genormaliseerde xlsx na de Python-stagingstap — de structuur met tabbladen waaruit de SQL-generator leest.",
              ),
              alt: loc("Normalised xlsx staging file with preparation rows", "Genormaliseerd xlsx-stagingbestand met bereidingsrijen"),
              caption: loc("migratie_output.xlsx · staging layer", "migratie_output.xlsx · staginglaag"),
              aspect: "aspect-[4/3]",
              mask: "fade-bottom",
              blurZones: [
                { x: 0, y: 45, w: 100, h: 55, intensity: "soft" },
              ],
            },
          ],
        },

        /* ── 4. Tooling / Systems ──────────────────────────────── */
        tooling: [
          {
            eyebrow: loc("01 · Bereidings-logboek", "01 · Bereidings-logboek"),
            title: loc("Preparation logbook", "Bereidingslogboek"),
            description:
              loc(
                "The daily-driver view: a filterable, sortable logbook over every batch. Filter on apotheker, bereider, datum, jaar, lotnummer, maand or product; the same dimensions are available as sort orders, both ascending and descending.",
                "De weergave voor dagelijks gebruik: een logboek van elke batch, dat je kunt filteren en sorteren. Filter op apotheker, bereider, datum, jaar, lotnummer, maand of product; op dezelfde kenmerken kun je ook sorteren, zowel oplopend als aflopend.",
              ),
          },
          {
            eyebrow: loc("02 · Stamdata", "02 · Stamdata"),
            title: loc("Stamdata management", "Beheer van stamdata"),
            description:
              loc(
                "CRUD on the reference tables that anchor every preparation: Producten, Preparations, Oplosmiddelen, BewaarMethodes, Toedieningsvormen, ProductLineDose. Soft deletes via Activate / Delete pairs so nothing disappears from the audit trail.",
                "CRUD op de referentietabellen waarop elke bereiding steunt: Producten, Preparations, Oplosmiddelen, BewaarMethodes, Toedieningsvormen, ProductLineDose. Zachte verwijderingen via Activate / Delete-paren, zodat niets uit het auditspoor verdwijnt.",
              ),
          },
          {
            eyebrow: loc("03 · Voorraadbeheer", "03 · Voorraadbeheer"),
            title: loc("Inventory module", "Voorraadmodule"),
            description:
              loc(
                "Stock and batch tracking layered on top of the preparation data — what was prepared, what's still good (Vervaldatum_batch), what needs to be ordered. Recorded against the same teller / lot numbers as the logbook for full traceability.",
                "Opvolging van voorraad en batches bovenop de bereidingsgegevens — wat er bereid is, wat nog goed is (Vervaldatum_batch) en wat besteld moet worden. Geregistreerd met dezelfde teller- en lotnummers als het logboek, voor volledige traceerbaarheid.",
              ),
          },
          {
            eyebrow: loc("04 · License CLI", "04 · Licentie-CLI"),
            title: loc("AZT License Management Tool", "AZT License Management Tool"),
            description:
              loc(
                "A small PowerShell tool that binds a computer's AD object to the right Microsoft 365 licence groups (AG_* / MG_*). Interactive add / remove flow with a preview step before mutations land in AD — operations are logged with timestamps.",
                "Een kleine PowerShell-tool die het AD-object van een computer koppelt aan de juiste Microsoft 365-licentiegroepen (AG_* / MG_*). Een interactieve flow om toe te voegen of te verwijderen, met een voorbeeldstap voordat wijzigingen in AD terechtkomen — bewerkingen worden gelogd met tijdstempel.",
              ),
            media: {
              src: `${AZ_LICENSE}/LicentieScript.png`,
              slot: loc("Terminal capture of the License Management Tool", "Terminalopname van de License Management Tool"),
              alt: loc("PowerShell licence management CLI", "PowerShell-CLI voor licentiebeheer"),
              aspect: "aspect-[16/9]",
            },
          },
          {
            eyebrow: loc("05 · Service Desk", "05 · Service Desk"),
            title: loc("Service Desk dashboard", "Service Desk-dashboard"),
            description:
              loc(
                "An internal dashboard for IT support — current incident queue, recent resolutions and a quick overview of system health, built on the same component vocabulary as the rest of the suite so support staff don't have to learn a new UI.",
                "Een intern dashboard voor IT-support — de huidige wachtrij met incidenten, recent opgeloste meldingen en een snel overzicht van de systeemstatus, gebouwd met dezelfde componenten als de rest van de suite, zodat supportmedewerkers geen nieuwe interface moeten leren.",
              ),
            media: {
              src: `${AZ_SERVICEDESK}/Servicedesk%20Dashboard.png`,
              slot: loc("Service Desk dashboard — current queue and recent activity", "Service Desk-dashboard — huidige wachtrij en recente activiteit"),
              alt: loc("Service Desk internal dashboard", "Intern Service Desk-dashboard"),
              aspect: "aspect-[16/9]",
              mask: "fade-bottom",
            },
          },
          {
            eyebrow: loc("06 · Installer", "06 · Installer"),
            title: loc("Endpoint installer tool", "Installatietool voor endpoints"),
            description:
              loc(
                "A guided installer for the standard AZT software baseline on new endpoints. Wraps the existing PowerShell deploy steps in a clear UI with progress feedback, so the same workflow runs the same way for every machine.",
                "Een begeleide installatie van de standaard AZT-softwarebasis op nieuwe endpoints. De bestaande PowerShell-installatiestappen zitten in een duidelijke interface met voortgangsinfo, zodat dezelfde werkwijze op elke machine op dezelfde manier verloopt.",
              ),
          },
        ],

        /* ── 5. Engineering approach ───────────────────────────── */
        engineering: [
          {
            index: "01",
            title: loc("Repository-style stored procedures", "Stored procedures als repository"),
            body: loc(
              "Every entity has the same vocabulary of operations: Activate, Delete, Filter, Get, Insert, Sorteer, Update. The front-end never writes raw SQL — it calls a named procedure with a fixed parameter shape, which keeps the data layer predictable and the audit story simple.",
              "Elke entiteit heeft dezelfde set bewerkingen: Activate, Delete, Filter, Get, Insert, Sorteer, Update. De frontend schrijft nooit zelf SQL — ze roept een procedure met een naam aan, met een vaste set parameters, wat de datalaag voorspelbaar houdt en de controle eenvoudig maakt.",
            ),
          },
          {
            index: "02",
            title: loc("Idempotent migrations", "Idempotente migraties"),
            body: loc(
              "Every generated INSERT is wrapped in IF NOT EXISTS guards against the right business key. A migration run can be repeated against the same database without producing duplicates, which made testing the import on a copy of production cheap and safe.",
              "Elke gegenereerde INSERT is afgeschermd met IF NOT EXISTS op de juiste bedrijfssleutel. Een migratie kan opnieuw op dezelfde database draaien zonder dubbele records, waardoor het goedkoop en veilig was om de import te testen op een kopie van productie.",
            ),
          },
          {
            index: "03",
            title: loc("Python staging layer", "Python-staginglaag"),
            body: loc(
              "Migration goes via a normalised xlsx staging file with one tab per logical table — Controle, Producten, Methodes, Oplosmiddelen, Preparations, DoseVolume. Pandas does the cleaning; a separate generator produces the SQL. Failures show up in staging, not in production.",
              "De migratie loopt via een genormaliseerd xlsx-stagingbestand met één tabblad per logische tabel — Controle, Producten, Methodes, Oplosmiddelen, Preparations, DoseVolume. Pandas doet het opschonen; een aparte generator maakt de SQL. Fouten komen aan het licht in staging, niet in productie.",
            ),
          },
          {
            index: "04",
            title: loc("Audit-friendly logbook", "Controleerbaar logboek"),
            body: loc(
              "Bereidings_logboek stores Dose_Id, BereiderId, ApothekerId, DatumTijd, LotNummer, Vervaldatum_batch, BereidingsNummer, Teller and Opmerkingen for every batch. Updates land as explicit UPDATE statements scoped on teller + nummer + timestamp — never blind overwrites.",
              "Bereidings_logboek bewaart voor elke batch Dose_Id, BereiderId, ApothekerId, DatumTijd, LotNummer, Vervaldatum_batch, BereidingsNummer, Teller en Opmerkingen. Wijzigingen gebeuren via expliciete UPDATE-statements, beperkt tot teller + nummer + tijdstempel — nooit door blind te overschrijven.",
            ),
          },
          {
            index: "05",
            title: loc("AD-bound permissions", "Rechten gekoppeld aan AD"),
            body: loc(
              "Privileged operations — the licence CLI, certain admin views — run against AD identity. The CLI reads the current memberships before mutating, surfaces a preview, and only applies on explicit confirmation. Nothing happens implicitly.",
              "Bewerkingen met bijzondere rechten — de licentie-CLI, bepaalde beheerschermen — werken op basis van de AD-identiteit. De CLI leest eerst de huidige groepslidmaatschappen, toont een voorbeeld en voert pas iets uit na een uitdrukkelijke bevestiging. Er gebeurt niets vanzelf.",
            ),
          },
          {
            index: "06",
            title: loc("Built for the pharmacy floor", "Gebouwd voor de werkvloer van de apotheek"),
            body: loc(
              "Form design follows the existing paper rhythm: teller → product → preparation → solvent → volume → lot → expiry. The vocabulary is Dutch where the staff already uses Dutch (apotheker, bereider, oplosmiddel) and English where the codebase is English. Familiarity beats novelty.",
              "De opbouw van de formulieren volgt de bestaande volgorde op papier: teller → product → bereiding → oplosmiddel → volume → lot → vervaldatum. De termen zijn Nederlands waar het personeel al Nederlands gebruikt (apotheker, bereider, oplosmiddel) en Engels waar de code Engels is. Vertrouwd wint van nieuw.",
            ),
          },
        ],

        /* ── 6. Visual showcase ────────────────────────────────── */
        showcase: [
          {
            variant: "video",
            eyebrow: loc("Showcase · 01", "Showcase · 01"),
            heading: loc("Inventory in motion", "Voorraadbeheer in beweging"),
            body: loc(
              "Short loop of the voorraadbeheer module. Identifiers are blurred at source; the surrounding UI and flow are unmodified.",
              "Korte lus van de voorraadbeheermodule. Identificatiegegevens zijn aan de bron vervaagd; de interface en de flow eromheen zijn ongewijzigd.",
            ),
            video: {
              src: AZ_VIDEO_VOORRAAD,
              alt: loc("Voorraadbeheer module — looped capture", "Voorraadbeheermodule — opname in lus"),
              caption: loc("voorraadbeheer · autoplay · muted · looping", "voorraadbeheer · automatisch afspelen · gedempt · in lus"),
            },
          },
          {
            variant: "single",
            eyebrow: loc("Showcase · 02", "Showcase · 02"),
            heading: loc("License management, in a terminal", "Licentiebeheer, in een terminal"),
            body: loc(
              "The AZT License Management Tool — pick a computer, see its current memberships, choose AG_/MG_ groups to add, review the preview, confirm. Sensitive identifiers (computer DN, user, group container) are blurred at source.",
              "De AZT License Management Tool — kies een computer, bekijk tot welke groepen hij nu behoort, kies welke AG_/MG_-groepen toegevoegd moeten worden, controleer het voorbeeld en bevestig. Gevoelige identificatiegegevens (computer-DN, gebruiker, groepscontainer) zijn aan de bron vervaagd.",
            ),
            media: [
              {
                src: `${AZ_LICENSE}/LicentieScript.png`,
                slot: loc("License CLI — full session", "Licentie-CLI — volledige sessie"),
                alt: loc("AZT License Management Tool session", "Sessie in de AZT License Management Tool"),
                aspect: "aspect-[4/3]",
                mask: "fade-bottom",
              },
            ],
          },
          {
            variant: "single",
            eyebrow: loc("Showcase · 03", "Showcase · 03"),
            heading: loc("The repository, in stored procedures", "De repository, in stored procedures"),
            body: loc(
              "A slice of the dbo.sp_* surface — same verb set per entity (Activate / Delete / Filter / Get / Insert / Sorteer / Update). Sixty-plus procedures in total. Predictable enough to wrap in a thin generated TypeScript client.",
              "Een deel van de dbo.sp_*-procedures — dezelfde set bewerkingen per entiteit (Activate / Delete / Filter / Get / Insert / Sorteer / Update). In totaal meer dan zestig procedures. Voorspelbaar genoeg om er een dunne, gegenereerde TypeScript-client rond te bouwen.",
            ),
            media: [
              {
                src: `${AZ_VOORRAAD}/Stored%20Procedures.png`,
                slot: loc("SQL Server stored procedures list — full repository surface", "Lijst van SQL Server stored procedures — de volledige repository"),
                alt: loc("Stored procedures list — full repository surface", "Lijst van stored procedures — de volledige repository"),
                aspect: "aspect-[4/5]",
                mask: "fade-bottom",
              },
            ],
          },
          {
            variant: "stack",
            eyebrow: loc("Showcase · 04", "Showcase · 04"),
            heading: loc("From FileMaker to SQL, in stages", "Van FileMaker naar SQL, in stappen"),
            body: loc(
              "The migration pipeline left to right: a Python normaliser produces migratie_output.xlsx; a second script reads that file and emits idempotent INSERTs targeting the new schema; a third generates scoped UPDATEs on the historical bereidings-logboek. Every script runs inside a single transaction.",
              "De migratiepipeline van links naar rechts: een Python-normalisatiescript maakt migratie_output.xlsx; een tweede script leest dat bestand en genereert idempotente INSERT-statements voor het nieuwe schema; een derde maakt gerichte UPDATE-statements op het historische bereidings-logboek. Elk script draait binnen één transactie.",
            ),
            media: [
              {
                src: `${AZ_VOORRAAD}/2migratieScript.png`,
                slot: loc("Python migration script — normalisation step", "Python-migratiescript — normalisatiestap"),
                alt: loc("Python migration script source", "Broncode van het Python-migratiescript"),
                aspect: "aspect-[16/10]",
                mask: "fade-bottom",
              },
              {
                src: `${AZ_VOORRAAD}/7InsertPreparations.png`,
                slot: loc(
                  "Auto-generated SQL — idempotent INSERTs for Preparations",
                  "Automatisch gegenereerde SQL — idempotente INSERT-statements voor Preparations",
                ),
                alt: loc("Generated SQL insert script for Preparations", "Gegenereerd SQL-insertscript voor Preparations"),
                aspect: "aspect-[4/3]",
                mask: "fade-bottom",
                blurZones: [
                  { x: 0, y: 55, w: 100, h: 45, intensity: "soft" },
                ],
              },
              {
                src: `${AZ_VOORRAAD}/13UpdateAantalBatches.png`,
                slot: loc(
                  "Auto-generated SQL — scoped UPDATEs on bereidings_logboek",
                  "Automatisch gegenereerde SQL — gerichte UPDATE-statements op bereidings_logboek",
                ),
                alt: loc("Generated SQL update script", "Gegenereerd SQL-updatescript"),
                aspect: "aspect-[4/3]",
                mask: "fade-bottom",
                blurZones: [
                  { x: 0, y: 55, w: 100, h: 45, intensity: "soft" },
                ],
              },
            ],
          },
          {
            variant: "video",
            eyebrow: loc("Showcase · 05", "Showcase · 05"),
            heading: loc("Endpoint installer, end-to-end", "Installatie van endpoints, van begin tot eind"),
            body: loc(
              "Short recording of the endpoint installer tool walking through its provisioning steps. Same baseline runs every time, with clear progress feedback so the operator can see what changed and what didn't.",
              "Korte opname van de installatietool voor endpoints die haar installatiestappen doorloopt. Elke keer draait dezelfde basis, met duidelijke voortgangsinfo zodat de gebruiker ziet wat er veranderd is en wat niet.",
            ),
            video: {
              src: AZ_VIDEO_INSTALLER,
              alt: loc("Endpoint installer tool — looped capture", "Installatietool voor endpoints — opname in lus"),
              caption: loc("installer · autoplay · muted · looping", "installer · automatisch afspelen · gedempt · in lus"),
            },
          },
        ],

        /* ── 7. Results ────────────────────────────────────────── */
        results: {
          paragraphs: [
            loc(
              "The pharmacy moved off FileMaker without losing a single historical record. Migration runs are reproducible — running the pipeline twice against the same target is a no-op, which made staging-to-production switches uneventful.",
              "De apotheek stapte over van FileMaker zonder één historisch record te verliezen. Migraties zijn reproduceerbaar — de pipeline twee keer op hetzelfde doel draaien verandert niets, waardoor de overstap van staging naar productie zonder problemen verliep.",
            ),
            loc(
              "Day-to-day, the bereidings-logboek is now the single source of truth across roles. Filters and sorts that used to require an Excel export run in the UI; preparations are recorded against the same teller / lot numbers that the audit trail uses.",
              "In het dagelijkse werk is het bereidings-logboek nu voor alle rollen de enige bron van waarheid. Filteren en sorteren, waarvoor vroeger een Excel-export nodig was, gebeurt in de interface; bereidingen worden geregistreerd met dezelfde teller- en lotnummers die het auditspoor gebruikt.",
            ),
            loc(
              "The supporting tools — licence CLI, endpoint installer, service desk dashboard — absorbed the manual work that used to live in a tribal-knowledge runbook. A new endpoint is now a typed command, not a click-path.",
              "De ondersteunende tools — licentie-CLI, installatietool voor endpoints, Service Desk-dashboard — namen het handwerk over dat vroeger in een draaiboek stond dat alleen in de hoofden van enkele mensen zat. Een nieuw endpoint is nu een getypt commando, geen reeks klikken.",
            ),
          ],
          metrics: [
            {
              label: loc("Stored procedures", "Stored procedures"),
              value: "60+",
              detail:
                loc(
                  "Activate · Delete · Filter · Get · Insert · Sorteer · Update per entity",
                  "Activate · Delete · Filter · Get · Insert · Sorteer · Update per entiteit",
                ),
            },
            {
              label: loc("Migration tabs", "Migratietabbladen"),
              value: "6",
              detail:
                loc(
                  "Controle · Producten · Methodes · Oplosmiddelen · Preparations · DoseVolume",
                  "Controle · Producten · Methodes · Oplosmiddelen · Preparations · DoseVolume",
                ),
            },
            {
              label: loc("License groups managed", "Beheerde licentiegroepen"),
              value: "16",
              detail:
                loc(
                  "AG_* and MG_* Microsoft 365 groups bound to computer objects in AD",
                  "AG_*- en MG_*-groepen in Microsoft 365, gekoppeld aan computerobjecten in AD",
                ),
            },
          ],
        },

        /* ── 8. Closing ────────────────────────────────────────── */
        closing: [
          loc(
            "This is internal software. It will never have a marketing site, a launch tweet or a public roadmap. Its measure is whether the pharmacy team notices it less over time — and that's the bar it's held to.",
            "Dit is interne software. Ze krijgt nooit een marketingsite, een lanceringstweet of een publieke roadmap. De maatstaf is of het apotheekteam ze na verloop van tijd minder opmerkt — en aan die lat wordt ze gemeten.",
          ),
          loc(
            "The patterns underneath — repository-style stored procedures, idempotent migrations, audit-first data model — are general enough that the same scaffold has carried into the surrounding tools (service desk dashboard, endpoint installer, licence CLI). The case study above documents what's visible; the rest stays internal where it belongs.",
            "De onderliggende patronen — stored procedures als repository, idempotente migraties, een datamodel waarin controleerbaarheid vooropstaat — zijn algemeen genoeg dat dezelfde basis ook gebruikt is voor de tools eromheen (Service Desk-dashboard, installatietool voor endpoints, licentie-CLI). De case hierboven beschrijft wat zichtbaar is; de rest blijft intern, waar ze thuishoort.",
          ),
        ],

        /* ── Internal projects (tab navigator) ────────────────── */
        internalProjects: [
          {
            id: "voorraadbeheer",
            index: "01",
            name: loc("Voorraadbeheer", "Voorraadbeheer"),
            tagline:
              loc(
                "Pharmacy compounding logbook — preparation records, stamdata and inventory in a single auditable system.",
                "Logboek voor bereidingen in de apotheek — bereidingsgegevens, stamdata en voorraad in één controleerbaar systeem.",
              ),
            status: loc("Live · Internal", "Online · Intern"),
            context: [
              loc(
                "The daily-driver app for the AZ Turnhout pharmacy compounding team. Every batch of patient-specific oncology mixtures is recorded here — teller, lot number, preparation date, product, method, solvent — and the same data feeds the audit trail and the inventory view.",
                "De applicatie die het bereidingsteam van de apotheek van AZ Turnhout dagelijks gebruikt. Elke batch patiëntspecifieke oncologische mengsels wordt hier geregistreerd — teller, lotnummer, bereidingsdatum, product, methode, oplosmiddel — en dezelfde gegevens voeden het auditspoor en de voorraadweergave.",
              ),
              loc(
                "Replaces a long-lived FileMaker setup that had grown to the edge of its lifespan. Same vocabulary as the paper rhythm the team already uses, so the switch felt like a tooling upgrade, not a process change.",
                "Vervangt een FileMaker-opzet die al lang meeging en intussen aan het einde van haar levensduur zat. Dezelfde termen als in de papieren werkwijze die het team al gebruikt, zodat de overstap aanvoelde als een betere tool en niet als een andere werkwijze.",
              ),
            ],
            built: [
              loc(
                "Next.js front-end on the bereidings-logboek with filter / sort across apotheker, bereider, datum, jaar, lotnummer, maand and product. SQL Server back-end exposed through a repository layer of stored procedures (Activate / Delete / Filter / Get / Insert / Sorteer / Update per entity).",
                "Next.js-frontend op het bereidings-logboek, met filteren en sorteren op apotheker, bereider, datum, jaar, lotnummer, maand en product. SQL Server-backend, ontsloten via een repository-laag van stored procedures (Activate / Delete / Filter / Get / Insert / Sorteer / Update per entiteit).",
              ),
              loc(
                "Python migration pipeline that lifted years of historical records from the FileMaker export through a normalised xlsx staging file into idempotent SQL — every INSERT guarded by IF NOT EXISTS so the pipeline can re-run against the same target without producing duplicates.",
                "Python-migratiepipeline die jaren aan historische gegevens uit de FileMaker-export via een genormaliseerd xlsx-stagingbestand omzette naar idempotente SQL — elke INSERT is beveiligd met IF NOT EXISTS, zodat de pipeline opnieuw op hetzelfde doel kan draaien zonder dubbele records.",
              ),
            ],
            stack: [
              "Next.js",
              "TypeScript",
              "SQL Server",
              loc("Stored procedures", "Stored procedures"),
              "Python",
              "pandas",
            ],
            results: [
              loc(
                "Compounding records, stamdata and inventory now live in a single auditable system. Filters and sorts that previously required an Excel export run inside the UI.",
                "Bereidingsgegevens, stamdata en voorraad zitten nu in één controleerbaar systeem. Filteren en sorteren, waarvoor vroeger een Excel-export nodig was, gebeurt nu in de interface zelf.",
              ),
              loc(
                "Migration runs are reproducible; staging-to-production switches are no-ops when nothing has changed.",
                "Migraties zijn reproduceerbaar; de overstap van staging naar productie verandert niets als er niets gewijzigd is.",
              ),
            ],
            mediaDir: AZ_PROJECT_VOORRAAD,
          },
          {
            id: "installer-tool",
            index: "02",
            name: loc("Installer tool", "Installer tool"),
            tagline:
              loc(
                "Guided endpoint installer for the standard AZT software baseline — same workflow, same result, every machine.",
                "Begeleide installatie van endpoints met de standaard AZT-softwarebasis — dezelfde werkwijze, hetzelfde resultaat, op elke machine.",
              ),
            status: loc("Live · Internal", "Online · Intern"),
            context: [
              loc(
                "New endpoints used to be provisioned through a tribal-knowledge runbook of PowerShell steps that were easy to skip or run out of order. The result varied depending on who ran them.",
                "Nieuwe endpoints werden vroeger klaargezet aan de hand van een draaiboek met PowerShell-stappen dat alleen in de hoofden van enkele mensen zat, en waarbij stappen makkelijk overgeslagen of in de verkeerde volgorde uitgevoerd werden. Het resultaat verschilde naargelang wie het uitvoerde.",
              ),
              loc(
                "The brief was to wrap the existing baseline into a guided installer with clear progress feedback, so any IT staff member could run it the same way.",
                "De opdracht was om de bestaande basis onder te brengen in een begeleide installatie met duidelijke voortgangsinfo, zodat elke IT-medewerker ze op dezelfde manier kon uitvoeren.",
              ),
            ],
            built: [
              loc(
                "Walk-through UI that wraps the existing PowerShell deployment steps. Each step shows its current state — pending, running, done, failed — and the tool refuses to advance until the previous step has completed cleanly.",
                "Een interface die je stap voor stap door de bestaande PowerShell-installatiestappen leidt. Elke stap toont zijn huidige status — in wachtrij, bezig, klaar, mislukt — en de tool gaat pas verder als de vorige stap zonder problemen is afgerond.",
              ),
              loc(
                "Operations are logged with timestamps; failed steps surface their underlying error in-line instead of forcing the operator to dig through a console.",
                "Bewerkingen worden gelogd met tijdstempel; bij mislukte stappen verschijnt de onderliggende fout meteen ter plaatse, zodat de gebruiker niet in een console moet gaan zoeken.",
              ),
            ],
            stack: ["PowerShell", "WPF / XAML", "AD"],
            results: [
              loc(
                "A new endpoint is now a guided 10-minute flow instead of a tribal-knowledge runbook.",
                "Een nieuw endpoint is nu een begeleide flow van 10 minuten, in plaats van een draaiboek dat alleen in de hoofden van enkele mensen zat.",
              ),
              loc(
                "Replaying the install on an existing machine is safe — completed steps short-circuit instead of re-running destructively.",
                "De installatie opnieuw uitvoeren op een bestaande machine is veilig — afgeronde stappen worden overgeslagen in plaats van opnieuw en destructief uitgevoerd.",
              ),
            ],
            mediaDir: AZ_PROJECT_INSTALLER,
          },
          {
            id: "licentie-tool",
            index: "03",
            name: loc("LicentieTool", "LicentieTool"),
            tagline:
              loc(
                "AD-bound Microsoft 365 licence management — pick a computer, see its current group memberships, mutate with a preview step.",
                "Microsoft 365-licentiebeheer gekoppeld aan AD — kies een computer, bekijk tot welke groepen hij nu behoort en pas aan met een voorbeeldstap.",
              ),
            status: loc("Live · Internal", "Online · Intern"),
            context: [
              loc(
                "Microsoft 365 licences at AZ Turnhout are bound to computer objects in AD via AG_* / MG_* security groups. Manual maintenance through native admin tools was slow and error-prone — easy to add the wrong group or forget to remove an old one.",
                "Microsoft 365-licenties bij AZ Turnhout zijn via AG_* / MG_*-beveiligingsgroepen gekoppeld aan computerobjecten in AD. Handmatig onderhoud via de standaard beheertools was traag en foutgevoelig — je kon makkelijk de verkeerde groep toevoegen of vergeten een oude te verwijderen.",
              ),
              loc(
                "The brief was a small interactive PowerShell tool that turned the click-path into a typed command with a preview-and-confirm safety net.",
                "De opdracht was een kleine interactieve PowerShell-tool die het kliktraject omzette in een getypt commando, met een vangnet van voorbeeld en bevestiging.",
              ),
            ],
            built: [
              loc(
                "PowerShell CLI that resolves the current computer's AD object, lists the available AG_* / MG_* groups, shows current memberships, and asks for which to add or remove. A preview step lists the pending mutations before anything lands in AD.",
                "Een PowerShell-CLI die het AD-object van de huidige computer opzoekt, de beschikbare AG_* / MG_*-groepen toont, de huidige groepslidmaatschappen laat zien en vraagt welke toegevoegd of verwijderd moeten worden. Een voorbeeldstap toont de geplande wijzigingen voordat er iets in AD terechtkomt.",
              ),
              loc(
                "All operations are logged with timestamps. Sensitive identifiers (user, computer DN, group container) are redacted at source in the recordings.",
                "Alle bewerkingen worden gelogd met tijdstempel. Gevoelige identificatiegegevens (gebruiker, computer-DN, groepscontainer) zijn in de opnames aan de bron onleesbaar gemaakt.",
              ),
            ],
            stack: ["PowerShell", "Active Directory", "Microsoft 365"],
            results: [
              loc(
                "Licence-assignment work that used to live in a runbook is now a typed command. Easy to teach, easy to audit.",
                "Het toewijzen van licenties, dat vroeger in een draaiboek stond, is nu een getypt commando. Makkelijk aan te leren, makkelijk te controleren.",
              ),
              loc(
                "The preview-and-confirm flow caught two cases of wrong-group selection during testing alone — the safety net pays for itself.",
                "De flow met voorbeeld en bevestiging onderschepte alleen al tijdens het testen twee keer een verkeerd gekozen groep — het vangnet verdient zichzelf terug.",
              ),
            ],
            mediaDir: AZ_PROJECT_LICENSE,
          },
          {
            id: "servicedesk-dashboard",
            index: "04",
            name: loc("Service Desk Dashboard", "Service Desk Dashboard"),
            tagline:
              loc(
                "Internal IT dashboard — current incident queue, recent resolutions, system health, built on the same component vocabulary as the rest of the suite.",
                "Intern IT-dashboard — huidige wachtrij met incidenten, recent opgeloste meldingen, systeemstatus, gebouwd met dezelfde componenten als de rest van de suite.",
              ),
            status: loc("Live · Internal", "Online · Intern"),
            context: [
              loc(
                "Support staff at AZ Turnhout were jumping between several admin consoles to see what was happening. None of them rolled up into a single view, so 'how busy are we right now?' was a question without a quick answer.",
                "Supportmedewerkers bij AZ Turnhout sprongen tussen verschillende beheerconsoles om te zien wat er gebeurde. Geen enkele bracht alles samen in één overzicht, dus op de vraag 'hoe druk is het nu?' was er geen snel antwoord.",
              ),
              loc(
                "The dashboard pulls the moving parts onto one screen — current queue, recent activity, the metrics that matter for daily standups.",
                "Het dashboard brengt alle bewegende delen samen op één scherm — de huidige wachtrij, recente activiteit en de cijfers die tellen voor de dagelijkse stand-ups.",
              ),
            ],
            built: [
              loc(
                "Next.js dashboard that aggregates the queue and recent activity from the underlying support system. Same typography, spacing and accent vocabulary as the pharmacy suite, so anyone who already knows the bereidings-logboek can read it at a glance.",
                "Next.js-dashboard dat de wachtrij en recente activiteit uit het onderliggende supportsysteem samenbrengt. Dezelfde typografie, witruimte en accenten als de apotheeksuite, zodat iedereen die het bereidings-logboek al kent het in één oogopslag kan lezen.",
              ),
              loc(
                "Designed for a wall-mounted display as much as a laptop — large numerals, hairline dividers, no chrome.",
                "Even goed ontworpen voor een scherm aan de muur als voor een laptop — grote cijfers, dunne scheidingslijnen, geen overbodige interface-elementen.",
              ),
            ],
            stack: ["Next.js", "TypeScript", "Tailwind", "REST APIs"],
            results: [
              loc("One pane of glass for the support team's day-to-day overview.", "Eén centraal overzicht voor het dagelijkse werk van het supportteam."),
              loc(
                "Cut context-switching between admin consoles for the most common 'what's happening right now' questions.",
                "Minder heen en weer schakelen tussen beheerconsoles voor de meest voorkomende vragen over wat er nu gebeurt.",
              ),
            ],
            mediaDir: AZ_PROJECT_SERVICEDESK,
          },
        ],
      },
    },
  },
  {
    slug: "aria",
    title: loc(
      "Aria (AI) — Adaptive Residential Intelligence Architecture",
      "Aria (AI) — Adaptive Residential Intelligence Architecture",
    ),
    tagline: loc(
      "An adaptive AI assistant architecture for voice interaction, local commands and a growing home-automation ecosystem.",
      "Een adaptieve AI-assistentarchitectuur voor spraakinteractie, lokale commando's en een groeiend domotica-ecosysteem.",
    ),
    description: loc(
      "Aria — short for Adaptive Residential Intelligence Architecture — is a personal AI runtime built around voice-first interaction, modular skills and structured tool use. Not a chatbot, but a small ecosystem designed to grow into a residential intelligence layer over time.",
      "Aria — kort voor Adaptive Residential Intelligence Architecture — is een persoonlijke AI-runtime gebouwd rond voice-first interactie, modulaire skills en gestructureerde tool use. Geen chatbot, maar een klein ecosysteem dat na verloop van tijd moet uitgroeien tot een intelligentielaag voor in huis.",
    ),
    role: loc("Creator", "Maker"),
    year: 2025,
    stack: [
      "TypeScript",
      "Python",
      "OpenAI API",
      "Speech-to-text",
      "Text-to-speech",
      "Tool use",
    ],
    highlights: locArr(
      [
        "Voice-first interaction with structured tool use for real local commands",
        "Modular skill architecture — capabilities plug in without touching the runtime",
        "Designed to grow into a residential / home-automation intelligence layer",
      ],
      [
        "Voice-first interactie met gestructureerde tool use voor echte lokale commando's",
        "Modulaire skill-architectuur — mogelijkheden klikken erin zonder de runtime aan te raken",
        "Ontworpen om uit te groeien tot een intelligentielaag voor domotica in huis",
      ],
    ),
    status: "in-progress",
    featured: true,
    accent: "blue",
    links: {},
    // Aria video lives under /project_afbeeldingen/Aria/. Filename keeps
    // its on-disk name (still contains "Jarvis" — pre-rename); the
    // mediaOverrides caption below scrubs it for any visible label.
    media: {
      type: "video",
      src: "/project_afbeeldingen/Aria/Demo%20Jarvis%20Nederlands.mp4",
      alt: loc("Aria — voice interaction demo", "Aria — demo van spraakinteractie"),
    },
    caseStudy: {
      overview: loc(
        "Aria — Adaptive Residential Intelligence Architecture — is a personal AI assistant project being built into a residential intelligence layer. The focus is not a chat window, but a runtime that handles voice, tool execution and a growing set of skill modules.",
        "Aria — Adaptive Residential Intelligence Architecture — is een persoonlijk AI-assistentproject dat uitgroeit tot een intelligentielaag voor in huis. De focus ligt niet op een chatvenster, maar op een runtime die spraak, tooluitvoering en een groeiende set skill-modules afhandelt.",
      ),
      problem: loc(
        "Mainstream assistants stop at conversation. Home-automation lives behind a dozen vendor apps. Voice interfaces are only useful when they actually do something — execute a local command, open an app, trigger a workflow.",
        "Gangbare assistenten blijven steken bij een gesprek. Domotica zit achter een tiental aparte apps. Voice-interfaces zijn pas nuttig als ze echt iets dóén — een lokaal commando uitvoeren, een app openen, een workflow starten.",
      ),
      solution: loc(
        "A modular runtime with three clean seams: voice I/O (speech-to-text → intent, then text-to-speech back), a tool/router layer that maps intents to real actions, and skill modules that own their own domain. Each layer can evolve independently without breaking the others.",
        "Een modulaire runtime met drie heldere naden: voice-I/O (speech-to-text → intentie, daarna text-to-speech terug), een tool-/routerlaag die intenties aan echte acties koppelt, en skill-modules die hun eigen domein beheren. Elke laag kan apart evolueren zonder de andere te breken.",
      ),
      result: loc(
        "An evolving personal AI ecosystem. The current build handles voice interaction, structured tool use, and a starter set of local commands. Direction matters more than feature count — this is an architecture to grow into, not a launched product.",
        "Een groeiend persoonlijk AI-ecosysteem. De huidige build verzorgt spraakinteractie, gestructureerde tool use en een eerste set lokale commando's. Richting telt meer dan het aantal features — dit is een architectuur om in te groeien, geen gelanceerd product.",
      ),

      /* ──────────────────────────────────────────────────────────
         Long-form editorial layout — split hero with the demo video
         ────────────────────────────────────────────────────────── */
      longForm: {
        contextTags: [
          loc("Adaptive Residential Intelligence Architecture", "Adaptive Residential Intelligence Architecture"),
          loc("Voice-first", "Voice-first"),
          loc("Personal AI", "Persoonlijke AI"),
          loc("In progress", "In ontwikkeling"),
        ],

        /* Split hero — title text left, demo video right (Linear/Vercel
           style). The same video re-appears as the showcase primary —
           hero-filter is skipped under heroLayout: "split". */
        heroLayout: "split",

        heroMedia: {
          kind: "video",
          src: "/project_afbeeldingen/Aria/Demo%20Jarvis%20Nederlands.mp4",
          alt: loc("Aria — voice interaction demo", "Aria — demo van spraakinteractie"),
          caption: loc("Aria · voice interaction demo (Dutch capture)", "Aria · demo van spraakinteractie (Nederlandse opname)"),
        },

        /* Auto-discovery from the Aria folder. Currently just one video;
           drop more captures here to expand the showcase. */
        mediaDir: "/project_afbeeldingen/Aria",

        /* The on-disk filename still has "Jarvis" in it (pre-rename).
           This override scrubs the visible caption to Aria copy without
           needing to rename the file on disk. */
        mediaOverrides: {
          "Demo Jarvis Nederlands.mp4": {
            caption: loc("Aria · voice interaction demo (Dutch capture)", "Aria · demo van spraakinteractie (Nederlandse opname)"),
            alt: loc("Aria — voice interaction demo", "Aria — demo van spraakinteractie"),
            // Aria-only: render a small overlay sound toggle on the
            // showcase VideoTile so visitors can flip the demo audio on.
            // Autoplay stays muted by browser policy; the toggle is opt-in.
            soundToggle: true,
          },
        },

        sectionLabels: {
          problem: { eyebrow: loc("Problem", "Probleem") },
          tooling: {
            eyebrow: loc("Architecture", "Architectuur"),
            heading: loc("Three clean seams", "Drie nette scheidingslijnen"),
            description:
              loc(
                "Aria is small on purpose. The architecture is a runtime, a tool/router layer and a skill plug-in surface — each owning one concern, each replaceable without breaking the others.",
                "Aria is bewust klein gehouden. De architectuur bestaat uit een runtime, een tool-/routerlaag en een plek om skills in te pluggen — elk met één eigen taak, elk vervangbaar zonder de andere te breken.",
              ),
          },
          showcase: {
            eyebrow: loc("Demo", "Demo"),
            heading: loc("What it looks like in use", "Hoe het eruitziet in gebruik"),
            description:
              loc(
                "A Dutch voice capture from a current build. Wake word → speech-to-text → intent → tool execution → spoken response, end-to-end.",
                "Een Nederlandse spraakopname van een huidige versie. Activatiewoord → speech-to-text → bedoeling → tool uitvoeren → gesproken antwoord, van begin tot eind.",
              ),
          },
          engineering: {
            eyebrow: loc("What it can do", "Wat hij kan"),
            heading: loc("Capabilities, today", "Mogelijkheden, vandaag"),
            description:
              loc(
                "The current shape — not a feature list, a snapshot of what already works in the live runtime. Everything else is in progress.",
                "De huidige stand — geen lijst van functies, maar een momentopname van wat al werkt in de runtime. Al de rest is in ontwikkeling.",
              ),
          },
          results: {
            eyebrow: loc("Learnings", "Lessen"),
            heading: loc("What this is teaching me", "Wat ik hiervan leer"),
          },
          closing: { eyebrow: loc("Note", "Noot") },
        },

        /* ── 2. Context ────────────────────────────────────────── */
        context: [
          loc(
            "Aria is a personal AI assistant project I started because the off-the-shelf ones stop being interesting the moment you want them to actually do something. A chat window is fine for ideation; a residential intelligence layer that can open apps, trigger automations and respond by voice is a different category of product.",
            "Aria is een persoonlijk project rond een AI-assistent, dat ik startte omdat de bestaande assistenten niet meer interessant zijn zodra je wilt dat ze echt iets doen. Een chatvenster is prima om ideeën uit te werken; een intelligentielaag voor in huis die apps kan openen, automatisaties kan starten en met spraak antwoordt, is een ander soort product.",
          ),
          loc(
            "The name is also the brief: Adaptive Residential Intelligence Architecture. Adaptive — it grows with the skills I plug in. Residential — the long arc is home automation, not enterprise productivity. Intelligence Architecture — a runtime, not a single app, with room for new capabilities without rewriting the core.",
            "De naam is ook de opdracht: Adaptive Residential Intelligence Architecture. Adaptive — hij groeit mee met de skills die ik erin plug. Residential — op lange termijn gaat het om domotica, niet om productiviteit in bedrijven. Intelligence Architecture — een runtime, geen losse app, met ruimte voor nieuwe mogelijkheden zonder de kern te herschrijven.",
          ),
          loc(
            "This is an in-progress project. There's no launch date, no product page, no marketing. I'm building it because the architecture itself is the interesting bit — and because I want a real personal assistant, not another chat tab.",
            "Dit project is nog in ontwikkeling. Er is geen releasedatum, geen productpagina, geen marketing. Ik bouw het omdat de architectuur zelf het interessante deel is — en omdat ik een echte persoonlijke assistent wil, geen extra chattabblad.",
          ),
        ],

        /* ── 3. Problem detail ─────────────────────────────────── */
        problemDetail: {
          paragraphs: [
            loc(
              "Mainstream AI assistants are conversation-shaped. They can describe what to do; they can't do it. For most queries that's enough. For the ones where you want a window opened, an automation triggered, a service called — they hit a wall.",
              "De bekende AI-assistenten zijn gebouwd rond gesprekken. Ze kunnen beschrijven wat je moet doen; ze kunnen het niet zelf doen. Voor de meeste vragen is dat genoeg. Bij vragen waarbij je een venster geopend, een automatisatie gestart of een dienst aangeroepen wilt hebben, lopen ze vast.",
            ),
            loc(
              "Home automation is the inverse problem. Each device or platform comes with its own app, its own remote, its own routine syntax. Lights here, climate there, media in a third place. A unified voice layer over the top is the obvious idea — every assistant project from the past decade has tried it, and most have either gotten too generic to be useful or too narrow to be worth the install.",
              "Domotica is het omgekeerde probleem. Elk toestel of platform heeft zijn eigen app, zijn eigen afstandsbediening, zijn eigen manier om routines in te stellen. De verlichting hier, de verwarming daar, media op nog een andere plek. Een gezamenlijke spraaklaag daarbovenop is het voor de hand liggende idee — elk assistentproject van het voorbije decennium heeft het geprobeerd, en de meeste zijn ofwel te algemeen geworden om nuttig te zijn, ofwel te beperkt om de installatie te verantwoorden.",
            ),
            loc(
              "Aria's bet is that a small, opinionated architecture beats a sprawling feature surface. A few clean seams (voice in, tool out, skills plugged in), each replaceable, each safe to extend. Less product, more runtime.",
              "Aria gaat ervan uit dat een kleine architectuur met duidelijke keuzes beter werkt dan een uitdijend geheel van functies. Een paar nette scheidingslijnen (spraak in, tool uit, skills ingeplugd), elk vervangbaar en elk veilig uit te breiden. Minder product, meer runtime.",
            ),
          ],
          media: [],
        },

        /* ── 4. Architecture (Tooling cards) ───────────────────── */
        tooling: [
          {
            eyebrow: loc("01 · Central runtime", "01 · Centrale runtime"),
            title: loc("The orchestration layer", "De orkestratielaag"),
            description:
              loc(
                "A thin runtime that coordinates voice input, intent resolution, tool calls and spoken response. No domain logic lives here — only the choreography between layers. The whole point is that the runtime stays boring while the skills get interesting.",
                "Een dunne runtime die de spraakinvoer, het bepalen van de bedoeling, de tool-aanroepen en het gesproken antwoord coördineert. Hier zit geen domeinlogica — alleen de afstemming tussen de lagen. Het is net de bedoeling dat de runtime saai blijft terwijl de skills interessant worden.",
              ),
          },
          {
            eyebrow: loc("02 · Skill modules", "02 · Skill-modules"),
            title: loc("Capabilities as plug-ins", "Mogelijkheden als plug-ins"),
            description:
              loc(
                "Each capability is a self-contained skill module: a small contract for what intents it claims, what tools it exposes, and how it responds. New skills land as new modules — the runtime doesn't change. Bad skills can be unplugged without consequence.",
                "Elke mogelijkheid is een op zichzelf staande skill-module: een klein contract over welke bedoelingen ze opneemt, welke tools ze aanbiedt en hoe ze antwoordt. Nieuwe skills komen erbij als nieuwe modules — de runtime verandert niet. Slechte skills kun je zonder gevolgen uitpluggen.",
              ),
          },
          {
            eyebrow: loc("03 · Tool / router layer", "03 · Tool-/routerlaag"),
            title: loc("From intent to real action", "Van bedoeling naar echte actie"),
            description:
              loc(
                "The mediator between language and machines. Voice intents resolve to structured tool calls — open an app, query a service, trigger an automation — with strict argument shapes and explicit allow-lists. Tool execution is where assistants stop being toys.",
                "De schakel tussen taal en machines. Gesproken bedoelingen worden omgezet in gestructureerde tool-aanroepen — een app openen, een dienst bevragen, een automatisatie starten — met strikte vormen voor de argumenten en expliciete lijsten van wat toegelaten is. Bij het uitvoeren van tools houden assistenten op speelgoed te zijn.",
              ),
          },
          {
            eyebrow: loc("04 · Voice I/O", "04 · Spraak in en uit"),
            title: loc("Speech in, speech out", "Spraak erin, spraak eruit"),
            description:
              loc(
                "Speech-to-text on the way in, text-to-speech on the way out, with intent extraction wedged between. The voice loop is the thing that turns a chat assistant into a residential one — the moment a phone or laptop becomes a microphone, the product changes.",
                "Speech-to-text bij het binnenkomen, text-to-speech bij het uitgaan, met daartussen het afleiden van de bedoeling. De spraaklus is wat een chatassistent verandert in een assistent voor in huis — zodra een gsm of laptop een microfoon wordt, verandert het product.",
              ),
          },
        ],

        /* ── 5. What it can do (Engineering cards, relabelled) ── */
        engineering: [
          {
            index: "01",
            title: loc("Voice-driven interaction", "Interactie via spraak"),
            body: loc(
              "Full voice loop end-to-end: wake → capture → transcribe → understand → respond. The latency is good enough to feel like a conversation rather than a request-response cycle.",
              "Volledige spraaklus van begin tot eind: activeren → opnemen → transcriberen → begrijpen → antwoorden. De vertraging is klein genoeg om aan te voelen als een gesprek en niet als een vraag-antwoordcyclus.",
            ),
          },
          {
            index: "02",
            title: loc("Structured tool calls", "Gestructureerde tool-aanroepen"),
            body: loc(
              "Intents resolve to typed tool calls with explicit argument shapes. Tools are registered with allow-lists so the runtime can't be cajoled into running anything that isn't pre-declared.",
              "Bedoelingen worden omgezet in getypeerde tool-aanroepen met expliciete vormen voor de argumenten. Tools worden geregistreerd met lijsten van wat toegelaten is, zodat de runtime niet overgehaald kan worden om iets uit te voeren dat niet vooraf vastgelegd is.",
            ),
          },
          {
            index: "03",
            title: loc("Local command execution", "Lokale commando's uitvoeren"),
            body: loc(
              "Open apps, trigger scripts, run small workflows on the host machine. The starter set is pragmatic — the kind of things a power-user keyboard shortcut already does, but exposed through voice.",
              "Apps openen, scripts starten, kleine workflows uitvoeren op de computer zelf. De startset is pragmatisch — het soort dingen dat een sneltoets voor gevorderde gebruikers al doet, maar dan via spraak.",
            ),
          },
          {
            index: "04",
            title: loc("Skill plug-in surface", "Plek om skills in te pluggen"),
            body: loc(
              "Adding a new capability is a single module with a small contract. No runtime changes, no rebuild. Removing a skill is just as cheap — modular boundaries pay off most when you change your mind.",
              "Een nieuwe mogelijkheid toevoegen is één module met een klein contract. Geen wijzigingen aan de runtime, geen nieuwe build. Een skill verwijderen is even eenvoudig — modulaire grenzen lonen vooral wanneer je van gedachten verandert.",
            ),
          },
          {
            index: "05",
            title: loc("Future: residential integrations", "Toekomst: integraties voor in huis"),
            body: loc(
              "Home-automation hooks are the direction of travel — lights, climate, media, presence. Not yet shipped; the architecture is shaped so they slot in as additional skill modules without touching anything that already works.",
              "Koppelingen met domotica zijn de richting — verlichting, verwarming, media, aanwezigheid. Nog niet opgeleverd; de architectuur is zo opgebouwd dat ze als extra skill-modules passen, zonder iets aan te raken dat al werkt.",
            ),
          },
        ],

        /* ── 6. Visual showcase via mediaDir ────────────────────── */
        showcase: [],

        /* ── 7. Learnings (Results) ─────────────────────────────── */
        results: {
          paragraphs: [
            loc(
              "Architecture over features. Every time I prototyped a single feature first, I ended up redesigning the runtime around it later. Starting from a runtime — even a small one — saved that loop.",
              "Architectuur boven functies. Telkens als ik eerst één functie als prototype bouwde, moest ik later de runtime eromheen hertekenen. Vertrekken van een runtime — ook een kleine — bespaarde me die omweg.",
            ),
            loc(
              "Modularity is mostly about taste. Choosing where the seams go is more design work than implementation work. The skill / tool / runtime split feels right today; ask me in six months whether it still does.",
              "Modulariteit is vooral een kwestie van smaak. Kiezen waar de scheidingslijnen komen, is meer ontwerpwerk dan programmeerwerk. De opsplitsing in skill / tool / runtime voelt vandaag goed; vraag me over zes maanden of dat nog zo is.",
            ),
            loc(
              "Voice UX is its own discipline. Latency, error recovery, the way a slightly wrong intent still gets a useful response — none of these are LLM problems. They're product problems that only show up the moment a microphone is in the loop.",
              "Spraakinteractie is een discipline op zich. Vertraging, herstel na fouten, de manier waarop een lichtjes verkeerd begrepen bedoeling toch een nuttig antwoord krijgt — niets daarvan zijn LLM-problemen. Het zijn productproblemen die pas opduiken zodra er een microfoon in het spel is.",
            ),
            loc(
              "Safe boundaries beat raw capability. The interesting question on a runtime that can execute local commands isn't 'what else can it do', it's 'what is it not allowed to do, and how do I know'.",
              "Veilige grenzen zijn belangrijker dan ruwe mogelijkheden. Bij een runtime die lokale commando's kan uitvoeren, is de interessante vraag niet 'wat kan hij nog meer', maar 'wat mag hij niet doen, en hoe weet ik dat'.",
            ),
          ],
        },

        /* ── 8. Closing ────────────────────────────────────────── */
        closing: [
          loc(
            "Aria is in progress and probably always will be in some form. It's a personal AI ecosystem, not a launched product — the direction is what matters more than the version number.",
            "Aria is in ontwikkeling en zal dat in zekere zin waarschijnlijk altijd blijven. Het is een persoonlijk AI-ecosysteem, geen gelanceerd product — de richting telt meer dan het versienummer.",
          ),
          loc(
            "The premise is that residential intelligence is a runtime problem more than a model problem. The model is the easy part now. Voice loops, tool safety, skill boundaries and the way a home actually wants to be talked to — that's the part worth building.",
            "Het uitgangspunt is dat intelligentie voor in huis eerder een runtimeprobleem is dan een modelprobleem. Het model is intussen het makkelijke deel. Spraaklussen, veilige tools, grenzen tussen skills en de manier waarop een huis echt aangesproken wil worden — dat is het deel dat de moeite waard is om te bouwen.",
          ),
        ],
      },
    },
  },
  {
    slug: "jansen-car-detailing",
    title: loc("Jansen Car Detailing", "Jansen Car Detailing"),
    heading: loc("Jansen Car Detailing", "Website voor Jansen Car Detailing"),
    seoTitle: loc(
      "Jansen Car Detailing",
      "Website Jansen Car Detailing: case | AZEC Digital",
    ),
    seoDescription: loc(
      "A premium marketing site for a local detailing studio.",
      "Hoe ik voor Jansen Car Detailing een mobiele website bouwde die de behandelingen toont en bezoekers vlot naar een offerteaanvraag leidt. Bekijk de case.",
    ),
    tagline: loc(
      "A premium marketing site for a local detailing studio.",
      "Een premium marketingsite voor een lokale detailingstudio.",
    ),
    description: loc(
      "A modern, conversion-focused website for Jansen Car Detailing — clear service presentation, polished mobile experience, and content that's easy for the owner to maintain. Built to feel as premium as the work.",
      "Een moderne, conversiegerichte website voor Jansen Car Detailing — heldere dienstpresentatie, een verzorgde mobiele ervaring en content die de eigenaar makkelijk zelf bijhoudt. Gebouwd om net zo premium aan te voelen als het werk zelf.",
    ),
    role: loc("Developer & Designer", "Ontwikkelaar en designer"),
    year: 2025,
    stack: ["Next.js", "TypeScript", "Tailwind"],
    highlights: locArr(
      [
        "Premium dark editorial design tuned to the automotive detailing audience",
        "Mobile-first — bookings and quote requests fit a single thumb path",
        "Structured service catalogue the owner can extend without developer help",
      ],
      [
        "Premium donker, editoriaal ontwerp afgestemd op het detailingpubliek",
        "Mobile-first — boekingen en offerteaanvragen passen binnen één duimbeweging",
        "Gestructureerde dienstencatalogus die de eigenaar zelf kan uitbreiden, zonder developer",
      ],
    ),
    status: "live",
    featured: true,
    accent: "cyan",
    links: {
      // NOTE: confirm the real production URL with the client; this is the
      // current best guess — easy to swap when you have the canonical domain.
      live: "https://www.jansencardetailing.com",
    },
    caseStudy: {
      overview: loc(
        "Jansen Car Detailing is a Belgian detailing studio. The brief was a marketing site that feels as premium as the work — clear service presentation, fast mobile experience, and content the owner can maintain.",
        "Jansen Car Detailing is een Belgische detailingstudio. De opdracht was een marketingsite die net zo premium aanvoelt als het werk — heldere dienstpresentatie, een snelle mobiele ervaring en content die de eigenaar zelf kan beheren.",
      ),
      problem: loc(
        "An ageing site that didn't reflect the quality of the actual detailing work. Conversion was low; the owner couldn't update copy without developer help.",
        "Een verouderde site die de kwaliteit van het echte detailingwerk niet weerspiegelde. De conversie was laag en de eigenaar kon teksten niet aanpassen zonder hulp van een developer.",
      ),
      solution: loc(
        "A fresh marketing site with a structured service catalogue, polished mobile experience, and a content layer the owner controls directly. Built with Next.js and Tailwind for fast loads on mobile networks.",
        "Een frisse marketingsite met een gestructureerde dienstencatalogus, een verzorgde mobiele ervaring en een contentlaag die de eigenaar zelf beheert. Gebouwd met Next.js en Tailwind voor snelle laadtijden op mobiele netwerken.",
      ),
      result: loc(
        "Visibly more bookings, more direct contact through the site, and a maintenance workflow that no longer requires developer involvement for ordinary content updates.",
        "Zichtbaar meer boekingen, meer direct contact via de site en een onderhoudsproces waarbij een developer niet langer nodig is voor gewone contentupdates.",
      ),

      /* ──────────────────────────────────────────────────────────
         Long-form editorial layout — premium frontend / client showcase
         ────────────────────────────────────────────────────────── */
      longForm: {
        contextTags: locArr(
          ["Client work", "Marketing site", "Automotive", "Belgium"],
          ["Klantwerk", "Marketingsite", "Automotive", "België"],
        ),

        heroMedia: {
          kind: "video",
          src: "/project_afbeeldingen/jansencardetailing/video%20website%20jansencardetailing.mp4",
          alt: loc("Jansen Car Detailing — homepage loop", "Jansen Car Detailing — loop van de homepage"),
          caption: loc("jansencardetailing · homepage · live site", "jansencardetailing · homepage · live website"),
        },

        /* Auto-discovery folder for the visual showcase. Drop captures into
           public/project_afbeeldingen/jansencardetailing/ and they appear curated. */
        mediaDir: "/project_afbeeldingen/jansencardetailing",

        sectionLabels: {
          problem: { eyebrow: loc("Context", "De opdracht") },
          tooling: {
            eyebrow: loc("Design direction", "Designrichting"),
            heading: loc("An automotive luxury feel, kept editorial", "Een luxueuze autouitstraling, editoriaal gehouden"),
            description:
              loc(
                "The pillars that shaped every decision — from typography down to how a single chrome trim photo crops on mobile.",
                "De pijlers die elke beslissing bepaalden — van de typografie tot hoe één foto van een chromen sierlijst op mobiel wordt uitgesneden.",
              ),
          },
          engineering: {
            eyebrow: loc("Performance", "Prestaties"),
            heading: loc("Fast, restrained, mobile-first", "Snel, ingetogen, mobile-first"),
            description:
              loc(
                "Marketing sites live or die on the first three seconds. The technical decisions all point the same direction: load fast, render right, never get in the way of the work.",
                "Marketingsites staan of vallen met de eerste drie seconden. De technische keuzes wijzen allemaal dezelfde richting uit: snel laden, correct weergeven en het werk nooit in de weg zitten.",
              ),
          },
          showcase: {
            eyebrow: loc("Visual showcase", "Beelden"),
            heading: loc("The site, on real screens", "De site, op echte schermen"),
            description:
              loc(
                "Captures from the live build across desktop and mobile. Click any image to open it fullscreen.",
                "Schermafbeeldingen van de live versie op desktop en mobiel. Klik op een afbeelding om ze schermvullend te openen.",
              ),
          },
          results: {
            eyebrow: loc("Outcome", "Resultaat"),
            heading: loc("What changed after launch", "Wat er na de lancering veranderde"),
          },
          closing: { eyebrow: loc("Note", "Noot") },
        },

        /* ── 2. Context ────────────────────────────────────────── */
        context: [
          loc(
            "Jansen Car Detailing is a small, owner-led detailing studio in Belgium. The work itself is meticulous — multi-stage paint corrections, ceramic coatings, full interior reconditioning — but the previous web presence didn't reflect any of that. Prospective clients arrived from search or word-of-mouth and bounced off a site that looked thrown together.",
            "Jansen Car Detailing is een kleine detailingstudio in België die door de eigenaar zelf wordt geleid. Het werk zelf is minutieus — lakcorrecties in meerdere stappen, keramische coatings, een volledige opknapbeurt van het interieur — maar de vorige website weerspiegelde daar niets van. Mogelijke klanten kwamen binnen via zoekmachines of mond-tot-mondreclame en haakten af bij een site die eruitzag alsof ze in elkaar geflanst was.",
          ),
          loc(
            "The brief from the owner was straightforward: a site that looks as expensive as the work, that he can update himself, and that converts curious visitors into booked appointments. No fluff. No agency vibes.",
            "De opdracht van de eigenaar was duidelijk: een site die er even duur uitziet als het werk, die hij zelf kan bijwerken en die nieuwsgierige bezoekers omzet in geboekte afspraken. Geen overbodige poespas. Geen bureausfeer.",
          ),
        ],

        /* ── 3. Challenge ──────────────────────────────────────── */
        problemDetail: {
          paragraphs: [
            loc(
              "Three constraints framed the build. First, the site had to feel premium — the kind of dark editorial palette that automotive enthusiasts already associate with quality, without tipping into nightclub territory. Second, mobile had to come first: more than seven in ten visitors land on a phone, and the booking path has to fit a single thumb. Third, the owner needed to be able to add new services, update prices, swap hero photography — without ever opening a code editor.",
              "Drie randvoorwaarden bepaalden de bouw. Ten eerste moest de site premium aanvoelen — het soort donker, editoriaal kleurenpalet dat autoliefhebbers al met kwaliteit associëren, zonder in de richting van een nachtclub te gaan. Ten tweede moest mobiel eerst komen: meer dan zeven op de tien bezoekers komen binnen via een gsm, en de weg naar een boeking moet met één duim te doen zijn. Ten derde moest de eigenaar nieuwe diensten kunnen toevoegen, prijzen aanpassen en de hero-foto's vervangen — zonder ooit een code-editor te openen.",
            ),
            loc(
              "Beyond that: every screen had to load fast on a 4G connection, every service had to be discoverable in two taps, and the visual language had to feel like the same hand designed the whole thing — typography, spacing, photography crop, button radius — even on the long detail pages.",
              "Daarnaast moest elk scherm snel laden op een 4G-verbinding, moest elke dienst in twee tikken te vinden zijn en moest de visuele stijl aanvoelen alsof dezelfde hand het geheel ontworpen had — typografie, witruimte, uitsnede van de foto's, afronding van de knoppen — ook op de lange detailpagina's.",
            ),
          ],
          media: [],
        },

        /* ── 4. Design direction — re-purposed Tooling cards ───── */
        tooling: [
          {
            eyebrow: loc("01 · Palette", "01 · Kleurenpalet"),
            title: loc("Deep dark editorial", "Diep donker en editoriaal"),
            description:
              loc(
                "Near-black backgrounds let the actual detailing photography do the heavy lifting. A single accent — chrome blue — used surgically for hover states and call-to-action moments, never as decoration.",
                "Bijna zwarte achtergronden laten de echte detailingfoto's het zware werk doen. Eén accent — chroomblauw — wordt heel gericht gebruikt voor hover-effecten en oproepen tot actie, nooit als decoratie.",
              ),
          },
          {
            eyebrow: loc("02 · Typography", "02 · Typografie"),
            title: loc("Serif headlines, mono labels", "Titels in schreefletter, labels in monospace"),
            description:
              loc(
                "Display serif for the editorial headings, paired with mono caps for the small structural labels (service tags, price tiers, time estimates). The result reads more like a print magazine than a generic service site.",
                "Een schreefletter voor de editoriale titels, gecombineerd met hoofdletters in monospace voor de kleine structuurlabels (dienstlabels, prijsklassen, geschatte duurtijd). Het resultaat leest meer als een gedrukt magazine dan als een doorsnee dienstverlenerssite.",
              ),
          },
          {
            eyebrow: loc("03 · Photography", "03 · Fotografie"),
            title: loc("Single hero, generous crops", "Eén hero, ruime uitsneden"),
            description:
              loc(
                "One full-bleed hero photo per landing area. Tight crops on the detail pages — a single chrome reflection, a clay-bar pass, a polishing pad mid-rotation — instead of an everything-shot. The work shows up bigger that way.",
                "Eén paginabrede hero-foto per landingsgedeelte. Strakke uitsneden op de detailpagina's — één reflectie in chroom, een beurt met de kleistaaf, een polijstschijf midden in de rotatie — in plaats van een foto waarop alles staat. Zo komt het werk groter in beeld.",
              ),
          },
          {
            eyebrow: loc("04 · Motion", "04 · Beweging"),
            title: loc("Restrained, never decorative", "Ingetogen, nooit decoratief"),
            description:
              loc(
                "Fade and rise on scroll for cards, gentle parallax on the hero image, hover states that lift cards a couple of pixels. No bouncy springs, no flashy reveals — motion as a focus tool, not a personality.",
                "Kaarten vervagen in en schuiven omhoog bij het scrollen, een zachte parallax op de hero-foto, hover-effecten die kaarten een paar pixels optillen. Geen verende effecten, geen opvallende onthullingen — beweging als middel om de aandacht te sturen, niet als karaktertrek.",
              ),
          },
        ],

        /* ── 5. Performance & engineering cards ───────────────── */
        engineering: [
          {
            index: "01",
            title: loc("Mobile-first layout", "Mobile-first opbouw"),
            body: loc(
              "Every section was designed at 375 px first and scaled up. Booking CTAs sit inside the thumb-reach zone on phones; the desktop layout is the responsive expansion, not the starting point.",
              "Elke sectie is eerst ontworpen op 375 px en daarna opgeschaald. De boekingsknoppen zitten op een gsm binnen het bereik van de duim; de desktopopmaak is de responsieve uitbreiding, niet het vertrekpunt.",
            ),
          },
          {
            index: "02",
            title: loc("Next.js Image everywhere", "Overal Next.js Image"),
            body: loc(
              "Hero, gallery and service detail photos all route through next/image with explicit `sizes` hints. Format negotiation (AVIF / WebP) and responsive srcsets keep the heaviest pages comfortably under 1 MB on first paint.",
              "De foto's in de hero, de galerij en de dienstdetails lopen allemaal via next/image met expliciete `sizes`-aanwijzingen. De formaatkeuze (AVIF / WebP) en responsieve srcsets houden de zwaarste pagina's bij de eerste weergave ruim onder 1 MB.",
            ),
          },
          {
            index: "03",
            title: loc("Static where it can be", "Statisch waar het kan"),
            body: loc(
              "Service pages render statically at build time. The site has no database in the request path — the only runtime calls are the contact form submit and a small analytics ping. First contentful paint stays sub-second on 4G.",
              "Dienstpagina's worden bij het bouwen statisch gegenereerd. De site heeft geen database in het pad van een aanvraag — de enige oproepen tijdens het gebruik zijn het verzenden van het contactformulier en een kleine analytics-ping. De first contentful paint blijft op 4G onder een seconde.",
            ),
          },
          {
            index: "04",
            title: loc("Structured service catalogue", "Gestructureerde dienstencatalogus"),
            body: loc(
              "Every service (washes, paint correction, ceramic coatings, interior detail) lives as a TypeScript record with name, description, price tier, duration and gallery. Adding a service is one entry; the listing pages, detail pages and homepage cards all derive from the same source.",
              "Elke dienst (wassen, lakcorrectie, keramische coatings, interieurdetailing) staat als TypeScript-record met naam, beschrijving, prijsklasse, duurtijd en galerij. Een dienst toevoegen is één vermelding; de overzichtspagina's, detailpagina's en kaarten op de homepage worden allemaal uit dezelfde bron opgebouwd.",
            ),
          },
          {
            index: "05",
            title: loc("Owner-editable content", "Content die de eigenaar zelf aanpast"),
            body: loc(
              "Long-form copy and pricing live in a small content layer the owner edits directly through a guided UI. No deploy step, no developer handover for an evening edit before a phone call with a client.",
              "Langere teksten en prijzen zitten in een kleine contentlaag die de eigenaar zelf aanpast via een begeleide interface. Geen deploystap, geen overdracht aan een developer voor een aanpassing op een avond vóór een telefoongesprek met een klant.",
            ),
          },
          {
            index: "06",
            title: loc("Accessibility baseline", "Basis voor toegankelijkheid"),
            body: loc(
              "Real focus rings, alt text on every photo, proper heading hierarchy, contrast ratios checked at AA. None of this is glamorous — it's just the table-stakes a credible 2025 site is built on.",
              "Duidelijke focusranden, alt-tekst bij elke foto, een correcte koppenstructuur en contrastverhoudingen gecontroleerd op AA-niveau. Niets daarvan is spectaculair — het is gewoon de basis waarop een geloofwaardige site in 2025 gebouwd wordt.",
            ),
          },
        ],

        /* ── 6. Visual showcase (auto-discovered from mediaDir) ── */
        showcase: [],

        /* ── 7. Results ────────────────────────────────────────── */
        results: {
          paragraphs: [
            loc(
              "Post-launch the owner saw a clear bump in direct contact through the site — typed quote requests, phone calls referencing specific service pages. Conversations now start with the work the visitor already understood from the site, not a blank slate.",
              "Na de lancering zag de eigenaar een duidelijke toename van rechtstreeks contact via de site — uitgeschreven offerteaanvragen en telefoontjes die naar specifieke dienstpagina's verwezen. Gesprekken beginnen nu bij het werk dat de bezoeker al van de site begrepen had, en niet bij nul.",
            ),
            loc(
              "The maintenance workflow that used to require a developer round-trip for every price tweak is gone. Adding a service, updating a hero photo, posting a before/after — all owner-controlled. The site keeps shipping without me touching it.",
              "Het onderhoud waarbij voor elke prijsaanpassing een developer nodig was, is verdwenen. Een dienst toevoegen, een hero-foto bijwerken, een voor-en-na plaatsen — de eigenaar doet het allemaal zelf. De site blijft bijgewerkt worden zonder dat ik eraan kom.",
            ),
            loc(
              "Mobile UX held up: bookings from phones run smoothly through the contact flow, and the homepage video plays inline without forcing a tap.",
              "De mobiele gebruikservaring hield stand: boekingen vanaf een gsm verlopen vlot via het contactformulier, en de video op de homepage speelt direct af zonder dat je eerst moet tikken.",
            ),
          ],
        },

        /* ── 8. Closing ────────────────────────────────────────── */
        closing: [
          loc(
            "Premium-feeling client sites aren't built from clever animation libraries. They're built from typography, photography crop, restrained motion and a content model the owner can live with for years. Jansen was a chance to prove that out on a real client brief with real revenue downstream.",
            "Klantsites die premium aanvoelen, bouw je niet met slimme animatiebibliotheken. Je bouwt ze met typografie, de uitsnede van de foto's, ingetogen beweging en een contentmodel waar de eigenaar jaren mee verder kan. Jansen was een kans om dat te bewijzen bij een echte klantopdracht, met echte omzet als gevolg.",
          ),
          loc(
            "The repo stays small and maintainable on purpose — Next.js, TypeScript, Tailwind, one small content layer. Easy to revisit, easy to extend.",
            "De repo blijft bewust klein en onderhoudbaar — Next.js, TypeScript, Tailwind en één kleine contentlaag. Makkelijk om later opnieuw op te pikken, makkelijk om uit te breiden.",
          ),
        ],
      },
    },
  },
  {
    slug: "climbing-training-tool",
    title: loc(
      "Climbing Training Plan Generator",
      "Generator voor klimtrainingsschema's",
    ),
    tagline: loc(
      "A web tool that turns a six-question form into a personalised indoor climbing plan.",
      "Een webtool die een formulier van zes vragen omzet in een persoonlijk indoor-klimschema.",
    ),
    description: loc(
      "A small web tool I built for my own climbing — six inputs in (level, current grade, target grade, training days, goal, optional injuries), one structured weekly plan out. Practical sport tech, not a SaaS, not a metric chart.",
      "Een kleine webtool die ik voor mijn eigen klimmen bouwde — zes invoervelden in (niveau, huidige graad, doelgraad, trainingsdagen, doel, optionele blessures), één gestructureerd weekschema uit. Praktische sporttech, geen SaaS, geen grafiek met cijfers.",
    ),
    role: loc("Creator", "Maker"),
    year: 2025,
    stack: ["React", "TypeScript", "Tailwind", "Vercel"],
    highlights: locArr(
      [
        "Form-driven plan generation — six inputs in, structured weekly routine out",
        "Domain-aware logic — grade progression mapped to realistic training load",
        "Deployed on Vercel with a clean, minimal product surface",
      ],
      [
        "Formuliergedreven schemageneratie — zes invoervelden in, een gestructureerde weekroutine uit",
        "Domeingerichte logica — graadprogressie gekoppeld aan een realistische trainingsbelasting",
        "Uitgerold op Vercel met een strak, minimaal productoppervlak",
      ],
    ),
    status: "live",
    featured: true,
    accent: "violet",
    links: {
      live: "https://climbing-training-tool.vercel.app/",
    },
    // Explicit card media so /projects, home and the about shelf all render
    // the form screenshot directly. The same folder is also used as the
    // case-study mediaDir for auto-discovery of future captures.
    media: {
      type: "image",
      src: "/project_afbeeldingen/climbing-training-tool/training_tool.png",
      alt: loc("Climbing Training Plan Generator — form view", "Generator voor klimtrainingsschema's — formulierweergave"),
    },
    caseStudy: {
      overview: loc(
        "A web tool that takes a short form — climbing level, current grade, target grade, weekly availability, goal, optional injuries — and returns a structured indoor climbing plan. Built as a personal training utility, deployed on Vercel.",
        "Een webtool die een kort formulier — klimniveau, huidige graad, doelgraad, wekelijkse beschikbaarheid, doel, optionele blessures — omzet in een gestructureerd indoor-klimschema. Gebouwd als persoonlijke trainingstool, uitgerold op Vercel.",
      ),
      problem: loc(
        "Generic fitness apps don't speak climbing. Climbing-specific resources are scattered across forums, coach articles and PDFs. None of them ask the right inputs and return something you can act on this week.",
        "Generieke fitness-apps spreken de taal van klimmen niet. Klimspecifieke kennis ligt verspreid over forums, coachartikelen en pdf's. Geen ervan vraagt de juiste input en geeft iets terug waar je deze week mee aan de slag kunt.",
      ),
      solution: loc(
        "A single-page web form that gathers the inputs that actually matter for indoor climbing — level, grades, schedule, goal, limitations — and outputs a structured plan tuned to the climber's current state instead of a generic template.",
        "Een webformulier op één pagina dat de input verzamelt die er voor indoor klimmen echt toe doet — niveau, graden, schema, doel, beperkingen — en een gestructureerd schema teruggeeft dat is afgestemd op de huidige staat van de klimmer in plaats van een generiek sjabloon.",
      ),
      result: loc(
        "I use it for my own training cycles. The form-to-plan loop is fast enough to re-run when a goal changes mid-cycle; the output is structured enough to follow without re-reading every session.",
        "Ik gebruik het voor mijn eigen trainingscycli. De stap van formulier naar schema gaat snel genoeg om opnieuw te draaien wanneer een doel halverwege verandert; de uitvoer is gestructureerd genoeg om te volgen zonder elke sessie opnieuw te lezen.",
      ),

      /* ──────────────────────────────────────────────────────────
         Long-form editorial layout — compact personal sport-tech tool
         Single-folder showcase via mediaDir auto-discovery.
         ────────────────────────────────────────────────────────── */
      longForm: {
        contextTags: [loc("Sport tech", "Sporttech"), loc("Climbing", "Klimmen"), loc("Personal tool", "Persoonlijke tool"), loc("Web app", "Webapp")],

        /* Split hero — title text left, product mockup right (SaaS/Linear
           style). Collapses to a vertical stack on mobile. The standalone
           hero media section is auto-omitted under split. */
        heroLayout: "split",

        /* Hero shows the form UI — the entry point of the tool. The renderer
           auto-filters this file from the showcase below to avoid showing
           the same image twice. */
        heroMedia: {
          kind: "image",
          ref: {
            src: "/project_afbeeldingen/climbing-training-tool/training_tool.png",
            slot: loc("Climbing Training Plan Generator — form", "Generator voor klimtrainingsschema's — formulier"),
            alt: loc("Climbing Training Plan Generator form UI on the live site", "Formulier van de Generator voor klimtrainingsschema's op de live site"),
            caption: loc("climbing-training-tool · form view · live site", "climbing-training-tool · formulierweergave · live website"),
            // The screenshot is ~1274x1130 (near-square landscape).
            // aspect-[1/1] matches its natural shape closely, so the
            // form fills the card edge-to-edge with only ~25px letterbox
            // top + bottom (down from ~80px under 4/5). Reads as a
            // compact product card while staying centred and "portrait-
            // leaning" in the layout.
            frame: "mockup",
            aspect: "aspect-[1/1]",
            fit: "contain",
          },
        },

        /* Auto-discovery folder. Drop further captures into
           public/project_afbeeldingen/climbing-training-tool/ and they
           appear in the showcase automatically. */
        mediaDir: "/project_afbeeldingen/climbing-training-tool",

        /* Explicit narrative order — form first (filtered out as hero),
           then the two generated-plan screenshots in the showcase. */
        mediaOrder: [
          "training_tool.png",
          "training_plan1.png",
          "training_plan2.png",
        ],

        /* Showcase-context overrides. Note: training_tool.png ALSO appears
           in the hero via heroMedia, but under heroLayout:"split" the
           renderer does NOT auto-filter it from the showcase — the same
           screenshot legitimately re-appears here as the first beat of
           the user-flow sequence (form → plan output 1 → plan output 2).
           All three get frame:"mockup" so the showcase stays in uniform
           all-mockup grid mode (no full-width primary tile). aspect-[3/4]
           keeps the tiles visually consistent in the 2-col grid; tool
           letterboxes lightly (near-square content in a tall frame) but
           the form is still recognisable, and the lightbox shows the
           full sharp image on click. */
        mediaOverrides: {
          "training_tool.png": {
            frame: "mockup",
            fit: "contain",
            // Form screenshot is near-square (1274x1130, aspect ~1.127),
            // not a long text capture. aspect-[1/1] matches its natural
            // shape: only ~25px letterbox top/bottom, no long grey frame.
            // Plans below stay aspect-[3/4] — their content is tall text.
            aspect: "aspect-[1/1]",
            caption: loc("form input · the entry point", "formulier · het vertrekpunt"),
          },
          "training_plan1.png": {
            frame: "mockup",
            fit: "contain",
            aspect: "aspect-[3/4]",
            caption: loc("generated plan · output (1 of 2)", "gegenereerd plan · resultaat (1 van 2)"),
          },
          "training_plan2.png": {
            frame: "mockup",
            fit: "contain",
            aspect: "aspect-[3/4]",
            caption: loc("generated plan · output (2 of 2)", "gegenereerd plan · resultaat (2 van 2)"),
          },
        },

        sectionLabels: {
          problem: { eyebrow: loc("Problem", "Probleem") },
          tooling: {
            eyebrow: loc("What it does", "Wat de tool doet"),
            heading: loc("Six inputs, one structured plan", "Zes invoervelden, één gestructureerd plan"),
            description:
              loc(
                "The form asks only what a climbing plan actually depends on. Nothing speculative, nothing decorative. Each input maps onto a concrete dimension of the generated routine.",
                "Het formulier vraagt alleen wat echt bepaalt hoe een klimplan eruitziet. Niets overbodigs, niets decoratiefs. Elk invoerveld komt overeen met een concreet aspect van het gegenereerde schema.",
              ),
          },
          showcase: {
            eyebrow: loc("UI / form flow", "Interface / formulierflow"),
            heading: loc("The form, on the live site", "Het formulier, op de live site"),
            description:
              loc(
                "A single dark form, vertical scroll, one primary action. Click the image to open it fullscreen.",
                "Eén donker formulier, verticaal scrollen, één hoofdactie. Klik op de afbeelding om ze schermvullend te openen.",
              ),
          },
          engineering: {
            eyebrow: loc("Product logic", "Productlogica"),
            heading: loc("How the plan gets shaped", "Hoe het plan vorm krijgt"),
            description:
              loc(
                "The generation is not a coach-in-a-bottle. It is a small set of climbing-domain heuristics that turn structured inputs into a sensible weekly skeleton — leaving the actual session quality to the climber.",
                "De generatie is geen coach in een fles. Het is een kleine set vuistregels uit de klimwereld die gestructureerde invoer omzet in een zinvol weekskelet — de kwaliteit van de sessies zelf ligt bij de klimmer.",
              ),
          },
          results: {
            eyebrow: loc("Learnings", "Lessen"),
            heading: loc("What this taught me", "Wat ik hiervan leerde"),
          },
          closing: { eyebrow: loc("Note", "Noot") },
        },

        /* ── 2. Context ────────────────────────────────────────── */
        context: [
          loc(
            "I climb indoors regularly — boulder and route, mixed disciplines, with the kind of mid-grade plateau that most amateur climbers eventually meet. Training in climbing is its own discipline: it's not just 'climb more'. Volume, recovery, hangboard exposure, projecting density and antagonist work all interact, and what works at 6B doesn't work at 7A.",
            "Ik klim regelmatig binnen — boulderen en touwklimmen, gemengde disciplines, met dat soort plateau op middenniveau waar de meeste amateurklimmers ooit tegenaan lopen. Trainen voor klimmen is een discipline op zich: het is niet gewoon 'meer klimmen'. Volume, herstel, hangboardtraining, hoe vaak je aan een project werkt en training van de antagonisten hangen allemaal samen, en wat werkt op 6B werkt niet op 7A.",
          ),
          loc(
            "I kept reading the same advice spread across forums, coach blogs and PDFs, then trying to translate it into what to do this Tuesday. After enough rounds of that, building a tiny tool that just asked the right questions and produced a starting plan felt like the obvious move.",
            "Ik las steeds dezelfde raad, verspreid over fora, blogs van coaches en pdf's, en probeerde die dan te vertalen naar wat ik die dinsdag moest doen. Na genoeg rondjes daarvan voelde het bouwen van een kleine tool die gewoon de juiste vragen stelde en een startplan opleverde als de logische stap.",
          ),
          loc(
            "The audience is single-user: me, and any climber who'd recognise the inputs as the ones that actually matter for their week.",
            "De doelgroep is één gebruiker: ikzelf, en elke klimmer die in de invoervelden herkent wat er echt toe doet voor zijn of haar week.",
          ),
        ],

        /* ── 3. Problem detail ─────────────────────────────────── */
        problemDetail: {
          paragraphs: [
            loc(
              "Mainstream fitness apps are built around running, lifting and step counts. They don't ask about grades, projecting cycles, or finger-recovery windows. Even when they let you log climbing as a freeform workout, they can't reason about the load.",
              "De bekende fitnessapps zijn gebouwd rond lopen, krachttraining en stappentellers. Ze vragen niet naar graden, projectcycli of herstelperiodes voor je vingers. Zelfs als je klimmen als vrije training kunt registreren, kunnen ze de belasting niet inschatten.",
            ),
            loc(
              "Climbing-specific guidance exists, but it's scattered — forum threads, training-blog posts, coach interviews, the occasional structured PDF. Each piece is useful on its own; none of them ask for your inputs and hand you a plan you can run with.",
              "Er bestaat wel klimspecifieke begeleiding, maar die is versnipperd — forumdraadjes, berichten op trainingsblogs, interviews met coaches, af en toe een gestructureerde pdf. Elk stuk is op zich nuttig; geen enkel vraagt naar jouw gegevens en geeft je een plan waarmee je aan de slag kunt.",
            ),
            loc(
              "The gap was small but real: a focused tool that takes the half-dozen variables a coach would ask about and returns a structured starting point. Not a replacement for a real coach, just the kind of scaffolding that turns intention into a schedule.",
              "Het gat was klein maar reëel: een gerichte tool die de zestal factoren opvraagt waar een coach naar zou vragen en een gestructureerd startpunt teruggeeft. Geen vervanging voor een echte coach, gewoon het soort houvast dat een voornemen omzet in een schema.",
            ),
          ],
          media: [],
        },

        /* ── 4. What it does (Tooling cards, relabelled) ───────── */
        tooling: [
          {
            eyebrow: loc("01 · Level + grade", "01 · Niveau + graad"),
            title: loc("Where the climber is right now", "Waar de klimmer nu staat"),
            description:
              loc(
                "Climbing level (Beginner → Advanced) plus current grade and target grade. The grade pair anchors how aggressive the progression can be — chasing 7A from 5+ is not the same plan as 6C+ from 6B+.",
                "Klimniveau (Beginner → Advanced) plus huidige graad en doelgraad. Het gradenpaar bepaalt hoe snel de opbouw mag gaan — van 5+ naar 7A werken is niet hetzelfde plan als van 6B+ naar 6C+.",
              ),
          },
          {
            eyebrow: loc("02 · Schedule", "02 · Planning"),
            title: loc("How many sessions per week", "Hoeveel sessies per week"),
            description:
              loc(
                "Training days per week sets the weekly volume budget. Two sessions and four sessions get fundamentally different plans — not just 'more of the same', but a different distribution of work, technique and recovery.",
                "Het aantal trainingsdagen per week bepaalt hoeveel volume er in een week past. Twee sessies en vier sessies krijgen fundamenteel andere plannen — niet gewoon 'meer van hetzelfde', maar een andere verdeling van werk, techniek en herstel.",
              ),
          },
          {
            eyebrow: loc("03 · Goal", "03 · Doel"),
            title: loc("What the climber is training for", "Waarvoor de klimmer traint"),
            description:
              loc(
                "General improvement, endurance, power, or project send. The goal reshapes the emphasis — power blocks for project send, capacity work for endurance, balanced skill work for general improvement.",
                "Algemene vooruitgang, uithouding, kracht of een project klimmen. Het doel verschuift de klemtoon — krachtblokken om een project te klimmen, capaciteitswerk voor uithouding, evenwichtig techniekwerk voor algemene vooruitgang.",
              ),
          },
          {
            eyebrow: loc("04 · Injuries / limitations", "04 · Blessures / beperkingen"),
            title: loc("What the plan has to respect", "Waar het plan rekening mee moet houden"),
            description:
              loc(
                "A free-text field for things like a recovering finger pulley or a sore shoulder. The plan adapts — fewer intense hangs, more antagonist work, modified projecting — instead of pretending the climber is at 100%.",
                "Een vrij tekstveld voor zaken zoals een herstellende vingerpees of een pijnlijke schouder. Het plan past zich aan — minder intensief hangen, meer werk voor de antagonisten, aangepast projectwerk — in plaats van te doen alsof de klimmer op 100% zit.",
              ),
          },
        ],

        /* ── 5. UI / form flow → MediaShowcase via mediaDir ────── */
        showcase: [],

        /* ── 6. Product logic (Engineering cards, relabelled) ─── */
        engineering: [
          {
            index: "01",
            title: loc("Grade-aware progression", "Opbouw op basis van de graad"),
            body: loc(
              "The gap between current and target grade defines the load curve. Big gap means longer plan with skill-build phases; small gap means a denser projecting block. The grade pair is the spine of every other decision.",
              "Het verschil tussen de huidige graad en de doelgraad bepaalt hoe de belasting wordt opgebouwd. Een groot verschil betekent een langer plan met fases om techniek op te bouwen; een klein verschil betekent een compacter blok projectwerk. Het gradenpaar is de ruggengraat van elke andere beslissing.",
            ),
          },
          {
            index: "02",
            title: loc("Volume scaling on session count", "Volume afgestemd op het aantal sessies"),
            body: loc(
              "Two sessions a week is a focused plan with one technique focus and one project session. Four sessions opens room for hangboard, antagonists and a dedicated mileage day. Volume isn't multiplied — it's redistributed.",
              "Twee sessies per week geeft een gericht plan met één techniekfocus en één projectsessie. Vier sessies maken ruimte voor hangboard, antagonisten en een aparte dag om veel meters te klimmen. Het volume wordt niet vermenigvuldigd — het wordt herverdeeld.",
            ),
          },
          {
            index: "03",
            title: loc("Recovery as a first-class block", "Herstel als volwaardig onderdeel"),
            body: loc(
              "Climbing plans break when recovery is implicit. Each generated week includes explicit rest framing — finger-recovery windows, off-day notes — rather than treating rest as the absence of work.",
              "Klimplannen lopen mis wanneer herstel niet expliciet is. Elke gegenereerde week bevat uitdrukkelijke rustmomenten — herstelperiodes voor de vingers, notities bij rustdagen — in plaats van rust te zien als het ontbreken van werk.",
            ),
          },
          {
            index: "04",
            title: loc("Climbing-domain heuristics", "Vuistregels uit de klimwereld"),
            body: loc(
              "The mapping from inputs to outputs is small set of rules pulled from climbing literature, not an LLM call. That keeps it deterministic, fast and honest about what it is — a structured starting point, not a personalised coach.",
              "De omzetting van invoer naar resultaat is een kleine set regels uit de klimliteratuur, geen LLM-aanroep. Daardoor blijft het deterministisch en snel, en eerlijk over wat het is — een gestructureerd startpunt, geen persoonlijke coach.",
            ),
          },
          {
            index: "05",
            title: loc("Stateless, single-page", "Zonder opslag, op één pagina"),
            body: loc(
              "No accounts, no database, no session persistence. The form lives on a single page; the plan is generated client-side and rendered inline. The whole tool is small enough to deploy on Vercel's free tier.",
              "Geen accounts, geen database, geen opgeslagen sessies. Het formulier staat op één pagina; het plan wordt in de browser gegenereerd en direct op de pagina getoond. De hele tool is klein genoeg om op de gratis versie van Vercel te draaien.",
            ),
          },
        ],

        /* ── 7. Learnings (Results, relabelled) ────────────────── */
        results: {
          paragraphs: [
            loc(
              "The clearest lesson was about input design. The early form had ten questions; the live one has six. Every dropped input forced a sharper rule on what the plan actually depends on. Removing fields turned out to be more product work than adding logic.",
              "De duidelijkste les ging over het ontwerp van de invoer. Het eerste formulier had tien vragen; het huidige heeft er zes. Elk invoerveld dat wegviel, dwong tot een scherpere regel over wat het plan echt bepaalt. Velden schrappen bleek meer productwerk dan logica toevoegen.",
            ),
            loc(
              "Climbing knowledge encoded as rules is more honest than wrapping an LLM around the same prompt. The output is reproducible, the reasoning is inspectable, and when the plan is wrong I can fix the rule instead of re-prompting.",
              "Klimkennis vastgelegd in regels is eerlijker dan een LLM rond dezelfde vraag bouwen. Het resultaat is reproduceerbaar, de redenering is na te kijken, en als het plan fout is, kan ik de regel aanpassen in plaats van opnieuw te prompten.",
            ),
            loc(
              "Deploying on Vercel kept the loop short. The tool was usable in production after a single afternoon — which was the whole point. Sport tooling that doesn't ship doesn't get used.",
              "Door op Vercel te deployen bleef de cyclus kort. De tool was na één namiddag bruikbaar in productie — en dat was net de bedoeling. Sporttools die niet live gaan, worden niet gebruikt.",
            ),
          ],
        },

        /* ── 8. Closing note ───────────────────────────────────── */
        closing: [
          loc(
            "This is the kind of tool that wouldn't make sense as a startup. It's small, single-user-shaped, and useful precisely because it doesn't try to be more. Personal sport tech earns its place by being practical first — by the climber actually using the plan it generates the following Tuesday.",
            "Dit is het soort tool dat als start-up geen zin zou hebben. Ze is klein, gemaakt voor één gebruiker en nuttig net omdat ze niet meer probeert te zijn. Persoonlijke sporttech verdient haar plaats door eerst praktisch te zijn — doordat de klimmer het gegenereerde plan de dinsdag erna ook echt gebruikt.",
          ),
        ],
      },
    },
  },
  {
    slug: "boulder-buddy",
    title: loc(
      "BoulderBuddy — full-stack bouldering platform",
      "BoulderBuddy — full-stack boulderplatform",
    ),
    tagline: loc(
      "A full-stack bouldering platform — Next.js admin + Prisma/PostgreSQL backend + Expo mobile app for climbers.",
      "Een full-stack boulderplatform — Next.js-admin + Prisma/PostgreSQL-backend + Expo-mobiele app voor klimmers.",
    ),
    description: loc(
      "BoulderBuddy is a full-stack platform for indoor bouldering — a Next.js admin/backend and an Expo/React Native mobile app sharing a single Prisma/PostgreSQL schema. Auth + role-based access, gym → wall → sector → boulder content model, route interactions, media, likes and comments, with a demo dataset of real climbing media.",
      "BoulderBuddy is een full-stack platform voor indoor bouldering — een Next.js-admin/backend en een mobiele Expo/React Native-app die één Prisma/PostgreSQL-schema delen. Authenticatie + rolgebaseerde toegang, een gym → muur → sector → boulder-datamodel, route-interacties, media, likes en reacties, met een demodataset vol echte klimmedia.",
    ),
    role: loc("Creator", "Maker"),
    year: 2025,
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Expo",
      "React Native",
      "Tailwind",
    ],
    highlights: locArr(
      [
        "Full-stack — Next.js admin/backend + Expo/React Native mobile app sharing one Prisma schema",
        "Domain model: gyms, walls, sectors, boulders, route interactions, media, likes, comments — with role-based access",
        "Demo dataset with real climbing photos and video — production-shaped, not lorem ipsum",
      ],
      [
        "Full-stack — Next.js-admin/backend + mobiele Expo/React Native-app op één gedeeld Prisma-schema",
        "Datamodel: gyms, muren, sectoren, boulders, route-interacties, media, likes en reacties — met rolgebaseerde toegang",
        "Demodataset met echte klimfoto's en -video — productie-waardig, geen lorem ipsum",
      ],
    ),
    status: "in-progress",
    featured: true,
    accent: "violet",
    links: {},
    // Project card shows both surfaces side-by-side, uncropped: the wide
    // backend/admin loop (~72%) beside the narrow mobile loop (~28%).
    cardMediaLayout: "split-platforms",
    media: {
      type: "video",
      src: "/project_afbeeldingen/BoulderBuddy/BoulderBuddy%20backend.mp4",
      alt: loc(
        "BoulderBuddy — backend / admin demo",
        "BoulderBuddy — backend-/admin-demo",
      ),
      label: loc("admin / backend", "beheer / backend"),
    },
    cardMediaSecondary: {
      type: "video",
      src: "/project_afbeeldingen/BoulderBuddy/BoulderBuddy%20mobile.mp4",
      alt: loc(
        "BoulderBuddy — mobile app demo",
        "BoulderBuddy — demo mobiele app",
      ),
      label: loc("mobile app", "mobiele app"),
    },
    caseStudy: {
      overview: loc(
        "BoulderBuddy is an in-progress full-stack platform for indoor bouldering. A Next.js admin and Expo mobile client share a single PostgreSQL/Prisma schema — gyms, walls, sectors, boulders, route interactions, media, likes and comments — with role-based access and a demo dataset of real climbing media.",
        "BoulderBuddy is een full-stack platform voor indoor bouldering dat nog volop in ontwikkeling is. Een Next.js-admin en een mobiele Expo-client delen één PostgreSQL/Prisma-schema — gyms, muren, sectoren, boulders, route-interacties, media, likes en reacties — met rolgebaseerde toegang en een demodataset vol echte klimmedia.",
      ),
      problem: loc(
        "Existing climbing apps split badly between consumer-facing trackers and gym-admin tools that look like a forgotten spreadsheet. Climbers want a clean mobile experience; gyms want a real CMS for walls, sectors and routes; both need the same underlying content to stay in sync.",
        "Bestaande klim-apps vallen slecht uiteen: aan de ene kant trackers voor klimmers, aan de andere kant gym-admintools die op een vergeten spreadsheet lijken. Klimmers willen een strakke mobiele ervaring; gyms willen een echt CMS voor muren, sectoren en routes; allebei hebben ze dezelfde onderliggende content nodig die synchroon blijft.",
      ),
      solution: loc(
        "One Prisma schema, two front-ends. The Next.js admin is the operator surface — manage gyms, walls, sectors, boulders, accounts, roles, demo data. The Expo mobile app is the climber surface — browse, interact with routes, add media, react to other climbers' notes. Auth + roles gate what each side can do.",
        "Eén Prisma-schema, twee front-ends. De Next.js-admin is de beheerderskant — beheer gyms, muren, sectoren, boulders, accounts, rollen en demodata. De mobiele Expo-app is de klimmerskant — bladeren, met routes interacteren, media toevoegen, reageren op de notities van andere klimmers. Authenticatie + rollen bepalen wat elke kant mag.",
      ),
      result: loc(
        "A working demo of both surfaces with a populated dataset. Admin handles real CRUD on the climbing content model; mobile renders that same data with a focused logging flow. The platform is still in progress, but the core architecture earns its keep already.",
        "Een werkende demo van beide kanten met een gevulde dataset. De admin doet echte CRUD op het klim-datamodel; mobiel toont diezelfde data met een gefocuste logflow. Het platform is nog in ontwikkeling, maar de kernarchitectuur bewijst nu al haar waarde.",
      ),

      /* ──────────────────────────────────────────────────────────
         Long-form editorial layout — split hero with the admin demo
         ────────────────────────────────────────────────────────── */
      longForm: {
        contextTags: locArr(
          ["Full-stack", "Climbing", "Mobile + Web", "In progress"],
          ["Full-stack", "Klimmen", "Mobiel + web", "In ontwikkeling"],
        ),

        /* Split hero — title text left, backend/admin demo video right.
           Under heroLayout: "split" the hero-filter is skipped, so the
           backend video legitimately reappears in the platform-split
           showcase below at full size, next to the mobile capture. */
        heroLayout: "split",

        heroMedia: {
          kind: "video",
          src: "/project_afbeeldingen/BoulderBuddy/BoulderBuddy%20backend.mp4",
          alt: loc(
            "BoulderBuddy — backend / admin demo",
            "BoulderBuddy — backend-/admin-demo",
          ),
          caption: loc(
            "BoulderBuddy · admin / backend walk-through",
            "BoulderBuddy · rondleiding beheer / backend",
          ),
          // Show the full backend recording in its native aspect — no crop,
          // no baseline zoom — the hero frame hugs the 16/9 video.
          aspect: "aspect-[16/9]",
          fit: "contain",
        },

        /* Auto-discovery folder for the platform-split showcase below. */
        mediaDir: "/project_afbeeldingen/BoulderBuddy",

        /* Explicit narrative order — backend (wide left tile) first,
           mobile (narrow right tile) second. */
        mediaOrder: [
          "BoulderBuddy backend.mp4",
          "BoulderBuddy mobile.mp4",
        ],

        /* Platform-split showcase: two-tile asymmetric grid that puts the
           backend/admin loop next to the mobile loop. Communicates "one
           platform, two surfaces" in a single glance. */
        showcaseLayout: "platform-split",

        /* Per-video overrides: labels rendered above each tile + native
           aspect ratio per surface so the mobile portrait recording isn't
           letterboxed inside a landscape frame. */
        mediaOverrides: {
          "BoulderBuddy backend.mp4": {
            label: loc("Admin / Backend", "Beheer / backend"),
            caption: loc("admin · web · Next.js", "beheer · web · Next.js"),
            alt: loc(
              "BoulderBuddy — backend / admin demo",
              "BoulderBuddy — backend-/admin-demo",
            ),
            aspect: "aspect-[16/9]",
          },
          "BoulderBuddy mobile.mp4": {
            label: loc("Mobile App", "Mobiele app"),
            caption: loc("mobile · Expo · React Native", "mobiel · Expo · React Native"),
            alt: loc(
              "BoulderBuddy — mobile app demo",
              "BoulderBuddy — demo mobiele app",
            ),
            aspect: "aspect-[9/16]",
          },
        },

        sectionLabels: {
          problem: { eyebrow: loc("Problem", "Probleem") },
          tooling: {
            eyebrow: loc("Architecture", "Architectuur"),
            heading: loc("One schema, two surfaces", "Eén schema, twee kanten"),
            description: loc(
              "BoulderBuddy is small on purpose. Four layers, each with one clean responsibility, all sharing the same Prisma model so the admin and the mobile client never drift.",
              "BoulderBuddy is bewust klein gehouden. Vier lagen, elk met één heldere verantwoordelijkheid, die allemaal hetzelfde Prisma-model delen zodat de admin en de mobiele client nooit uit elkaar lopen.",
            ),
          },
          showcase: {
            eyebrow: loc("Demo", "Demo"),
            heading: loc(
              "One platform, two interfaces",
              "Eén platform, twee interfaces",
            ),
            description: loc(
              "The admin surface on the left, the mobile climber app on the right — both rendering the same gyms, walls, sectors and boulders from the shared Prisma schema. Each loop preserves its native aspect ratio so neither surface is stretched.",
              "De adminkant links, de mobiele klimmersapp rechts — allebei tonen ze dezelfde gyms, muren, sectoren en boulders uit het gedeelde Prisma-schema. Elke loop behoudt zijn eigen beeldverhouding, zodat geen van beide kanten wordt uitgerekt.",
            ),
          },
          engineering: {
            eyebrow: loc("What it has", "Wat het heeft"),
            heading: loc("Built today", "Wat er nu staat"),
            description: loc(
              "The current shape of the platform — not a wishlist. Auth, the content model, route interactions, media and social are all in the demo dataset; mobile renders the same data the admin curates.",
              "De huidige vorm van het platform — geen verlanglijst. Authenticatie, het datamodel, route-interacties, media en sociale functies zitten allemaal in de demodataset; mobiel toont dezelfde data die de admin beheert.",
            ),
          },
          results: {
            eyebrow: loc("Learnings", "Lessen"),
            heading: loc("What this taught me", "Wat ik hiervan leerde"),
          },
          closing: { eyebrow: loc("Note", "Noot") },
        },

        /* ── 2. Context ────────────────────────────────────────── */
        context: locArr(
          [
            "BoulderBuddy is a personal full-stack project shaped around how indoor bouldering actually works. Climbers go to a gym, find a wall, pick a sector, try boulders, log sends and likes. Gym staff curate that content — set new routes, retire old ones, tag grades. The split between climber-facing and gym-facing software in this space is usually bad on at least one side; BoulderBuddy is the attempt at building both from the same Prisma schema.",
            "It's a school-and-side project mash-up: started as part of an applied development course, kept going because the architecture got interesting. There's no launch date — the value is in the platform shape, not a version number.",
          ],
          [
            "BoulderBuddy is een persoonlijk full-stack project, gebouwd rond hoe indoor bouldering echt werkt. Klimmers gaan naar een gym, zoeken een muur, kiezen een sector, proberen boulders, loggen sends en likes. Gymmedewerkers beheren die content — zetten nieuwe routes, halen oude weg, taggen graden. De kloof tussen software voor klimmers en software voor gyms is meestal aan minstens één kant slecht; BoulderBuddy is de poging om beide vanuit hetzelfde Prisma-schema te bouwen.",
            "Het is een kruising tussen een school- en een hobbyproject: begonnen binnen een toegepaste ontwikkelcursus, doorgezet omdat de architectuur interessant werd. Er is geen releasedatum — de waarde zit in de vorm van het platform, niet in een versienummer.",
          ],
        ),

        /* ── 3. Problem detail ─────────────────────────────────── */
        problemDetail: {
          paragraphs: locArr(
            [
              "Consumer climbing apps tend to ignore the operator side: they assume gym content magically appears. Gym-admin tools tend to ignore the climber side: they're spreadsheets with a login. Neither understands that the same gym → wall → sector → boulder hierarchy lives on both ends, and that it has to stay in lockstep.",
              "The Prisma model is the bridge. One schema, generated client used by both Next.js (admin) and the API layer the Expo app talks to. Add a boulder in the admin → mobile sees it on next pull. Change a grade → both surfaces update. The data model becomes the contract, not a translation layer.",
              "Auth is the second contract: roles decide who edits what (admin / gym staff / climber). Demo data is the third: realistic seeded content with real images so the platform looks like a product when it boots, not a blank schema waiting for input.",
            ],
            [
              "Klim-apps voor consumenten negeren meestal de beheerderskant: ze gaan ervan uit dat gymcontent vanzelf verschijnt. Gym-admintools negeren juist de klimmerskant: het zijn spreadsheets met een login. Geen van beide snapt dat dezelfde gym → muur → sector → boulder-hiërarchie aan beide kanten leeft en synchroon moet blijven.",
              "Het Prisma-model is de brug. Eén schema, één gegenereerde client die zowel door Next.js (admin) als door de API-laag van de Expo-app wordt gebruikt. Voeg een boulder toe in de admin → mobiel ziet het bij de volgende pull. Wijzig een graad → beide kanten updaten. Het datamodel wordt het contract, niet een vertaallaag.",
              "Authenticatie is het tweede contract: rollen bepalen wie wat bewerkt (admin / gymmedewerker / klimmer). Demodata is het derde: realistisch gevulde content met echte foto's, zodat het platform er bij het opstarten als een product uitziet en niet als een leeg schema dat op invoer wacht.",
            ],
          ),
          media: [],
        },

        /* ── 4. Architecture (Tooling cards) ───────────────────── */
        tooling: [
          {
            eyebrow: loc("01 · Next.js admin", "01 · Next.js-admin"),
            title: loc("Operator surface", "Beheerderskant"),
            description: loc(
              "Next.js App Router admin panel for managing gyms, walls, sectors, boulders, users and roles. Server actions handle mutations, the Prisma client owns persistence, Tailwind keeps the UI quiet and operator-shaped instead of consumer-flashy.",
              "Een Next.js App Router-adminpaneel voor het beheren van gyms, muren, sectoren, boulders, gebruikers en rollen. Server actions verzorgen de mutaties, de Prisma-client beheert de persistentie en Tailwind houdt de UI rustig en beheerdersgericht in plaats van flashy voor consumenten.",
            ),
          },
          {
            eyebrow: loc("02 · PostgreSQL + Prisma", "02 · PostgreSQL + Prisma"),
            title: loc("Shared data model", "Gedeeld datamodel"),
            description: loc(
              "One PostgreSQL database, one Prisma schema. The model encodes the real climbing hierarchy — gym → wall → sector → boulder — plus accounts, route interactions, media, likes and comments. The generated Prisma client is the same on both ends, so types stay aligned.",
              "Eén PostgreSQL-database, één Prisma-schema. Het model legt de echte klimhiërarchie vast — gym → muur → sector → boulder — plus accounts, route-interacties, media, likes en reacties. De gegenereerde Prisma-client is aan beide kanten dezelfde, zodat de types op elkaar afgestemd blijven.",
            ),
          },
          {
            eyebrow: loc("03 · Expo / React Native", "03 · Expo / React Native"),
            title: loc("Mobile climber surface", "Mobiele klimmerskant"),
            description: loc(
              "Expo + React Native client for the climber-facing flow. Browse gyms and walls, see boulders, interact with routes, react to other climbers' sends. Shares its data shape with the admin via the generated Prisma types — the API contract is one source of truth.",
              "Een Expo + React Native-client voor de klimmersflow. Blader door gyms en muren, bekijk boulders, interacteer met routes en reageer op de sends van andere klimmers. Deelt zijn datavorm met de admin via de gegenereerde Prisma-types — het API-contract is één bron van waarheid.",
            ),
          },
          {
            eyebrow: loc("04 · Auth + role layer", "04 · Auth- en rollenlaag"),
            title: loc("Who can see what", "Wie wat mag zien"),
            description: loc(
              "Role-based access threaded through both surfaces. Admins manage the whole content tree; gym staff scope to their own gym; climbers see public content and their own route history. The same auth identity works across web admin and mobile.",
              "Rolgebaseerde toegang door beide kanten heen. Admins beheren de hele contentboom; gymmedewerkers blijven bij hun eigen gym; klimmers zien publieke content en hun eigen route-geschiedenis. Dezelfde auth-identiteit werkt over de web-admin en mobiel heen.",
            ),
          },
        ],

        /* ── 5. What it has (Engineering cards, relabelled) ──── */
        engineering: [
          {
            index: "01",
            title: loc("Auth + roles", "Auth + rollen"),
            body: loc(
              "Account model with role-gated access. Admin vs gym-staff vs climber permissions enforced at the API layer, not just hidden in the UI — both surfaces respect the same boundaries.",
              "Een accountmodel met rolgebaseerde toegang. Rechten voor admin, gymmedewerker en klimmer worden afgedwongen in de API-laag, niet alleen verstopt in de UI — beide kanten respecteren dezelfde grenzen.",
            ),
          },
          {
            index: "02",
            title: loc("Climbing content model", "Klim-datamodel"),
            body: loc(
              "Gyms, walls, sectors, boulders — modelled the way climbers actually talk about them. Grades, tags, photos and short descriptions per boulder; the hierarchy makes navigation in both UIs feel obvious.",
              "Gyms, muren, sectoren, boulders — gemodelleerd zoals klimmers er echt over praten. Graden, tags, foto's en korte beschrijvingen per boulder; de hiërarchie maakt navigeren in beide UI's vanzelfsprekend.",
            ),
          },
          {
            index: "03",
            title: loc("Route interactions & media", "Route-interacties en media"),
            body: loc(
              "Climbers record how they interact with each boulder — tried, projecting, sent — and can attach media. The model ties each interaction to a climber, boulder and date, enough to render a personal history and feed any future analytics.",
              "Klimmers leggen vast hoe ze met elke boulder omgaan — geprobeerd, aan het projecteren, gesend — en kunnen er media aan koppelen. Het model koppelt elke interactie aan een klimmer, boulder en datum — genoeg voor een persoonlijke geschiedenis en input voor toekomstige analytics.",
            ),
          },
          {
            index: "04",
            title: loc("Likes + comments", "Likes + reacties"),
            body: loc(
              "Lightweight social on the climbing content. Climbers can react to a boulder or another climber's note. Kept deliberately small — this is a tracker with a community layer, not a social network.",
              "Lichte sociale functies op de klimcontent. Klimmers kunnen reageren op een boulder of op de notitie van een andere klimmer. Bewust klein gehouden — dit is een tracker met een communitylaag, geen sociaal netwerk.",
            ),
          },
          {
            index: "05",
            title: loc(
              "Demo dataset with real media",
              "Demodataset met echte media",
            ),
            body: loc(
              "Seeded data with realistic climbing photos and a backend demo capture. Means the platform looks alive on first boot — both surfaces render production-shaped content rather than placeholder skeletons.",
              "Geseede data met realistische klimfoto's en een backend-demo-opname. Daardoor oogt het platform meteen levend bij het opstarten — beide kanten tonen productie-waardige content in plaats van lege skeletten.",
            ),
          },
        ],

        /* ── 6. Visual showcase via mediaDir ────────────────────── */
        showcase: [],

        /* ── 7. Learnings ──────────────────────────────────────── */
        results: {
          paragraphs: locArr(
            [
              "The schema is the product. Every time the admin and mobile started drifting it was because the data model was wrong somewhere. Fixing it once in Prisma fixed both surfaces — cheaper than parallel patches on either side.",
              "Roles deserve real boundaries. Hiding admin-only controls in the UI feels safe until you remember the API is the actual boundary. Server-side role checks are the only ones that count; everything in the UI is just polite.",
              "Demo data is part of the build. A working seed with realistic content turns 'is the platform working' into a question you can answer at a glance — for me, for visitors, for any future collaborator.",
              "Mobile + web from one stack pays compounding interest. Sharing the Prisma client means a backend change ripples through both clients in one PR. The alternative (separate type generation per surface) would have cost real time.",
            ],
            [
              "Het schema is het product. Telkens als de admin en mobiel uit elkaar begonnen te lopen, kwam dat doordat het datamodel ergens fout zat. Het één keer in Prisma oplossen repareerde beide kanten — goedkoper dan parallelle patches aan elke kant.",
              "Rollen verdienen echte grenzen. Admin-only knoppen verbergen in de UI voelt veilig, tot je je herinnert dat de API de echte grens is. Alleen rolcontroles aan de serverkant tellen; alles in de UI is slechts beleefdheid.",
              "Demodata hoort bij de build. Een werkende seed met realistische content verandert 'werkt het platform' in een vraag die je in één oogopslag beantwoordt — voor mezelf, voor bezoekers, voor elke toekomstige medewerker.",
              "Mobiel + web vanuit één stack levert samengestelde rente op. Door de Prisma-client te delen, raakt een backendwijziging beide clients in één PR. Het alternatief (aparte type-generatie per kant) had echt tijd gekost.",
            ],
          ),
        },

        /* ── 8. Closing ────────────────────────────────────────── */
        closing: locArr(
          [
            "BoulderBuddy is still in progress, but both surfaces now run on the same data: the admin loop on the left of the showcase, the mobile loop on the right, both reading from one Prisma schema and one auth identity.",
            "The bet is that climbing software gets better when both sides share a model. Even as a school-and-side project, the platform shape teaches more than another single-purpose tracker would.",
          ],
          [
            "BoulderBuddy is nog in ontwikkeling, maar beide kanten draaien nu op dezelfde data: de admin-loop links in de showcase, de mobiele loop rechts, allebei lezend uit één Prisma-schema en één auth-identiteit.",
            "De gok is dat klimsoftware beter wordt wanneer beide kanten één model delen. Zelfs als school- en hobbyproject leert de vorm van dit platform meer dan zoveelste tracker met één doel zou doen.",
          ],
        ),
      },
    },
  },
];

// Keep the editorial project order explicit and independent from where a
// large case-study object lives in this file.
const featuredProjectOrder = [
  "jansen-car-detailing",
  "bsmetallic",
  "az-turnhout-tooling",
  "aria",
];

const orderedProjects = [...baseProjects].sort((a, b) => {
  const aIndex = featuredProjectOrder.indexOf(a.slug);
  const bIndex = featuredProjectOrder.indexOf(b.slug);
  const aRank = aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex;
  const bRank = bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex;
  return aRank - bRank;
});

// Card/gallery media is locale-independent — merge it once at module load,
// then resolve the inline translations (`loc` / `locArr`) per request.
const mediaApplied = applyProjectMedia(orderedProjects);

/** Stable, locale-independent slug list for `generateStaticParams`. */
export const projectSlugs: string[] = mediaApplied.map((p) => p.slug);

/** All projects, resolved to the requested locale. */
export function getProjects(locale: Locale): Project[] {
  return mediaApplied.map((p) => resolveLocalizedDeep(p, locale));
}

export function getFeaturedProjects(locale: Locale): Project[] {
  return getProjects(locale).filter((p) => p.featured);
}

export function getOtherProjects(locale: Locale): Project[] {
  return getProjects(locale).filter((p) => !p.featured);
}

export function getProjectBySlug(
  slug: string,
  locale: Locale,
): Project | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
}
