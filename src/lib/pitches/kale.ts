import type { PitchConfig, PitchSlide } from "../pitch-data";

const slides: PitchSlide[] = [
  {
    type: "cover",
    title: "Four interactive prototypes for Kale by Austin Skhosana.",
    titleLines: [
      "Four interactive prototypes",
      "for Kale by Austin Skhosana.",
    ],
    highlightText: "interactive prototypes",
  },
  {
    type: "sectionTitle",
    openingMessage:
      "Hi, I’m Austin Skhosana, a product designer based in Johannesburg.",
    label:
      "I recently applied for the Design Lead role, and I wanted to build four prototypes to showcase some of my product thinking.",
  },
  {
    type: "sectionTitle",
    openingMessage:
      "First up is My First Cookbook. Kids follow a recipe and tap ingredients to find out what each one does.",
    label:
      "Kids can also send the recipe to the grownup app so their grownup has it handy when they cook together.",
  },
  {
    type: "prototype",
    label: "My First Cookbook",
    src: "/kale-demo/?view=menu",
  },
  {
    type: "sectionTitle",
    openingMessage:
      "In My First Game Studio, kids tell Kale what they want to play, and AI turns it into a game.",
    label:
      "They draw the hero with Kale’s pen, keep talking to change the game, then save it when it’s done.",
  },
  {
    type: "prototype",
    label: "My First Game Studio",
    src: "/kale-demo/my-first-game-studio/",
  },
  {
    type: "sectionTitle",
    label:
      "What makes a pencil write? In Everyday Things, kids pick a familiar object and see how it’s made.",
  },
  {
    type: "prototype",
    label: "Everyday Things",
    src: "/kale-demo/everyday-things/?view=menu",
  },
  {
    type: "sectionTitle",
    openingMessage:
      "In My First Fashion Studio, kids sketch a jacket. AI turns their sketch into a realistic preview of how it could look in fabric.",
    label:
      "Then they tell Kale their size or measurements, and the jacket becomes a tech pack made for them.",
  },
  {
    type: "prototype",
    label: "My First Fashion Studio",
    src: "/kale-demo/my-first-fashion-studio/",
  },
  {
    type: "sectionTitle",
    label: "Here’s a look at some of my other work.",
  },
  {
    type: "projects",
    label: "Selected work",
  },
  {
    type: "sectionTitle",
    label: "Thanks for your time! I’d love to hear what you think.",
  },
];

export const kalePitch: PitchConfig = {
  slug: "kale",
  companyName: "Kale",
  documentTitle: "Kale interactive prototypes",
  pageTitle: "Kale Interactive Prototypes",
  metaDescription:
    "Explore My First Cookbook, My First Game Studio, Everyday Things and My First Fashion Studio by Austin Skhosana.",
  displayDate: "Dec 22, 2026",
  isoDate: "2026-12-22",
  coverAdvanceHint: "Click to explore",
  folderLabels: [
    "Web design",
    "UX design",
    "Motion",
    "Brand identity",
    "Brand messaging",
    "Illustration",
    "Product design",
    "Front-end development",
  ],
  showSlideControls: true,
  totalSlides: slides.length,
  documentSummary:
    "Follow a recipe, make a game, see how everyday objects are made and sketch a jacket.",
  widgets: [
    {
      label: "Designed for",
      title: "Children learning through play",
      mark: "audit",
    },
    {
      label: "Inside the deck",
      title: "Four live prototypes",
      mark: "opportunities",
    },
  ],
  slides,
};
