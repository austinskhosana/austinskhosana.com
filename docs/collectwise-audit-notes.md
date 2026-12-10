# CollectWise audit notes

Reviewed December 7, 2026. The public review covered the homepage and its Features, Solutions, Integrations and Testimonials sections, the demo request form, the sign-in destination and the footer privacy policy. Homepage and demo layouts were checked at desktop and phone widths. The review stopped at the demo form and the product sign-in screen.

## Homepage story and visual identity

- **Web design and brand identity.** The navy wordmark and primary action sit against a pale blue hero. The heading and two actions are easy to pick out at both widths. Customer logos and the results section follow the hero. [Homepage](https://collectwise.com/)
- **Brand messaging.** The hero names AI agents for debt collection and promises better recoveries, lower costs and scale. In Testimonials, Steve Kusic describes reaching accounts his team lacked capacity to pursue. That is a more specific story to bring near the hero. The testimonial is CollectWise’s published account of the outcome. [Homepage](https://collectwise.com/), [Testimonials](https://collectwise.com/#testimonials)

## First visit and demo conversion

- **UX design and first-time experience.** The homepage’s “Book a demo” goes to a request form. The visible form requires first name, last name, email, phone, company, monthly account volume and a message. The page offers no time picker or stated reply timing before submission. [Homepage](https://collectwise.com/), [Demo request](https://collectwise.com/book-a-demo)
- **Growth.** Match the CTA to the request flow, explain what follows, and test an optional message while preserving account volume as a qualification field. Judge the test using starts, completed requests and qualified demos. Submission behaviour, reply times and funnel data remain unverified. [Demo request](https://collectwise.com/book-a-demo)
- **Additional trust check.** The footer’s privacy policy names different site and app domains from the current homepage and Login destination. This is a copy consistency observation. [Privacy policy](https://collectwise.com/privacy-policy), [Current homepage](https://collectwise.com/), [Current app entry](https://app.collectwise.com/)

## Product preview and front-end behaviour

- **Product design.** “Explore platform” jumps to the homepage’s Features section. The AI Phone Calls preview illustrates a call-history table with sample dispositions and offers a demo request. The table illustration offers no drill-down into a call or its follow-up. A fictional call walkthrough could show how the agent’s action is recorded and handed off. The authenticated app and its actual workflows remain outside the review. [Features](https://collectwise.com/#features), [Signed-out destination](https://app.collectwise.com/sign-in)
- **Front-end development.** At desktop width the feature selectors switched content on click and Enter. The inspected control was a focusable `div`, and the browser’s accessibility snapshot listed the options as paragraph text, with no tab role or selected state. At phone width the feature content was stacked. Give any interactive preview controls a programmatic name, role and current state. This was a targeted semantics check. [Features](https://collectwise.com/#features)

## Organic discovery

- **Search engine optimisation.** The homepage has a canonical URL and a category-specific meta description. The document title is `CollectWise`, and the hero uses a paragraph for its visible headline. Features, Solutions, Integrations and Testimonials link to homepage anchors. A category-specific title and a semantic main heading would make the page’s subject and structure clearer. Use Search Console queries to decide where dedicated feature pages would help. Robots directives and the sitemap could not be verified in this review. Rankings, demand and organic conversion remain unverified. [Homepage](https://collectwise.com/), [Features](https://collectwise.com/#features), [Solutions](https://collectwise.com/#solutions)
