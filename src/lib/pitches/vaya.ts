import type { AuditPitchContent } from "../pitch-data";

// Evidence and review limits are recorded in docs/vaya-audit-notes.md.
const sections: AuditPitchContent["sections"] = [
  {
    title: "First, let’s take a look at Vaya’s web design.",
    finding: {
      label: "Turn the landing page into a product preview",
      items: [
        { eyebrow: "What works", body: "The homepage pairs a short headline and App Store button with a preview of the Friends feed." },
        { eyebrow: "Where it stalls", body: "The page goes from that first screen straight to the footer. The feed is the only example of Vaya in use." },
        { eyebrow: "What I’d change first", body: "Build below the hero. Show what a friend’s recommendation looks like, then how it becomes part of your plans." },
      ],
    },
  },
  {
    title: "Next, let’s talk about UX design and the first visit.",
    finding: {
      label: "Give curious visitors a way to explore",
      items: [
        { eyebrow: "What works", body: "The App Store button sits directly below the headline, giving visitors who are ready to install a clear next step." },
        { eyebrow: "Where it stalls", body: "Visitors who want to understand Vaya first have one feed screenshot to go on and no walkthrough to explore." },
        { eyebrow: "What I’d change first", body: "Keep the download button prominent and add a “See how it works” link to a short example further down the page." },
      ],
    },
  },
  {
    title: "Then, let’s look at search engine optimisation.",
    finding: {
      label: "Build a blog around what people search for",
      items: [
        { eyebrow: "What’s there today", body: "The homepage introduces Vaya and links to support and legal pages. There’s no blog linked from the homepage." },
        { eyebrow: "What’s missing", body: "People searching for help organising saved places or planning a group trip have no guide to discover through the pages reviewed." },
        { eyebrow: "What I’d change first", body: "Launch a blog with guides on organising saved places and planning with friends. Link it from the homepage and track organic visits." },
      ],
    },
  },
  {
    title: "Now, let’s look at Vaya’s brand identity.",
    finding: {
      label: "Build a visual identity that extends to social",
      items: [
        { eyebrow: "What works", body: "The teal wordmark and candid place photography give the homepage and Friends feed a shared visual starting point." },
        { eyebrow: "What’s missing", body: "The homepage shows those elements in one setting. Vaya has room to make its guides and social posts feel just as recognisable." },
        { eyebrow: "What I’d change first", body: "Define how Vaya uses type, colour and photography, then turn those rules into templates for place rundowns, rankings and trip guides." },
      ],
    },
  },
  {
    title: "From there, let’s talk about brand messaging.",
    finding: {
      label: "Say why Vaya is better than a saved folder",
      items: [
        { eyebrow: "What works", body: "“Rank, log, and share places” names three distinctive behaviours and gives the product a sharper point of view than generic travel inspiration." },
        { eyebrow: "Where it stalls", body: "The homepage does not explain the payoff: how Vaya turns scattered inspiration into decisions, shared taste, or a trip people can actually use." },
        { eyebrow: "Headline to test", body: "“Turn travel inspiration into places you’ll actually go.” Support it with the ranking, logging, and collaborative-trip proof points." },
      ],
    },
  },
  {
    title: "Let’s talk about growth and giving visitors a next step.",
    finding: {
      label: "Give people a reason to stay in touch",
      items: [
        { eyebrow: "What’s there today", body: "The homepage offers the App Store button. Vaya’s Instagram contact sits on the Support page." },
        { eyebrow: "The first-visit ask", body: "Downloading an app is a big ask on a first visit. Following Vaya or reading a guide gives curious visitors an easier way in." },
        { eyebrow: "What I’d change first", body: "Link Vaya’s social channels from the site and publish recurring place picks and rankings. Send readers back to the full guides." },
      ],
    },
  },
  {
    title: "Now, let’s take a closer look at the product design.",
    finding: {
      label: "Show the moment Vaya earns a place in a trip",
      items: [
        { eyebrow: "What the public pages promise", body: "The Terms describe discovery, place identification, saved places, collaborative trips, and selected deals as the core product territory." },
        { eyebrow: "What’s not visible here", body: "The marketing site does not show the ranking interaction, the path from a post to a place, or how collaborators make a decision together." },
        { eyebrow: "What I’d change first", body: "Show one complete example on the homepage. Find a place, rank it, add it to a trip, and invite a friend." },
      ],
    },
  },
  {
    title: "And last but not least, let’s talk about front-end development.",
    finding: {
      label: "Make new content easy to publish and share",
      items: [
        { eyebrow: "What’s there today", body: "The homepage centres on a small set of elements: a headline, product image, App Store button and footer links." },
        { eyebrow: "What to protect", body: "Keep the download easy to find as the page grows. Check keyboard access and text reflow on the expanded homepage and blog." },
        { eyebrow: "What I’d change first", body: "Build reusable homepage sections and a blog template with descriptive headings, internal links and per-article social previews." },
      ],
    },
  },
];

export const vayaAudit: AuditPitchContent = {
  slug: "vaya",
  companyName: "Vaya",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections,
  startingPoints: [
    { title: "Extend the identity to social", body: "Create reusable templates for place picks and rankings so Vaya is recognisable across the site and social feeds." },
    { title: "Tell more of the story on the site", body: "Show how a friend’s recommendation becomes a plan, and link to Vaya’s socials for visitors who want to keep exploring." },
    { title: "Launch a blog for organic growth", body: "Publish guides on saved places and group trips so people can discover Vaya while searching for help planning." },
  ],
};
