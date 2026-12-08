import type { AuditPitchContent } from "../pitch-data";

// Homepage and public demo entry screens: https://chicory.so/
// Product scope: https://chicory.so/terms
// Referral path: https://www.ycombinator.com/companies/moonshine → https://www.usemoonshine.com/
// Integration enquiry: https://chicory.so/integrations → https://chicory.so/contact?integrations=Ashby
const sections: AuditPitchContent["sections"] = [
  {
    title: "First, let’s make it easier to see where Chicory fits.",
    finding: {
      label: "Show where Chicory fits",
      items: [
        {
          eyebrow: "Move the explanation up",
          body: "The homepage names hiring and workforce decisions, then leads with regulation. Buyers have to scroll to see what Chicory actually does.",
        },
        {
          eyebrow: "Say who does what",
          body: "Let’s use the copy under the headline to clarify who does what: the team makes the decision, and Chicory records it, helps explain it to the person affected, and manages review requests.",
        },
        {
          eyebrow: "Give referrals a way in",
          body: "YC links to Moonshine’s wordmark page. If that page is meant to stay minimal, a single ‘Explore Chicory’ link would be enough.",
        },
      ],
    },
  },
  {
    title: "Next, let’s follow the demos as a buyer.",
    finding: {
      label: "Connect the two demos",
      items: [
        {
          eyebrow: "Make the demos easy to spot",
          body: "The previews look like static screenshots, and the links to try them get lost in the text. Give each demo a clearly labelled button next to its preview.",
        },
        {
          eyebrow: "Tell buyers what to expect",
          body: "The candidate demo opens with an identity check. The reviewer demo asks for camera and microphone setup. Flag those steps before people open the demos.",
        },
        {
          eyebrow: "Follow one sample case",
          body: "Use one fictional case in both demos so buyers can see the whole process: the notice the candidate receives, how they ask for a review, and what the reviewer records.",
        },
      ],
    },
  },
  {
    title: "Finally, what happens when someone wants to talk?",
    finding: {
      label: "Make the next step clear",
      items: [
        {
          eyebrow: "Clarify what ‘Get started’ opens",
          body: "‘Get started’ opens an enquiry form. Make that clear before buyers click so they know they’re contacting Chicory, not setting up the integration.",
        },
        {
          eyebrow: "Explain the connection",
          body: "A short example on the integration listing could show buyers how Chicory would work alongside the tools they already use.",
        },
        {
          eyebrow: "Say what happens next",
          body: "The form doesn’t say what happens after buyers hit ‘Send’. A short note could explain what to expect and what’s useful to share upfront.",
        },
      ],
    },
  },
];

export const moonshineAudit: AuditPitchContent = {
  slug: "moonshine",
  companyName: "Chicory",
  displayDate: "Dec 8, 2026",
  isoDate: "2026-12-08",
  sections,
  startingPoints: [
    {
      title: "Clarify the first screen",
      body: "Explain Chicory’s role under the headline and give buyers a direct link to a sample case.",
    },
    {
      title: "Connect one sample case",
      body: "Show both sides of one fictional hiring decision, from the first notice to the review record.",
    },
    {
      title: "Make the demos easy to try",
      body: "Put a clearly labelled button next to each preview so buyers know it’s an interactive demo and how to start it.",
    },
  ],
};
