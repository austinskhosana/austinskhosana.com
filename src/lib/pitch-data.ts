import { afternoonAudit } from "./pitches/afternoon";
import { candleAudit } from "./pitches/candle";
import { archiLabsAudit } from "./pitches/archilabs";
import { collectWiseAudit } from "./pitches/collectwise";
import { healthSparkAudit } from "./pitches/healthspark";
import { futureClinicAudit } from "./pitches/futureclinic";
import { kalePitch } from "./pitches/kale";
import { moonshineAudit } from "./pitches/moonshine";
import { permitPortalAudit } from "./pitches/permitportal";
import { relvyAudit } from "./pitches/relvy";
import { vayaAudit } from "./pitches/vaya";
import { vespperAudit } from "./pitches/vespper";

export interface CoverSlide {
  type: "cover";
  title: string;
  titleLines: [string, string];
  highlightText: string;
}

export interface BlankSlide {
  type: "blank";
  label: string;
}

export interface SectionTitleSlide {
  type: "sectionTitle";
  openingMessage?: string;
  label: string;
}

export interface BrandsSlide {
  type: "brands";
  title: string;
}

export interface ProjectsSlide {
  type: "projects";
  label: string;
}

export interface PrototypeSlide {
  type: "prototype";
  label: string;
  src: string;
}

export interface WorkingSlideItem {
  eyebrow: string;
  body: string;
}

export interface WorkingSlide {
  type: "working";
  label: string;
  items: [WorkingSlideItem, WorkingSlideItem, WorkingSlideItem];
  layout?: "audit";
}

export interface MessagingSlideCard {
  eyebrow: string;
  headline: string;
  bullets: [string, string, string];
}

export interface MessagingSlide {
  type: "messaging";
  label: string;
  title: string;
  cards: [MessagingSlideCard, MessagingSlideCard];
}

export interface StartSlideItem {
  title: string;
  body: string;
}

export interface StartSlide {
  type: "start";
  label: string;
  items: [StartSlideItem, StartSlideItem, StartSlideItem];
}

export interface WhySlideItem {
  icon: "opportunities" | "pricing" | "queue";
  title: string;
  body: string;
}

export interface WhySlide {
  type: "why";
  title: string;
  items: [WhySlideItem, WhySlideItem, WhySlideItem];
}

export interface CaseStudySlideMessage {
  message: string;
  variant: "received" | "sent";
  attribution?: string;
  href?: string;
}

export interface CaseStudySlide {
  type: "caseStudy";
  label: string;
  messages: CaseStudySlideMessage[];
}

export interface ClosingSlide {
  type: "closing";
  label: string;
  title: string;
  body: string;
}

export type PitchSlide =
  | CoverSlide
  | BlankSlide
  | SectionTitleSlide
  | BrandsSlide
  | ProjectsSlide
  | PrototypeSlide
  | WorkingSlide
  | MessagingSlide
  | StartSlide
  | WhySlide
  | CaseStudySlide
  | ClosingSlide;

export interface PitchWidget {
  label: string;
  title: string;
  mark: "audit" | "opportunities";
}

export interface PitchConfig {
  slug: string;
  companyName: string;
  documentTitle: string;
  pageTitle: string;
  metaDescription: string;
  displayDate: string;
  isoDate: string;
  coverAdvanceHint?: string;
  showSlideControls?: boolean;
  totalSlides: number;
  documentSummary: string;
  widgets: PitchWidget[];
  slides: PitchSlide[];
}

export type AuditPitchContent = Pick<
  PitchConfig,
  "slug" | "companyName" | "displayDate" | "isoDate" | "coverAdvanceHint"
> & {
  sections: {
    title: string;
    finding: Omit<WorkingSlide, "type" | "layout">;
  }[];
  startingPoints: StartSlide["items"];
};

const introduction: BlankSlide = { type: "blank", label: "Slide 2" };

const selectedWorkSlides: [SectionTitleSlide, ProjectsSlide] = [
  { type: "sectionTitle", label: "have a look at some of my work" },
  { type: "projects", label: "Selected work" },
];

const results: WhySlide = {
  type: "why",
  title: "Here are some results",
  items: [
    {
      icon: "opportunities",
      title: "4x more leads",
      body: "From testing and improving web pages at Eventagrate.",
    },
    {
      icon: "pricing",
      title: "Record subscriptions",
      body: "Led UI/UX on The Spectator’s redesign, its highest subscriber level in 198 years.",
    },
    {
      icon: "queue",
      title: "Design to code",
      body: "I design in Figma and build in React, so ideas ship faster.",
    },
  ],
};

const spectatorCaseStudy: CaseStudySlide = {
  type: "caseStudy",
  label: "The Spectator case study",
  messages: [
    {
      message: "At CoEditor, I led UI/UX design for The Spectator’s website redesign.",
      variant: "sent",
    },
    {
      message: "That included the subscription experience readers use.",
      variant: "sent",
    },
    {
      message: "I also led the CRM product used to manage those subscriptions.",
      variant: "sent",
    },
    {
      message: "From talking to customers through to ready-to-build prototypes.",
      variant: "sent",
    },
    {
      message: "“From the moment our subscriptions platform was launched, the trajectories of all our publications turned around.”",
      attribution: "Freddie Sayers, CEO and Publisher of The Spectator",
      variant: "received",
    },
    {
      message: "Read the article ↗",
      href: "https://spectator.com/article/the-spectators-record-subscriber-numbers",
      variant: "sent",
    },
  ],
};

function closingSlide(companyName: string): ClosingSlide {
  return {
    type: "closing",
    label: "Let’s build together",
    title: "Let’s build together.",
    body: `An ongoing monthly partnership across brand, web and growth, starting with ${companyName}’s homepage. Product design support can follow a strategy call.`,
  };
}

const nuancedPitch: PitchConfig = {
    slug: "nuanced",
    companyName: "Nuanced",
    documentTitle: "Nuanced brand and digital audit",
    pageTitle: "Nuanced Brand and Digital Audit",
    metaDescription:
      "A tailored brand and digital audit for Nuanced by Austin Skhosana.",
    displayDate: "Nov 22, 2026",
    isoDate: "2026-11-22",
    totalSlides: 10,
    documentSummary:
      "A structured review of Nuanced’s brand, website and digital experience.",
    widgets: [
      {
        label: "Audit focus",
        title: "Brand, website and digital experience",
        mark: "audit",
      },
      {
        label: "Inside the deck",
        title: "Findings, opportunities and recommendations",
        mark: "opportunities",
      },
    ],
    slides: [
      {
        type: "cover",
        title: "A brand and digital audit for Nuanced by Austin Skhosana.",
        titleLines: [
          "A brand and digital audit for",
          "Nuanced by Austin Skhosana.",
        ],
        highlightText: "brand and digital audit",
      },
      introduction,
      {
        type: "working",
        label: "What’s already working",
        items: [
          {
            eyebrow: "A voice people remember",
            body: 'Ayman’s posts make a clear case: “Docs, not chat threads” and “Writing is thinking.” Few tools in this space have a point of view this strong.',
          },
          {
            eyebrow: "It shows, not tells",
            body: "A 67-second launch film split into chapters, plus three try-it examples: Comment, Explore, Build.",
          },
          {
            eyebrow: "Honest, frequent updates",
            body: "Ten releases between 14 and 17 November, each written in plain English about what changed for the person using it.",
          },
        ],
      },
      {
        type: "messaging",
        label: "Brand messaging",
        title: "Lead with what Canvas does. Let the feeling follow.",
        cards: [
          {
            eyebrow: "Today’s headline",
            headline: "“Get Your Mind Back”",
            bullets: [
              "Names a feeling, not the product",
              "“Document editor for building software” sits only in the tab title",
              "Never says it’s for engineers using agents",
            ],
          },
          {
            eyebrow: "A clearer rewrite",
            headline: "“Write the plan. Agents comment. Then they build it.”",
            bullets: [
              "Subline: a document editor for building software with agents",
              "Keep “Get your mind back” as the closing line",
              "Name who it’s for in the first screen",
            ],
          },
        ],
      },
      {
        type: "start",
        label: "Where I’d start",
        items: [
          {
            title: "Rewrite the first screen",
            body: "A new headline, a still of the app, and a clear explanation of who it’s for.",
          },
          {
            title: "Build ‘Get started’",
            body: "Show what people need, how to install it, and what it costs.",
          },
          {
            title: "Bring updates home",
            body: "Create a ‘What’s new’ page and an email for people who download.",
          },
        ],
      },
      ...selectedWorkSlides,
      { ...results, title: "Why work with me" },
      spectatorCaseStudy,
      closingSlide("Nuanced"),
    ],
};

export function createAuditPitch({
  slug,
  companyName,
  displayDate,
  isoDate,
  coverAdvanceHint,
  sections,
  startingPoints,
}: AuditPitchContent): PitchConfig {
  const slides: PitchSlide[] = [
    {
      type: "cover",
      title: `A brand and digital audit for ${companyName} by Austin Skhosana.`,
      titleLines: ["A brand and digital audit for", `${companyName} by Austin Skhosana.`],
      highlightText: "brand and digital audit",
    },
    introduction,
    ...sections.flatMap<PitchSlide>(({ title, finding }) => [
      { type: "sectionTitle", label: title },
      { type: "working", layout: "audit", ...finding },
    ]),
    { type: "start", label: "Where we’d start", items: startingPoints },
    { type: "sectionTitle", label: "Okay, why should you work with me?" },
    { type: "brands", title: "Brands I’ve worked with" },
    ...selectedWorkSlides,
    results,
    spectatorCaseStudy,
    closingSlide(companyName),
  ];

  return {
    slug,
    companyName,
    documentTitle: `${companyName} brand and digital audit`,
    pageTitle: `${companyName} Brand and Digital Audit`,
    metaDescription: `A tailored brand and digital audit for ${companyName} by Austin Skhosana.`,
    displayDate,
    isoDate,
    coverAdvanceHint,
    totalSlides: slides.length,
    documentSummary: `A structured review of ${companyName}’s brand, website and digital experience.`,
    widgets: nuancedPitch.widgets,
    slides,
  };
}

export const pitchClients: Record<string, PitchConfig> = {
  kale: kalePitch,
  nuanced: nuancedPitch,
  archilabs: createAuditPitch(archiLabsAudit),
  afternoon: createAuditPitch(afternoonAudit),
  candle: createAuditPitch(candleAudit),
  collectwise: createAuditPitch(collectWiseAudit),
  healthspark: createAuditPitch(healthSparkAudit),
  futureclinic: createAuditPitch(futureClinicAudit),
  moonshine: createAuditPitch(moonshineAudit),
  permitportal: createAuditPitch(permitPortalAudit),
  relvy: createAuditPitch(relvyAudit),
  vaya: createAuditPitch(vayaAudit),
  vespper: createAuditPitch(vespperAudit),
};

export function getPitchConfig(slug: string): PitchConfig | undefined {
  return pitchClients[slug];
}

export function getAllPitchSlugs(): string[] {
  return Object.keys(pitchClients);
}
