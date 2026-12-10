import type { AuditPitchContent } from "../pitch-data";

export const healthSparkAudit: AuditPitchContent = {
  slug: "healthspark",
  companyName: "HealthSpark",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at what HealthSpark promises practices.",
      finding: {
        label: "Show both ways to bill",
        items: [
          {
            eyebrow: "What works",
            body: "The homepage pairs a therapist in her treatment room with payer logos and quotes from PTs. It feels grounded in the work of running a practice.",
          },
          {
            eyebrow: "What I noticed",
            body: "The homepage explains joining HealthSpark’s network. The In-Network Practices page explains a second option: keeping your own payer contracts.",
          },
          {
            eyebrow: "What I’d change",
            body: "Give each option a clear place on the homepage, with a plain-language explanation of who holds the contracts and who handles billing.",
          },
        ],
      },
    },
    {
      title: "Now, let’s follow a provider from the homepage to the application.",
      finding: {
        label: "Set expectations before the form",
        items: [
          {
            eyebrow: "What I noticed",
            body: "The homepage and In-Network Practices page both send ‘Join as a provider’ to the same questionnaire. It opens at step 1 of 13 and estimates two minutes.",
          },
          {
            eyebrow: "What I’d change",
            body: "Carry the practice’s chosen billing route into the form and say what happens after they submit. Track starts and completions for each route.",
          },
          {
            eyebrow: "Review limit",
            body: "The public entry screen was reviewable. Completion times, drop-off, and the follow-up process need form and analytics data.",
          },
        ],
      },
    },
    {
      title: "Next, let’s see what the site shows about the product.",
      finding: {
        label: "Walk visitors through one claim",
        items: [
          {
            eyebrow: "What I noticed",
            body: "The Billing product page opens with a sample schedule and task list. The claim and appeal examples appear further down the page.",
          },
          {
            eyebrow: "What I’d change",
            body: "Lead with one sample visit from signed note to payment. Label it as a demo and keep its headings subordinate to the page’s billing headline.",
          },
          {
            eyebrow: "Review limit",
            body: "The public preview exposes its own dashboard heading alongside the page headline. The signed-in workflow was outside this review.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s look at which pages people can find in search.",
      finding: {
        label: "Give each billing page a clear job",
        items: [
          {
            eyebrow: "What I noticed",
            body: "The Product menu and Billing footer each use ‘In-network billing’ for different pages. One describes the feature, the other speaks to clinics with contracts.",
          },
          {
            eyebrow: "What I’d change",
            body: "Use distinct link labels and cross-link the billing overview and clinic page. Give each title and opening paragraph a clear purpose.",
          },
          {
            eyebrow: "Review limit",
            body: "This finding concerns page titles, copy, and internal links. Search Console is needed to see what queries each page attracts.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Show who holds the contracts",
      body: "Put both billing options on the homepage so practices can choose based on the payer contracts they already have.",
    },
    {
      title: "Carry the choice into intake",
      body: "Confirm the chosen route and explain the follow-up so practices know what they’re applying for before they start.",
    },
    {
      title: "Show one claim end to end",
      body: "Follow a signed note through billing and payment so PTs can see where their work ends and HealthSpark’s begins.",
    },
  ],
};
