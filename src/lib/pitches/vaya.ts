import type { AuditPitchContent } from "../pitch-data";

// Evidence and review limits are recorded in docs/vaya-audit-notes.md.
const sections: AuditPitchContent["sections"] = [
  {
    title: "First, let’s look at what someone sees on their first visit.",
    finding: {
      label: "Show how Vaya works before the download",
      items: [
        { eyebrow: "What works", body: "The homepage pairs a short headline and App Store button with a preview of the Friends feed." },
        { eyebrow: "Where it stalls", body: "The page goes straight from the preview to the footer. Downloading is a big ask when visitors have seen one screen of the app." },
        { eyebrow: "What I’d change first", body: "Keep the App Store button and add “See how it works.” Show how you can save a friend’s recommendation and add it to a shared trip." },
      ],
    },
  },
  {
    title: "Next, let’s talk about what Vaya promises.",
    finding: {
      label: "Give visitors a reason to rank and share",
      items: [
        { eyebrow: "What works", body: "“Rank, log, and share places” tells visitors what they can do in Vaya in one short line." },
        { eyebrow: "What’s missing", body: "The homepage leaves the payoff implicit. Your visits become a record worth keeping, and your friends’ picks help you decide where to go next." },
        { eyebrow: "Copy to test", body: "“Remember where you’ve been. Find your next favourite through friends.” Use the existing line to explain how." },
      ],
    },
  },
  {
    title: "Now, let’s see how Vaya’s brand could extend to social.",
    finding: {
      label: "Give Vaya a recognisable look on social",
      items: [
        { eyebrow: "What works", body: "The teal wordmark and candid place photography in the homepage preview give Vaya a visual starting point." },
        { eyebrow: "What’s missing", body: "The Instagram link sits on the Support page. The homepage could give curious visitors a way to follow Vaya before they install." },
        { eyebrow: "What I’d change first", body: "Define type, colour and photo rules for place picks and rankings. Link to Vaya’s socials from the site and to the full guides from posts." },
      ],
    },
  },
  {
    title: "Finally, let’s talk about how people could find Vaya through search.",
    finding: {
      label: "Build a blog people can find through search",
      items: [
        { eyebrow: "What’s there today", body: "The homepage introduces Vaya and links to support and legal pages. There’s no blog linked from the homepage." },
        { eyebrow: "What to publish first", body: "Start with guides on organising saved places and planning trips with friends. Validate search demand and track organic visits." },
        { eyebrow: "What to build once", body: "Create a reusable article template with clear headings, related guides and a social preview for each post. Link the blog from the homepage." },
      ],
    },
  },
];

export const vayaAudit: AuditPitchContent = {
  slug: "vaya",
  companyName: "Vaya",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  coverAdvanceHint: "Click or tap anywhere to advance",
  sections,
  startingPoints: [
    { title: "Extend the identity to social", body: "Create reusable templates for place picks and rankings so Vaya is recognisable across the site and social feeds." },
    { title: "Tell more of the story on the site", body: "Show how a friend’s recommendation becomes a plan, and link to Vaya’s socials for visitors who want to keep exploring." },
    { title: "Launch a blog for organic growth", body: "Publish guides on saved places and group trips so people can discover Vaya while searching for help planning." },
  ],
};
