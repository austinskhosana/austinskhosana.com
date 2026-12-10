import type { AuditPitchContent } from "../pitch-data";

export const relvyAudit: AuditPitchContent = {
  slug: "relvy",
  companyName: "Relvy",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at what Relvy shows up front.",
      finding: {
        label: "Put the investigation in the first screen",
        items: [
          {
            eyebrow: "What works",
            body: "Relvy’s purple accents, terminal and PagerDuty alert give the homepage a recognisable on-call identity. The hero promises a notebook engineers can audit.",
          },
          {
            eyebrow: "What I noticed",
            body: "The quick-start commands come before the checkout alert story. Why Relvy repeats the 70% resolution figure without showing the alert sample or measurement window.",
          },
          {
            eyebrow: "What I’d change",
            body: "Show a notebook finding and its source beside the hero promise. Add the sample and time window wherever the resolution figure appears.",
          },
        ],
      },
    },
    {
      title: "Next, let’s see what an engineer can try.",
      finding: {
        label: "Let engineers inspect one finding",
        items: [
          {
            eyebrow: "What I observed",
            body: "Platform’s checkout-latency notebook shows a query and a finding. Edit query, Re-run and Ask follow-up look actionable but produced no visible response.",
          },
          {
            eyebrow: "What I could see",
            body: "The notebook docs explain how engineers can inspect evidence and steer an investigation. This review covered the public preview and docs.",
          },
          {
            eyebrow: "What I’d change",
            body: "Let visitors open the query behind the checkout finding and see why Relvy flagged it. Mark the other example controls as illustrative.",
          },
        ],
      },
    },
    {
      title: "Now, let’s follow someone who wants to try Relvy.",
      finding: {
        label: "Make the cloud trial path clear",
        items: [
          {
            eyebrow: "What I observed",
            body: "Get Started opens Pricing. It offers a 30-day trial, then the Cloud button asks visitors to book a demo. Docker is a separate way to try Relvy locally.",
          },
          {
            eyebrow: "What I checked",
            body: "The demo form asks for a name and work email before scheduling. Focus stayed on the trigger and Escape left the form open. I stopped before sending details.",
          },
          {
            eyebrow: "What I’d change",
            body: "Explain the demo step beside the trial offer. Move focus into the form, support Escape and measure how many visitors reach scheduling.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s look at what search engines receive.",
      finding: {
        label: "Give key pages their own search metadata",
        items: [
          {
            eyebrow: "What I observed",
            body: "Platform, Runbook Examples and the agent memory article return the homepage title and an empty content container in the initial HTML.",
          },
          {
            eyebrow: "What I checked",
            body: "JavaScript adds page-specific titles, and the docs and article add canonical URLs. The sampled pages share one description. Search visibility is unverified.",
          },
          {
            eyebrow: "What I’d change",
            body: "Serve each page’s title, description, canonical URL and core copy in its first response. Verify the priority URLs in Search Console.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Lead with one investigation",
      body: "Show the checkout notebook and its evidence up front so engineers can see how Relvy reached its finding.",
    },
    {
      title: "Clarify the path to a cloud trial",
      body: "Name the demo step on Pricing and make the form keyboard-friendly so visitors can start a trial.",
    },
    {
      title: "Serve distinct pages to search",
      body: "Render Platform and runbook copy up front so search engines can distinguish the pages.",
    },
  ],
};
