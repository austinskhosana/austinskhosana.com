import type { AuditPitchContent } from "../pitch-data";

export const collectWiseAudit: AuditPitchContent = {
  slug: "collectwise",
  companyName: "CollectWise",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at how CollectWise tells its story.",
      finding: {
        label: "Put a customer outcome beside the promise",
        items: [
          {
            eyebrow: "What works",
            body: "The navy wordmark and pale blue hero give the homepage a consistent look. The headline clearly names AI for debt collection.",
          },
          {
            eyebrow: "What I noticed",
            body: "The hero promises higher recoveries. Further down, Steve Kusic describes a concrete outcome: reaching accounts his team lacked capacity to work.",
          },
          {
            eyebrow: "What I’d change",
            body: "Bring that customer example into the first screen. Give collection leaders a specific reason to see themselves in the story.",
          },
        ],
      },
    },
    {
      title: "Now, let’s follow a first-time visitor to the demo.",
      finding: {
        label: "Set expectations before the form",
        items: [
          {
            eyebrow: "What I noticed",
            body: "“Book a demo” opens a request form with seven required fields, including phone, monthly account volume and a written message.",
          },
          {
            eyebrow: "What I’d change",
            body: "Use “Request a demo” throughout and say when buyers can expect a reply. Test making the message optional while keeping account volume for routing.",
          },
          {
            eyebrow: "What I’d measure",
            body: "Compare form starts, completed requests and qualified demos. This review stopped at the form, so drop-off and follow-up are unknown.",
          },
        ],
      },
    },
    {
      title: "Next, let’s see what buyers can explore before signing in.",
      finding: {
        label: "Let buyers follow one collection call",
        items: [
          {
            eyebrow: "What I noticed",
            body: "“Explore platform” jumps to Features. The call history illustration shows dispositions. The public preview stops before any call detail or follow-up.",
          },
          {
            eyebrow: "What I could verify",
            body: "Desktop feature controls changed panels without announcing the selected tab. Login reached sign-in, where the public product review ended.",
          },
          {
            eyebrow: "What I’d change",
            body: "Walk buyers through one fictional call, from disposition to follow-up. Use accessible controls that announce which step is active.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s look at how buyers find CollectWise in search.",
      finding: {
        label: "Give buyer searches a clearer landing page",
        items: [
          {
            eyebrow: "What I noticed",
            body: "The homepage description names debt collection. The page title only says CollectWise, and the visible hero headline is marked up as a paragraph.",
          },
          {
            eyebrow: "What I could verify",
            body: "Features and Solutions link to homepage sections. This review could verify those links and the page markup. Search visibility and demand remain unknown.",
          },
          {
            eyebrow: "What I’d change",
            body: "Name the category in the title and use a semantic heading. Use Search Console queries to guide a dedicated AI collection calls page.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Lead with customer proof",
      body: "Put the account-coverage story beside the homepage promise so collection leaders can see what changes for their team.",
    },
    {
      title: "Clarify the demo request",
      body: "Set a reply expectation and test fewer required fields so buyers know what they’re committing to.",
    },
    {
      title: "Show one call workflow",
      body: "Use a fictional call to show the outcome and follow-up so buyers can evaluate the workflow before a sales call.",
    },
  ],
};
