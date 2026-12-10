import type { AuditPitchContent } from "../pitch-data";

export const afternoonAudit: AuditPitchContent = {
  slug: "afternoon",
  companyName: "Afternoon",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at how Afternoon shows what it does.",
      finding: {
        label: "Show what makes Afternoon fit AI startups",
        items: [
          {
            eyebrow: "Homepage",
            body: "Warm photography and the orange mark feel approachable. The headline speaks to AI founders, while the hero shows a sales-tax dashboard.",
          },
          {
            eyebrow: "Bookkeeping preview",
            body: "The homepage names credit-based pricing and inference costs. The public P&L example shows totals without tracing those costs.",
          },
          {
            eyebrow: "What I’d change",
            body: "Keep the warm visual style. Show how billing credits and inference spend feed into gross margin by product.",
          },
        ],
      },
    },
    {
      title: "Next, let’s see what happens when a founder wants to get started.",
      finding: {
        label: "Make the first step match the offer",
        items: [
          {
            eyebrow: "Pricing and demo",
            body: "Pricing promises a one-month trial. The homepage and Bookkeeping demo links open a form for a free sales-tax consultation.",
          },
          {
            eyebrow: "Homepage form",
            body: "The work-email field’s prompt disappears when typing starts. “Get started” leaves the next step unclear.",
          },
          {
            eyebrow: "What I’d change",
            body: "Name the next step, label the email field, and carry the chosen service into the demo. Track bookings by entry point.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s look at what founders find in search.",
      finding: {
        label: "Connect search to the right service",
        items: [
          {
            eyebrow: "Page titles",
            body: "The homepage and Pricing share a title that omits the homepage’s AI focus and gives Pricing no distinct search title.",
          },
          {
            eyebrow: "AI billing guide",
            body: "The billing platforms guide links to related articles. Its service links appear in a general product grid below the guide.",
          },
          {
            eyebrow: "What I’d change",
            body: "Give each page its own title and link to Bookkeeping where the guide discusses revenue. Check the effect in search and booking data.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Show AI finance in action",
      body: "Trace credits and inference spend to margin so founders can see how it works.",
    },
    {
      title: "Clarify the demo handoff",
      body: "Align trial and demo copy so founders know which service they’re booking.",
    },
    {
      title: "Link guides to Bookkeeping",
      body: "Link the AI billing guide to Bookkeeping so readers can act on what they learn.",
    },
  ],
};
