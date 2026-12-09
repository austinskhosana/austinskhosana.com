import type { AuditPitchContent } from "../pitch-data";

export const vespperAudit: AuditPitchContent = {
  slug: "vespper",
  companyName: "Vespper",
  displayDate: "Dec 9, 2026",
  isoDate: "2026-12-09",
  sections: [
    {
      title: "Great product. The website doesn’t sell it yet. Let’s start with web design.",
      finding: {
        label: "The homepage talks to engineers only.",
        items: [
          {
            eyebrow: "What’s already working",
            body: "The FAQ is honest about the product’s limits. A free plan, sample code and 11 how-to guides give developers a way to try it.",
          },
          {
            eyebrow: "What I saw",
            body: "Code fills much of the first screen. Two sections repeat the speed and cost claims before visitors reach the editor examples.",
          },
          {
            eyebrow: "What I’d do",
            body: "Lead with what the product does. Show a before-and-after Word document so people can see the edit, then give developers the code.",
          },
        ],
      },
    },
    {
      title: "Next, let’s look at the path a buyer takes through the site.",
      finding: {
        label: "Buyers need a clear path to follow.",
        items: [
          {
            eyebrow: "Customer proof",
            body: "The homepage logo row shows where the team has worked. Put a customer story near the top so buyers can see who uses Vespper and why.",
          },
          {
            eyebrow: "Use-case pages",
            body: "Guides shows a contract redline. Give each priority team a page with an example of how Vespper fits into its work.",
          },
          {
            eyebrow: "Pricing buttons",
            body: "The Starter plan button says “Get Pro” and opens Sign in. Match the button to the plan name and tell buyers what happens next.",
          },
        ],
      },
    },
    {
      title: "Now, let’s see how people find Vespper’s best pages.",
      finding: {
        label: "The best pages are hard to find.",
        items: [
          {
            eyebrow: "Guides",
            body: "The homepage links to Guides in the footer. Move Guides into the main menu so people can find those answers sooner.",
          },
          {
            eyebrow: "Comparisons",
            body: "The Anthropic comparison is linked below the benchmark charts. Give comparisons a visible home and add more where buyers have questions.",
          },
          {
            eyebrow: "Homepage title",
            body: "The tab title calls it a DOCX MCP server. The headline says agents edit Word documents. Use the same plain language in both.",
          },
        ],
      },
    },
    {
      title: "Let’s look at what makes Vespper recognisable.",
      finding: {
        label: "Good foundations. Generic images.",
        items: [
          {
            eyebrow: "What I’d keep",
            body: "The strong orange and clean type already give the homepage a clear identity. Keep both.",
          },
          {
            eyebrow: "What I saw",
            body: "The featured Blog image is a wireframe brain. It could belong to any AI company.",
          },
          {
            eyebrow: "What I’d do",
            body: "Use real Word edits and product screens in the Blog. Create simple post templates so people recognise a Vespper release at a glance.",
          },
        ],
      },
    },
    {
      title: "Here’s how I’d explain Vespper in plain words.",
      finding: {
        label: "Also say it in plain words.",
        items: [
          {
            eyebrow: "On the homepage today",
            body: "The headline says agents edit Word documents accurately and efficiently. The detail about tracked changes comes later, in the FAQ.",
          },
          {
            eyebrow: "Suggested",
            body: "AI edits your Word documents. You see every change.",
          },
          {
            eyebrow: "Why it matters",
            body: "Buyers can understand the benefit in seconds. Keep the technical language nearby for developers who want to see how it works.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s look at how Vespper shares what it ships.",
      finding: {
        label: "They ship fast but launch quietly.",
        items: [
          {
            eyebrow: "What I saw",
            body: "The Blog announced sessions, SDKs and suggestion mode in separate posts over less than two weeks. This review covers the public site.",
          },
          {
            eyebrow: "For every release",
            body: "Put together a simple launch kit with a product visual and graphics for LinkedIn and X.",
          },
          {
            eyebrow: "Every month",
            body: "Publish a useful guide and link back to the releases it uses. Give each update a way to keep bringing people to the site.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Redesign the homepage",
      body: "Use a clear headline, real product visuals and customer proof so buyers see what Vespper does and who uses it.",
    },
    {
      title: "Add use-case pages",
      body: "Give each priority team a page so buyers can see how Vespper fits their work.",
    },
    {
      title: "Set up a monthly content rhythm",
      body: "Use launch graphics, guides and comparison pages to help more people discover what Vespper ships.",
    },
  ],
};
