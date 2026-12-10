import type { AuditPitchContent } from "../pitch-data";

export const archiLabsAudit: AuditPitchContent = {
  slug: "archilabs",
  companyName: "ArchiLabs",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at how ArchiLabs introduces itself.",
      finding: {
        label: "Bring real Revit work into the first screen",
        items: [
          {
            eyebrow: "What works",
            body: "The homepage names Revit and AutoCAD up front. The dark canvas, mint accents and isometric data hall give the brand a visual language drawn from CAD.",
          },
          {
            eyebrow: "What I noticed",
            body: "The hero illustrates a workflow. The recorded proof of Desktop turning a PDF into native Revit elements sits several sections down.",
          },
          {
            eyebrow: "What I’d change",
            body: "Keep the data-hall illustration and offer the 50-second Revit recording beside it. Let visitors see what ‘AI teammate’ means in practice.",
          },
        ],
      },
    },
    {
      title: "Now, let’s follow someone who wants to try Desktop.",
      finding: {
        label: "Connect pricing to the first task",
        items: [
          {
            eyebrow: "What I noticed",
            body: "Pricing leads Desktop buyers to a demo form with seven required fields. The site header offers a separate download, and the Desktop page lists Windows and supported Revit versions.",
          },
          {
            eyebrow: "What I’d change",
            body: "Put ‘Download Desktop’, compatibility and one starter task on the pricing card. Keep a sales path for teams that need a walkthrough.",
          },
          {
            eyebrow: "What I could verify",
            body: "The download endpoint didn’t load during review. Installation, first-run success and conversion rates remain unverified.",
          },
        ],
      },
    },
    {
      title: "Let’s see what the public demos tell us about the product.",
      finding: {
        label: "Show how a team reviews the output",
        items: [
          {
            eyebrow: "What works",
            body: "The homepage demo switcher works with Enter. The equipment recording’s notes explain that details missing from the source PDF are approximated.",
          },
          {
            eyebrow: "What I’d change",
            body: "Put a readable input, output and review checklist beside the player. Call out which dimensions a BIM lead should check.",
          },
          {
            eyebrow: "Review limit",
            body: "This is based on the public demo and its controls. I didn’t test the installed agent, model accuracy or the in-product review flow.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s look at how search leads people to ArchiLabs.",
      finding: {
        label: "Give each search page a clear job",
        items: [
          {
            eyebrow: "What works",
            body: "Guides and Data Center Design Automation have their own titles, descriptions and canonicals. The guides cover specific tasks such as a first Revit model edit.",
          },
          {
            eyebrow: "What I noticed",
            body: "The homepage and Desktop page repeat several Revit AI section headings. The Guides hub leads with a broad Desktop link.",
          },
          {
            eyebrow: "What I’d change",
            body: "Give each page a distinct purpose and link task guides to matching demos. Use Search Console to validate which pages earn clicks.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Show PDF to Revit earlier",
      body: "Bring the recorded workflow into the hero so visitors can see the native output before deciding to try Desktop.",
    },
    {
      title: "Clarify the path from pricing",
      body: "Verify the download, then connect the $19 plan to compatibility and a starter task so buyers know how to begin.",
    },
    {
      title: "Connect guides to demos",
      body: "Start with PDF-to-BIM and show what to review so readers can judge the output against their own standards.",
    },
  ],
};
