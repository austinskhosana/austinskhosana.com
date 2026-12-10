import type { AuditPitchContent } from "../pitch-data";

export const permitPortalAudit: AuditPitchContent = {
  slug: "permitportal",
  companyName: "PermitPortal",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at how PermitPortal tells its story.",
      finding: {
        label: "Lead with the risk to the schedule",
        items: [
          {
            eyebrow: "What works",
            body: "Satellite imagery and an overnight monitoring brief give the homepage a visual identity rooted in land development.",
          },
          {
            eyebrow: "What I noticed",
            body: "The hero leads with applied AI. The sample beside it shows the concrete value: a water agreement slipping by 10 weeks.",
          },
          {
            eyebrow: "What I’d change",
            body: "Lead with the risk to the groundbreaking date. Credit the analyst review that turns a flagged event into a recommended next step.",
          },
        ],
      },
    },
    {
      title: "Now, let’s see what happens on a first visit.",
      finding: {
        label: "Give new visitors a clear next step",
        items: [
          {
            eyebrow: "What I noticed",
            body: "“Start an analyst session” opens sign-in. “Book a demo” goes to Calendly. The offer to bring one site appears near the footer.",
          },
          {
            eyebrow: "What I’d change",
            body: "Put the one-site offer beside the demo button. Tell visitors they’ll see which approvals and dates could be at risk.",
          },
          {
            eyebrow: "What I’d measure",
            body: "Track completed bookings from the homepage to Calendly. This review could verify the destination only.",
          },
        ],
      },
    },
    {
      title: "Next, let’s see how much of the product a visitor can try.",
      finding: {
        label: "Make one analyst answer explorable",
        items: [
          {
            eyebrow: "What works",
            body: "The homepage portfolio shows how an ordinance could move groundbreaking from March to June. It names the records behind the answer.",
          },
          {
            eyebrow: "What I could verify",
            body: "The analyst’s sources are static labels, and the coverage map offers country details on hover. The signed-in workflow was outside this review.",
          },
          {
            eyebrow: "What I’d change",
            body: "Let visitors open a sample source and trace it to the delay. Give the map’s country details a touch and keyboard path.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s look at how teams find PermitPortal in search.",
      finding: {
        label: "Connect search pages to buyer workflows",
        items: [
          {
            eyebrow: "What works",
            body: "Approval Paths and Site Selection have their own titles and sitemap entries. The homepage has a descriptive title and meta description.",
          },
          {
            eyebrow: "What I noticed",
            body: "The homepage’s main product links jump within the page. Solutions, which separates site selection from permit management, is linked from the footer.",
          },
          {
            eyebrow: "What I’d change",
            body: "Link both buyer workflows from relevant homepage sections. Use Search Console to check which pages earn impressions and clicks.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Lead with one site",
      body: "Pair the schedule-risk promise with the one-site demo so buyers know what to bring and what they’ll learn.",
    },
    {
      title: "Show how a date moves",
      body: "Open one sample record behind an analyst answer so buyers can trace a delay before signing in.",
    },
    {
      title: "Link the buyer workflows",
      body: "Connect site selection and permit management to their reference pages so search visitors can find their next step.",
    },
  ],
};
