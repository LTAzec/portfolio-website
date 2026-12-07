import { loc, locArr } from "@/lib/i18n";

export interface FocusArea {
  index: string;
  title: string;
  description: string;
}

export const roleChips: string[] = locArr(
  ["Software Developer", "Industrial Automation & AI", "AZEC Digital"],
  ["Softwareontwikkelaar", "Industriële automatisatie & AI", "AZEC Digital"],
);

export const profileParagraphs: string[] = locArr(
  [
    "I’m Yannis Bertels, a software developer based in Turnhout. Through AZEC Digital, I help businesses make everyday work simpler. I build websites you can update yourself and tools that take repetitive tasks off your hands.",
    "I like building software around the way people already work. In my own time, I also experiment with AI, voice controls and tools for climbing and training.",
  ],
  [
    "Ik ben Yannis Bertels, softwareontwikkelaar uit Turnhout. Met AZEC Digital help ik bedrijven om hun werk eenvoudiger te maken. Ik bouw bijvoorbeeld websites waarop je zelf projecten kunt toevoegen, of tools die terugkerend handwerk overnemen.",
    "Ik werk graag aan oplossingen die passen bij hoe mensen hun werk doen, in plaats van andersom. In mijn vrije tijd experimenteer ik ook met AI, spraakbediening en tools voor klimmen en trainen.",
  ],
);

export const focusAreas: FocusArea[] = [
  {
    index: "01",
    title: loc("Internal tools", "Interne tools"),
    description: loc(
      "Tools built around the tasks people do every day.",
      "Tools die aansluiten op het dagelijkse werk van de mensen die ze gebruiken.",
    ),
  },
  {
    index: "02",
    title: loc("Automation", "Automatisatie"),
    description: loc(
      "Reduce repetitive work, such as copying data or preparing the same report every week.",
      "Minder terugkerend werk, zoals gegevens overtypen of elke week hetzelfde rapport maken.",
    ),
  },
  {
    index: "03",
    title: loc("AI integrations", "AI-integraties"),
    description: loc(
      "Add AI to a tool when it makes a specific task easier.",
      "AI toevoegen aan een tool als het een concrete taak makkelijker maakt.",
    ),
  },
  {
    index: "04",
    title: loc("Clear interfaces", "Duidelijke interfaces"),
    description: loc(
      "Clean layouts that make it easy to see what to do next.",
      "Een verzorgde vormgeving waarin je meteen ziet wat je kunt doen.",
    ),
  },
  {
    index: "05",
    title: loc("Climbing & training", "Klimmen en trainen"),
    description: loc(
      "Personal projects inspired by bouldering, training and movement.",
      "Eigen projecten rond boulderen, training en beweging.",
    ),
  },
];
