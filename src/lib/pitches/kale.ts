import type { PitchConfig, PitchSlide } from "../pitch-data";

const slides: PitchSlide[] = [
  {
    type: "cover",
    title: "Three interactive prototypes for Kale by Austin Skhosana.",
    titleLines: [
      "Three interactive prototypes",
      "for Kale by Austin Skhosana.",
    ],
    highlightText: "interactive prototypes",
  },
  {
    type: "sectionTitle",
    openingMessage:
      "Hi, I’m Austin Skhosana, a product designer based in Johannesburg.",
    label:
      "I recently applied for the Design Lead role, and I wanted to build three prototypes to showcase some of my product thinking.",
  },
  {
    type: "sectionTitle",
    openingMessage:
      "First up is My First Cookbook. Kids follow a recipe and tap ingredients to find out what each one does.",
    label:
      "Kids can also send the recipe to the grown-up app so their grown-up has it handy when they cook together.",
  },
  {
    type: "prototype",
    label: "My First Cookbook",
    src: "/kale-demo/?view=menu",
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
    label:
      "In My First Fashion Studio, kids sketch a jacket. AI turns their sketch into a realistic preview of how it could look in fabric.",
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
    "Explore My First Cookbook, Everyday Things and My First Fashion Studio by Austin Skhosana.",
  displayDate: "Dec 22, 2026",
  isoDate: "2026-12-22",
  coverAdvanceHint: "Click to explore",
  showSlideControls: true,
  totalSlides: slides.length,
  documentSummary:
    "Follow a recipe, see how everyday objects are made and sketch a jacket.",
  widgets: [
    {
      label: "Designed for",
      title: "Children learning through play",
      mark: "audit",
    },
    {
      label: "Inside the deck",
      title: "Three live prototypes",
      mark: "opportunities",
    },
  ],
  slides,
};
