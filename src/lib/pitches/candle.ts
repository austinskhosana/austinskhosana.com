import type { AuditPitchContent } from "../pitch-data";

export const candleAudit: AuditPitchContent = {
  slug: "candle",
  companyName: "Candle",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at how Candle introduces itself.",
      finding: {
        label: "Show the daily ritual sooner",
        items: [
          {
            eyebrow: "What works",
            body: "Serif type and a couple dancing in a kitchen make the homepage feel like the home Candle promises.",
          },
          {
            eyebrow: "What I noticed",
            body: "The hero goes from a broad relationship promise to Get the app. The feature cards explain daily questions and games after the testimonials.",
          },
          {
            eyebrow: "What I’d change",
            body: "Keep the warmth and put one daily question beside Get the app. Show how each partner answers and what they see together.",
          },
        ],
      },
    },
    {
      title: "Now, let’s follow someone from the homepage to their first game.",
      finding: {
        label: "Make the first step clear",
        items: [
          {
            eyebrow: "What I noticed",
            body: "On desktop, Get the app opened the iOS listing. The homepage offers both stores near the bottom.",
          },
          {
            eyebrow: "What I’d change",
            body: "Offer both stores at the main desktop button. Explain how to invite a partner and when you can start playing.",
          },
          {
            eyebrow: "What I could verify",
            body: "The public listings describe daily prompts and shared answers. In-app setup, pairing and the first game were outside this review.",
          },
        ],
      },
    },
    {
      title: "Next, let’s try getting around Candle with a keyboard.",
      finding: {
        label: "Keep keyboard focus visible",
        items: [
          {
            eyebrow: "What I noticed",
            body: "On the homepage, Tab from the closed menu button lands on an invisible Home link. The other hidden links still have tab stops.",
          },
          {
            eyebrow: "Why it matters",
            body: "Keyboard visitors can lose track of focus before they reach the visible Get the app button.",
          },
          {
            eyebrow: "What I’d change",
            body: "Skip hidden links in the tab order. Show focus when the menu opens and return it to the menu button when it closes.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s see where Candle’s search visitors can go next.",
      finding: {
        label: "Connect search guides to the app",
        items: [
          {
            eyebrow: "What works",
            body: "Search surfaces Candle’s guides on long-distance date ideas and couples’ questions. The homepage has a descriptive title and description.",
          },
          {
            eyebrow: "What I’d change",
            body: "In the guide to feeling closer at a distance, put one example question and the store choices beside the daily prompts section.",
          },
          {
            eyebrow: "What I’d measure",
            body: "Track search visits and store clicks from that guide. The review had no access to Search Console, install or paired activation data.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Show one daily question",
      body: "Bring the ritual into the hero so visitors can picture what they’ll do together.",
    },
    {
      title: "Fix the route to install",
      body: "Keep focus visible and put both store choices at the primary action so visitors can reach the right store.",
    },
    {
      title: "Start with one search guide",
      body: "Give long-distance readers a next step tied to daily prompts and measure how often they choose a store.",
    },
  ],
};
