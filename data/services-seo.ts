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
        ]
      ],
      "project": {
        "name": "Jansen Car Detailing",
        "slug": "jansen-car-detailing",
        "label": "Klantproject · Website",
        "heading": "Van auto’s detailen naar een website die dat werk toont",
        "context": "Bij een detailingbedrijf wil je snel zien wat een behandeling inhoudt en welk resultaat je kunt verwachten. Daarvoor hoef je niet eerst een bericht te sturen of door losse foto’s op sociale media te zoeken.",
        "work": "Ik ontwierp en bouwde een website waarop diensten en afgewerkte auto’s elk hun eigen plek hebben. Bezoekers kunnen op hun gsm het aanbod bekijken, door realisaties bladeren en vanuit de site contact opnemen.",
        "takeaway": "Dezelfde opbouw werkt voor andere vakmensen: leg uit wat je doet, laat het resultaat zien en maak de volgende stap duidelijk. Bij BSMetallic ligt het accent bijvoorbeeld op foto’s van maatwerk in metaal.",
        "steps": [
          "Diensten vergelijken",
          "Realisaties bekijken",
          "Een aanvraag sturen"
        ],
        "secondary": [
          "BSMetallic",
          "bsmetallic"
        ]
      },
      "start": [
        "Wat heb ik nodig om te starten?",
        "Een korte uitleg over je bedrijf, je belangrijkste diensten en een paar foto’s van je werk zijn genoeg voor een eerste gesprek. We bekijken samen wat bezoekers moeten kunnen vinden en of je zelf inhoud wilt aanpassen."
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
      "project": {
        "name": "AZ Turnhout",
        "slug": "az-turnhout-tooling",
        "label": "Stageproef · Automatisatie",
        "heading": "Apotheekgegevens overzetten zonder alles opnieuw in te voeren",
        "context": "Tijdens mijn stage werkte ik aan interne tools voor het bereidingslogboek van de apotheek. De bestaande gegevens stonden in FileMaker en moesten mee naar een nieuwe toepassing. Handmatig overzetten was geen goed uitgangspunt voor een migratie die je wilt kunnen controleren en herhalen.",
        "work": "Ik maakte een geautomatiseerde migratie die een export uit FileMaker omzet naar een vast formaat en de gegevens in SQL Server importeert. De import is zo opgezet dat je hem opnieuw kunt uitvoeren zonder dezelfde records dubbel in te voeren.",
        "takeaway": "Hetzelfde principe kun je kleiner inzetten. Denk aan offerteaanvragen uit een formulier die automatisch in je klantenoverzicht terechtkomen. Als er iets ontbreekt, kan de automatisatie het markeren voor nazicht in plaats van zelf te gokken.",
        "steps": [
          "Gegevens exporteren",
          "Omzetten naar één formaat",
          "Gecontroleerd importeren"
        ]
      },
      "start": [
        "Wat breng jij mee?",
        "Eén voorbeeld van een taak die je vaak herhaalt, de programma’s die je gebruikt en wat er vandaag handmatig gebeurt. Daarmee kunnen we nagaan welke stap het meeste oplevert om als eerste te automatiseren."
      ]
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
        ]
      ],
      "project": {
        "name": "Aria",
        "slug": "aria",
        "label": "Eigen project · AI-integratie",
        "heading": "Een assistent die niet alleen antwoordt, maar ook iets uitvoert",
        "context": "Aria is mijn eigen spraakassistent. Het idee: iets kunnen vragen zonder eerst de juiste app te zoeken, en de assistent laten bepalen of je een antwoord verwacht of een concrete actie bedoelt.",
        "work": "Aria zet spraak om naar tekst, koppelt het verzoek aan een geschikte functie en laat die de actie uitvoeren. Voor verlichting gebeurt dat via Home Assistant. Dat is een afgebakende opdracht: de assistent hoeft niet zelf te kunnen bepalen wat hij verder in huis mag aanpassen.",
        "takeaway": "Voor een bedrijf kan dezelfde aanpak nuttig zijn: laat een assistent bijvoorbeeld in handleidingen zoeken en de bron tonen, of een antwoord voorbereiden dat iemand nakijkt voordat het wordt verstuurd. De waarde zit in de koppeling met je werk, niet in nóg een chatvenster.",
        "steps": [
          "Een vraag begrijpen",
          "De juiste functie kiezen",
          "Een actie uitvoeren of antwoorden"
        ]
      },
      "start": [
        "Wanneer is AI niet nodig?",
        "Als je taak altijd dezelfde regels volgt, is een gewone automatisatie meestal eenvoudiger te controleren. AI is vooral interessant wanneer de invoer varieert, zoals mails, vragen of documenten."
      ]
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
        ]
      ],
      "project": {
        "name": "Jansen Car Detailing",
        "slug": "jansen-car-detailing",
        "label": "Client project · Website",
        "heading": "A website that shows what good detailing looks like",
        "context": "When you are comparing detailing services, you want to understand the treatment and see the expected result without having to send a message or search through social media photos first.",
        "work": "I designed and built a site that gives both services and finished cars a clear place. Customers can look through the options and completed work on their phone, then contact the business directly from the site.",
        "takeaway": "The same structure works for other trades: explain the work, show the result and make the next step clear. For BSMetallic, the emphasis is on photos of finished custom metalwork.",
        "steps": [
          "Compare services",
          "See completed work",
          "Send an enquiry"
        ],
        "secondary": [
          "BSMetallic",
          "bsmetallic"
        ]
      },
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
      "project": {
        "name": "AZ Turnhout",
        "slug": "az-turnhout-tooling",
        "label": "Internship project · Automation",
        "heading": "Moving the pharmacy’s records without re-entering them",
        "context": "During my internship I worked on internal tools for the pharmacy’s compounding logbook. Existing records were stored in FileMaker and had to move to a new application. The migration needed to be repeatable and easy to check.",
        "work": "I built an automated migration that converts a FileMaker export into a consistent format and imports the records into SQL Server. The import can be run again without inserting duplicate records.",
        "takeaway": "You can apply the same principle at a smaller scale. Website enquiries can flow into a customer overview automatically, while missing information is flagged for someone to check rather than guessed.",
        "steps": [
          "Export the records",
          "Convert to a consistent format",
          "Import without duplicates"
        ]
      },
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
      "project": {
        "name": "Aria",
        "slug": "aria",
        "label": "Personal project · AI integration",
        "heading": "A voice assistant that can do more than answer",
        "context": "Aria is my own voice assistant. The idea is to make a request without opening the right app first, and let the assistant work out whether you want an answer or a specific action.",
        "work": "Aria turns speech into text, routes the request to the right function and hands off the action. It uses Home Assistant for lighting, so the task is bounded and does not give the assistant free rein over everything in the house.",
        "takeaway": "For a business, a similar setup could search your manuals and show the source, or prepare a response for review before it is sent. The useful part is what it connects to in your workflow.",
        "steps": [
          "Understand the request",
          "Choose the right function",
          "Run the action or reply"
        ]
      },
      "start": [
        "When is AI not needed?",
        "If the task always follows the same rules, ordinary automation is usually easier to check. AI is most useful when the input varies, as with emails, questions or documents."
      ]
    }
  }
} as const;
