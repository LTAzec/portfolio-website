export const servicePaths = {
  websites: "/services/websites",
  automation: "/services/automation",
  custom: "/services/ai",
} as const;

export const serviceSlugs = ["websites", "automation", "ai"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return serviceSlugs.some((service) => service === slug);
}

export const serviceCopy = {
  "nl": {
    "websites": {
      "heading": "Website laten maken in Turnhout",
      "intro": "Een website op maat die meteen duidelijk maakt wat je doet en hoe klanten je bereiken. Voor zelfstandigen en kleine bedrijven in Turnhout en de Kempen.",
      "title": "Website laten maken in Turnhout",
      "description": "AZEC Digital bouwt websites op maat voor zelfstandigen in Turnhout en de Kempen. Met ruimte voor je realisaties, aanvragen en optioneel een CMS.",
      "sections": [
        [
          "Een website die werk oplevert",
          "Laat je diensten zien, geef klanten een beeld van je werk en maak een aanvraag eenvoudig. Je site werkt ook op gsm, waar klanten vaak voor het eerst kennismaken met je bedrijf."
        ],
        [
          "Zelf je website aanpassen?",
          "Als je regelmatig foto’s, projecten of prijzen verandert, kan ik een CMS voorzien. Heb je vooral vaste informatie? Dan houden we het eenvoudiger."
        ],
        [
          "Voorbeelden uit de praktijk",
          "Voor Jansen Car Detailing staan de diensten en realisaties centraal. Bij BSMetallic laat de site vooral het metaalwerk spreken met foto’s van afgewerkte projecten."
        ]
      ],
      "cases": [
        [
          "Jansen Car Detailing",
          "jansen-car-detailing"
        ],
        [
          "BSMetallic",
          "bsmetallic"
        ]
      ]
    },
    "automation": {
      "heading": "Werkprocessen automatiseren in de Kempen",
      "intro": "Elke week dezelfde gegevens overtypen, mails doorsturen of afspraken najagen? Vanuit Turnhout help ik zelfstandigen en kleine bedrijven die stappen automatiseren.",
      "title": "Automatisatie voor zelfstandigen in Turnhout",
      "description": "Laat terugkerend werk automatiseren: aanvragen verzamelen, opvolging voorbereiden en gegevens tussen je bestaande tools laten doorstromen.",
      "sections": [
        [
          "Begin bij één taak die vaak terugkomt",
          "Denk aan aanvragen die verspreid binnenkomen via je website en mailbox. In plaats van ze zelf over te typen, kun je ze op één plek laten verzamelen met de juiste gegevens erbij."
        ],
        [
          "Hou controle over wat naar buiten gaat",
          "Een automatisatie kan een herinnering of antwoord klaarzetten. Jij bepaalt welke stappen automatisch mogen lopen en welke je eerst wilt nakijken."
        ],
        [
          "Werk verder met de tools die je al gebruikt",
          "We bekijken eerst waar je nu werkt en welke koppelingen mogelijk zijn. Je hoeft niet meteen je mailbox, agenda of administratie te vervangen."
        ]
      ],
      "cases": []
    },
    "ai": {
      "heading": "AI en software op maat in Turnhout",
      "intro": "Heb je een taak waarvoor standaardsoftware net niet past? Ik bouw een tool rond je manier van werken, met AI waar dat echt iets oplevert.",
      "title": "AI-integratie en software op maat in Turnhout",
      "description": "Een dashboard, documentzoeker of AI-koppeling op maat voor je bedrijf in Turnhout of de Kempen. Start met één concreet probleem.",
      "sections": [
        [
          "AI voor werk met tekst en documenten",
          "Denk aan sneller antwoorden terugvinden in handleidingen of informatie uit een binnenkomend document halen. Je houdt de bron erbij en kunt het resultaat nakijken."
        ],
        [
          "Een dashboard als je overzicht mist",
          "Als informatie over klanten, taken of aanvragen op verschillende plekken zit, kan een dashboard op maat de gegevens samenbrengen die je het vaakst nodig hebt."
        ],
        [
          "Eerst testen op herkenbare voorbeelden",
          "We kiezen één taak en toetsen die met voorbeelden uit je werk. Als vaste regels hetzelfde resultaat geven, is AI niet nodig."
        ]
      ],
      "cases": []
    }
  },
  "en": {
    "websites": {
      "heading": "Custom websites in Turnhout",
      "intro": "A website that explains what you do and makes it easy for customers to reach you. Built for small businesses in Turnhout and the Kempen.",
      "title": "Custom web design in Turnhout",
      "description": "AZEC Digital builds custom websites for small businesses in Turnhout and the Kempen, with project galleries, enquiries and an optional CMS.",
      "sections": [
        [
          "Make it easier for customers to enquire",
          "Show your services and completed work, then give customers a clear next step. The site works on phones as well as desktops."
        ],
        [
          "Edit your own content",
          "If you update photos, projects or prices regularly, I can add a CMS. If most of your information stays the same, we can keep it simpler."
        ],
        [
          "See examples",
          "Jansen Car Detailing puts services and completed jobs first. BSMetallic shows the quality of its metalwork through project photography."
        ]
      ],
      "cases": [
        [
          "Jansen Car Detailing",
          "jansen-car-detailing"
        ],
        [
          "BSMetallic",
          "bsmetallic"
        ]
      ]
    },
    "automation": {
      "heading": "Workflow automation for small businesses",
      "intro": "If you copy data, forward emails or follow up on the same tasks every week, I can help automate those steps from Turnhout.",
      "title": "Workflow automation in Turnhout",
      "description": "Automate recurring admin, collect incoming requests and move information between the tools your small business already uses.",
      "sections": [
        [
          "Start with one recurring task",
          "Requests from your site and inbox can go into one place with the details you need, instead of being copied manually."
        ],
        [
          "Keep control of what goes out",
          "Automation can prepare a reminder or a reply. You decide what can run on its own and what needs your review."
        ],
        [
          "Keep the tools you already use",
          "We check which connections are available before changing how you work. You do not need to replace your inbox, calendar or admin software upfront."
        ]
      ],
      "cases": []
    },
    "ai": {
      "heading": "Custom software and AI in Turnhout",
      "intro": "When off-the-shelf software does not quite fit, I build around how you work and use AI only where it helps.",
      "title": "Custom software and AI integration in Turnhout",
      "description": "Custom dashboards, document search and practical AI integrations for small businesses in Turnhout and the Kempen.",
      "sections": [
        [
          "Use AI for text and documents",
          "Find answers in manuals or extract information from an incoming document, while keeping the source available for review."
        ],
        [
          "Get the overview you are missing",
          "If customer information, tasks or requests are scattered, a small dashboard can bring the information you use most into one place."
        ],
        [
          "Test with examples you know",
          "We pick one task and test it with realistic examples. If straightforward rules do the job, there is no need to use AI."
        ]
      ],
      "cases": []
    }
  }
} as const;
