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
      "heading": "Websites op maat in Turnhout en de Kempen",
      "intro": "Een website op maat die meteen duidelijk maakt wat je doet en hoe klanten je bereiken. Voor zelfstandigen en kleine bedrijven in Turnhout en de Kempen.",
      "title": "Website laten maken met CMS in Turnhout | AZEC Digital",
      "description": "Een snelle website op maat die duidelijk maakt wat je doet en hoe klanten je bereiken. Wil je zelf foto’s of projecten aanpassen? Dan voorzie ik een CMS.",
      "sections": [
        [
          "Een website die werk oplevert",
          "Laat je diensten zien, geef klanten een beeld van je werk en maak een aanvraag eenvoudig. Je site werkt ook op gsm, waar klanten vaak voor het eerst kennismaken met je bedrijf."
        ],
        [
          "Zelf je website aanpassen?",
          "Als je regelmatig foto’s, projecten of prijzen verandert, kan ik een CMS voorzien. Heb je vooral vaste informatie? Dan houden we het eenvoudiger."
        ]
      ],
      "start": [
        "Wat heb ik nodig om te starten?",
        "Een korte uitleg over je bedrijf, je belangrijkste diensten en een paar foto’s van je werk zijn genoeg voor een eerste gesprek. We bekijken samen wat bezoekers moeten kunnen vinden en of je zelf inhoud wilt aanpassen."
      ]
    },
    "automation": {
      "heading": "Werkprocessen automatiseren in de Kempen",
      "intro": "Elke week dezelfde gegevens overtypen, mails doorsturen of afspraken najagen? Vanuit Turnhout help ik zelfstandigen en kleine bedrijven die stappen automatiseren.",
      "title": "Automatisatie voor zelfstandigen in de Kempen | AZEC Digital",
      "description": "Minder overtypen en minder aanvragen die blijven liggen. Ik koppel de tools die je al gebruikt, zodat terugkerend werk vanzelf loopt.",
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
      "start": [
        "Wat breng jij mee?",
        "Eén voorbeeld van een taak die je vaak herhaalt, de programma’s die je gebruikt en wat er vandaag handmatig gebeurt. Daarmee kunnen we nagaan welke stap het meeste oplevert om als eerste te automatiseren."
      ]
    },
    "ai": {
      "heading": "AI en software op maat in Turnhout",
      "intro": "Heb je een taak waarvoor standaardsoftware net niet past? Ik bouw een tool rond je manier van werken, met AI waar dat echt iets oplevert.",
      "title": "Tools op maat en AI voor je bedrijf | AZEC Digital",
      "description": "Een dashboard, een documentzoeker of een kleine tool rond jouw manier van werken. Ik gebruik AI alleen waar het echt iets oplevert.",
      "sections": [
        [
          "AI voor werk met tekst en documenten",
          "Denk aan sneller antwoorden terugvinden in handleidingen of informatie uit een binnenkomend document halen. Je houdt de bron erbij en kunt het resultaat nakijken."
        ],
        [
          "Een dashboard als je overzicht mist",
          "Als informatie over klanten, taken of aanvragen op verschillende plekken zit, kan een dashboard op maat de gegevens samenbrengen die je het vaakst nodig hebt."
        ]
      ],
      "start": [
        "Wanneer is AI niet nodig?",
        "Als je taak altijd dezelfde regels volgt, is een gewone automatisatie meestal eenvoudiger te controleren. AI is vooral interessant wanneer de invoer varieert, zoals mails, vragen of documenten."
      ]
    }
  },
  "en": {
    "websites": {
      "heading": "Custom websites",
      "intro": "A website that explains what you do and makes it easy for customers to reach you. Built for small businesses in Turnhout and the Kempen.",
      "title": "Custom websites",
      "description": "AZEC Digital builds custom websites for small businesses in Turnhout and the Kempen, with project galleries, enquiries and an optional CMS.",
      "sections": [
        [
          "Make it easier for customers to enquire",
          "Show your services and completed work, then give customers a clear next step. The site works on phones as well as desktops."
        ],
        [
          "Edit your own content",
          "If you update photos, projects or prices regularly, I can add a CMS. If most of your information stays the same, we can keep it simpler."
        ]
      ],
      "start": [
        "What do I need to get started?",
        "A short introduction to your business, your main services and a few photos are enough for a first conversation. We can then decide what visitors need to find and whether you want to edit the site yourself."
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
      "start": [
        "What should you bring?",
        "Pick one task you repeat, name the tools you use and show which part you still do manually. That gives us a practical starting point for deciding what to automate first."
      ]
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
        ]
      ],
      "start": [
        "When is AI not needed?",
        "If the task always follows the same rules, ordinary automation is usually easier to check. AI is most useful when the input varies, as with emails, questions or documents."
      ]
    }
  }
} as const;
