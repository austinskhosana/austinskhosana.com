import type { AuditPitchContent } from "../pitch-data";

export const futureClinicAudit: AuditPitchContent = {
  slug: "futureclinic",
  companyName: "FutureClinic",
  displayDate: "Dec 7, 2026",
  isoDate: "2026-12-07",
  sections: [
    {
      title: "First, let’s look at how FutureClinic introduces care by text.",
      finding: {
        label: "Show who does what before intake",
        items: [
          {
            eyebrow: "What works",
            body: "Soft greens, serif type and a doctor’s recorded reply give the homepage the feel of a clinic and show what care by text looks like.",
          },
          {
            eyebrow: "What I noticed",
            body: "The hero asks people to describe a concern. In the FAQ, AI gathers history, a doctor makes the decisions, and a recording confirms who wrote the plan.",
          },
          {
            eyebrow: "What I’d change",
            body: "Explain the handoff beside the message box. Use the recorded reply to show how patients know who wrote their plan.",
          },
        ],
      },
    },
    {
      title: "Now, let’s try starting a visit for a refill.",
      finding: {
        label: "Give refill visitors a prompt they can answer",
        items: [
          {
            eyebrow: "What I observed",
            body: "The homepage refill card prefills the message box. Next then asks what’s been bothering you and when it started.",
          },
          {
            eyebrow: "What I checked",
            body: "A repeat attempt returned a retry message. Both checks stopped at this signed-out step, before any visit started.",
          },
          {
            eyebrow: "What I’d change",
            body: "Ask for refill-specific details up front. If the check fails, keep the draft and make it clear how to retry or edit it.",
          },
        ],
      },
    },
    {
      title: "Finally, let’s follow someone who finds FutureClinic through search.",
      finding: {
        label: "Build on the path from search to care",
        items: [
          {
            eyebrow: "What works",
            body: "The finasteride guide has its own title and canonical URL. Its call to action carries the hair-loss topic into the visit form.",
          },
          {
            eyebrow: "What I noticed",
            body: "The topic-specific form points search engines to the general homepage as its canonical URL. It already works as a tailored handoff from the guide.",
          },
          {
            eyebrow: "What I’d test",
            body: "Use Search Console and visit starts to pick one topic for a dedicated care page. Rankings and conversion data were outside this review.",
          },
        ],
      },
    },
  ],
  startingPoints: [
    {
      title: "Explain who reads the message",
      body: "Put the AI-to-doctor handoff by the first field so patients know who does what before sharing details.",
    },
    {
      title: "Make the refill path fit",
      body: "Ask for refill details before Next and give patients a clear way to recover if the check fails.",
    },
    {
      title: "Measure one search-to-visit path",
      body: "Start with the hair-loss guide. Track visits started to see whether a dedicated care page is worth testing.",
    },
  ],
};
