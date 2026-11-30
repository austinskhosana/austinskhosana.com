export type ToolStackItem = {
  label: string;
  bg: string;
  fg: string;
};

export const toolStack: ToolStackItem[] = [
  { label: "Ae", bg: "#1F0A47", fg: "#B79EFF" },
  { label: "Ai", bg: "#33020C", fg: "#FF9A00" },
  { label: "5", bg: "#E44D26", fg: "#ffffff" },
  { label: "3", bg: "#1572B6", fg: "#ffffff" },
  { label: "◇", bg: "#0A0A0A", fg: "#ffffff" },
];

export type PlaygroundCategory =
  | "illustration"
  | "design"
  | "code"
  | "artificial-intelligence";

export type PlaygroundItem = {
  slug: string;
  name: string;
  category: PlaygroundCategory;
  description: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export const playgroundItems: PlaygroundItem[] = [
  {
    slug: "heart-futura",
    name: "[digital illustration] - heart futura <3",
    category: "illustration",
    description:
      "A heart wrapped in vines, suspended inside a glass bubble.",
    image: "/images/playground-heart-futura.png",
    imageAlt: "Digital illustration of a heart wrapped in vines inside a glass bubble",
    imageWidth: 3516,
    imageHeight: 1896,
  },
  {
    slug: "creatorshop-ui-bento-grid",
    name: "[ui design] - creatorshop ui bento grid",
    category: "design",
    description:
      "A bento grid exploring Creatorshop's UI — product cards, category selection, and a 'Pay With Influence' moment.",
    image: "/images/playground-creatorshop-ui-bento-grid.png",
    imageAlt: "Creatorshop UI bento grid showing product cards, category selection, and a Pay With Influence button",
    imageWidth: 1999,
    imageHeight: 1124,
  },
  {
    slug: "nimbus-logo-design",
    name: "[logo design] - nimbus logo design",
    category: "design",
    description: "A rounded, cloud-like app icon mark for Nimbus.",
    image: "/images/playground-nimbus-logo-design.png",
    imageAlt: "Nimbus app icon — a white cloud-petal mark on a blue rounded square",
    imageWidth: 6912,
    imageHeight: 4320,
  },
  {
    slug: "johnnie-walker-jet-tickets",
    name: "[brand design] - johnnie walker influencer private jet tickets.",
    category: "design",
    description:
      "A boarding pass mockup for Johnnie Walker's Destination Flavourcation influencer trip from JHB to CPT.",
    image: "/images/playground-johnnie-walker-jet-tickets.png",
    imageAlt: "Johnnie Walker Destination Flavourcation boarding pass, JHB to CPT",
    imageWidth: 3344,
    imageHeight: 1882,
  },
  {
    slug: "boring-office-people",
    name: "[character design] - boring office people",
    category: "illustration",
    description:
      "A set of flat, line-work office character cards — a woman in a blazer and skirt, and two men in suits.",
    image: "/images/playground-boring-office-people.png",
    imageAlt: "Three flat black-and-white illustrated office characters on card backgrounds with sun icons",
    imageWidth: 6912,
    imageHeight: 4320,
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  role: string;
  tools: string;
  // Keeps the case study reachable at /work/[slug] and in generateStaticParams
  // while leaving it off the home page's card list.
  hiddenFromHome?: boolean;
  // Keeps a project available to secondary pages without showing it in the main portfolio.
  hiddenFromPortfolio?: boolean;
  // Shows a non-interactive project card without publishing a case-study route.
  comingSoon?: boolean;
  // Uses an external destination for the home-page card instead of the case study.
  externalUrl?: string;
  // Overrides the default custom-cursor label for this project card.
  cursorLabel?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  coverImageScale?: number;
  coverOrb?: boolean;
  coverVideo?: string;
  coverVideoAlt?: string;
  coverVideoWidth?: number;
  coverVideoHeight?: number;
  // Edge-to-edge, cropped cover instead of the default padded grey tray
  // with a bordered/contained video.
  coverVideoFill?: boolean;
  // Fits the video to the tray width first, leaving any remaining height as
  // gray letterboxing instead of cropping the footage.
  coverVideoFitWidth?: boolean;
  // Overrides CoverVideo's default 1.25 crop-in scale — for clips that
  // don't need as tight a zoom to fill the frame.
  coverVideoScale?: number;
  // Only applies when coverVideoFill is unset — drop the rounded corners,
  // border, and shadow, while still floating inside the grey tray.
  coverVideoBordered?: boolean;
  // Keeps the border while allowing square corners for a project-specific frame.
  coverVideoRounded?: boolean;
  coverVideoDarkBorder?: boolean;
  gamingFrame?: boolean;
  squareFramedMedia?: boolean;
  gallery?: { src: string; alt: string; width: number; height: number }[];
  sections: {
    heading: string;
    // Shown in the case-study rail instead of `heading` when set — keeps
    // long section titles from overflowing/being truncated in the rail
    // while leaving the actual in-article heading text untouched.
    navLabel?: string;
    body: string[];
    images?: {
      src: string;
      alt: string;
      width: number;
      height: number;
      // Contained inside a grey tray with padding, like the framed video
      // treatment — for raw exploration shots that don't have their own
      // grey tray/border/shadow baked in.
      framed?: boolean;
      // Only applies when `framed` is set — shrinks the image within the
      // tray beyond the default padding, for shots that read as too large.
      scale?: number;
      noHover?: boolean;
    }[];
    // Places transparent editorial objects together on one shared grey tray.
    sideBySideImages?: boolean;
    // Tighter stacking for image sets that read as one continuous sequence
    // (e.g. states of the same component) rather than standalone shots.
    tightImages?: boolean;
    // Renders live Quartz component examples in a two-column grey-block grid.
    componentShowcase?: boolean;
    // Auto-scrolling logo-style marquee inside the grey tray, for a set of
    // images meant to be skimmed as a strip rather than viewed one at a time.
    posterTicker?: { src: string; alt: string }[];
    // `framed` opts into the cover video's grey-tray + border/shadow
    // treatment (for raw, chrome-less clips); omit/false for clips that
    // already carry their own frame baked in, so they can go edge-to-edge.
    videos?: {
      src: string;
      alt: string;
      width: number;
      height: number;
      framed?: boolean;
      // Edge-to-edge, cropped, no border/shadow — same treatment as the
      // case study's cover video, for reusing that exact clip in-section.
      fill?: boolean;
      scale?: number;
    }[];
  }[];
};

const projectEntries: Project[] = [
  {
    slug: "the-scene",
    title: "The Scene",
    hiddenFromHome: true,
    description:
      "Building a playable argument for human participation on the internet.",
    tags: ["Product Design", "Design Engineering", "Open Source"],
    role: "Product Designer & Developer, Self-led Project",
    tools:
      "React, TypeScript, Vinext, Three.js, Canvas, Clerk, Supabase, Vercel, Codex, Claude Code",
    image: "",
    coverVideo: "/videos/the-scene-landing-page-gameplay.mp4",
    coverVideoAlt:
      "The Scene landing page gameplay with the player moving through the world and fighting digital ghosts and bots",
    coverVideoWidth: 3456,
    coverVideoHeight: 2164,
    coverVideoBordered: false,
    coverVideoFill: true,
    coverVideoFitWidth: true,
    coverVideoRounded: false,
    coverVideoDarkBorder: true,
    gamingFrame: true,
    sections: [
      {
        heading: "The Scene",
        body: [
          "The Scene started as a personal tool for showing up consistently on X, using daily goals and a GitHub-style activity streak to make posting and replying visible.",
          "When I began preparing it for an open-source release, the growing conversation around [dead internet theory](https://en.wikipedia.org/wiki/Dead_Internet_theory) gave me a way to art-direct its public identity. I created a playable world where digital ghosts and bots represent the increasingly automated internet, while the product underneath encourages people to participate themselves.",
          "The videogame, sound design, and 3D case turned that message into something artful, distinct, and unmistakably branded.",
        ],
      },
      {
        heading: "Building the Tool I Needed",
        navLabel: "The Personal Tool",
        body: [
          "Growing an account on X depends on showing up consistently: posting, replying, and genuinely engaging with other people. I wanted a lightweight system that could make those daily actions visible and repeatable without turning the process into a complicated productivity system.",
          "The first version was simple. It tracked my activity, gave me something concrete to return to each day, and helped me build a habit around the work I already knew I needed to do.",
        ],
      },
      {
        heading: "Making Consistency Visible",
        navLabel: "Visible Consistency",
        body: [
          "Daily post and reply goals sit alongside a GitHub-style contribution streak. The idea was to make an inconsistent activity visible over time: not just whether I had completed a task today, but whether I was building a pattern of participation.",
          "Completing the daily goals triggers a short confetti animation: a simple success state that adds a little fun to an otherwise practical tool.",
          "The product does not write or reply on the user's behalf. It gives the work a structure while leaving the human part of it intact.",
        ],
        videos: [
          {
            src: "/videos/the-scene-confetti-success.mp4",
            alt: "Confetti animation celebrating completed daily goals in The Scene",
            width: 3456,
            height: 2164,
            fill: true,
            scale: 1,
          },
        ],
      },
      {
        heading: "Settings",
        body: [
          "The daily reply and original post targets can be adjusted to match the habit each person is trying to build. Changes save as they are made, and the same Lime system carries across light and dark modes.",
        ],
        tightImages: true,
        images: [
          {
            src: "/images/the-scene-settings.png",
            alt: "The Scene settings page with configurable daily reply and original post goals and a dark mode control",
            width: 3456,
            height: 2164,
          },
          {
            src: "/images/the-scene-dashboard-dark.png",
            alt: "The Scene dashboard in dark mode with the activity streak and daily X goals",
            width: 3456,
            height: 2164,
          },
        ],
      },
      {
        heading: "Making It Open Source",
        navLabel: "Open Source",
        body: [
          "The problem was not unique to me. Other people were also trying to grow an audience by showing up consistently, so I decided to release the tool publicly and share its source rather than keep it as a private utility.",
          "That decision changed the project. A personal tool only had to make sense to me. A public product needed to explain itself, feel intentional, and give people a reason to care.",
        ],
      },
      {
        heading: "Giving the Product a World",
        navLabel: "A Product World",
        body: [
          "Releasing The Scene publicly meant it needed more than a functional dashboard. It needed a landing page, a product identity, and an art direction capable of communicating what the product stood for.",
          "While thinking about that identity, I kept returning to [dead internet theory](https://en.wikipedia.org/wiki/Dead_Internet_theory): not as a proven description of the internet, but as a useful cultural reference for the growing presence of synthetic content, automated engagement, and bots interacting with bots.",
        ],
        tightImages: true,
        sideBySideImages: true,
        images: [
          {
            src: "/images/the-scene-world-building-magazine-cutout.png",
            alt: "The Scene world-building magazine spread connecting dead internet theory with the project's human participation message",
            width: 1536,
            height: 1024,
          },
          {
            src: "/images/the-scene-world-building-poster-cutout.png",
            alt: "The Scene poster reading Don't Be a Bot with the game's central character and lime visual system",
            width: 1024,
            height: 1536,
          },
        ],
      },
      {
        heading: "The Ghosts in the Machine",
        navLabel: "Ghosts & Bots",
        body: [
          "That context gave the landing page its visual language. Digital ghosts and bots became a playful representation of the automated internet, while the product underneath continued to support something deliberately human: showing up, posting, replying, and building relationships yourself.",
          "The Scene is not opposed to AI or automation in general. Its argument is specifically against automating the human participation that makes social platforms social.",
        ],
      },
      {
        heading: "Turning the Message into a Game",
        navLabel: "The Playable Metaphor",
        body: [
          "The landing page became a playable expression of that idea. Instead of explaining the argument through paragraphs, the player enters the world and fights its digital ghosts and bots.",
          "The game does not replace the product story. It visualises it. The player remains present, takes action, and pushes back against a world filled with artificial activity.",
        ],
      },
      {
        heading: "Building Beyond My Technical Range",
        navLabel: "AI-assisted Building",
        body: [
          "Turning that art direction into a playable world required systems I had not built before: character movement, combat, enemy behaviour, sprite animation, sound, Canvas rendering, and Three.js.",
          "AI-assisted coding lowered the technical barrier enough for me to explore those ideas directly. That created an important tension: AI helped me build The Scene, while The Scene argues against using AI to impersonate human connection. The distinction is what the automation replaces. These tools expanded what I could create; they did not participate on my behalf.",
        ],
      },
      {
        heading: "Building the World Around It",
        navLabel: "Building the World",
        body: [
          "The character, energy blasts, enemies, music, sound effects, loaders, transitions, cover artwork, and menu gradually turned the product into one coherent videogame world.",
          "Each layer had a job. Sound gave interactions weight, animation made enemy states legible, and the transitions stopped the game and dashboard from feeling like unrelated parts of the same website.",
        ],
        videos: [
          {
            src: "/videos/the-scene-shooting-animation.mp4",
            alt: "The Scene character firing a lime energy blast",
            width: 1080,
            height: 1080,
          },
          {
            src: "/videos/the-scene-ghost-dissolve-animation.mp4",
            alt: "A digital ghost dissolving after being hit in The Scene",
            width: 1080,
            height: 1080,
          },
        ],
      },
      {
        heading: "Putting the Game in a Case",
        navLabel: "The 3D Case",
        body: [
          "The Three.js case came last. It turned The Scene into a fictional physical object, gave the website a memorable opening, and placed the game, dashboard, sign-in, streak, and sound controls inside one navigation system.",
          "It also became a useful marketing asset. One image of the case could communicate the product's visual world before someone had played it.",
        ],
        videos: [
          {
            src: "/videos/the-scene-game-case.mp4",
            alt: "The Scene Three.js game case rotating and opening to reveal the game-style menu",
            width: 3456,
            height: 2164,
            fill: true,
            scale: 1,
          },
        ],
      },
      {
        heading: "Preparing It for Release",
        navLabel: "Launch Preparation",
        body: [
          "Clerk and Supabase moved the project beyond a local prototype. They support authentication, onboarding, protected routes, persistent daily activity, date-specific streak history, and counts that reset according to the user's local calendar day.",
        ],
      },
      {
        heading: "What I Learned and What Comes Next",
        navLabel: "What Comes Next",
        body: [
          "The Scene taught me how a small personal tool can grow into a much larger product story, and how art direction can communicate an argument rather than simply decorate an interface. It also pushed me beyond my previous technical range and made the importance of restraint more obvious: when experimentation becomes easier, deciding what belongs becomes the harder design problem.",
          "The project is still evolving. The next step is to launch it, learn from the people using it, improve the dashboard and onboarding, and see which parts of the videogame world continue to add value after the first interaction. The open-source release also leaves space for the project to grow through community feedback and contribution.",
        ],
      },
    ],
  },
  {
    slug: "creatorshop-waitlist-car",
    title: "Creatorshop",
    description:
      "A Three.js-powered waitlist exploration focused on a distinct brand language, and an interactive header.",
    tags: ["CRO", "Landing Page", "Design Engineering"],
    hiddenFromPortfolio: true,
    externalUrl: "https://www.creatorshop.store/waitlist-car",
    cursorLabel: "View Live Site",
    role: "Product Designer & Developer, Self-led Exploration",
    tools: "Next.js, React, TypeScript, Tailwind CSS, React Three Fiber, Three.js",
    coverVideo: "/videos/creatorshop-waitlist-car.mp4",
    coverVideoAlt:
      "Creatorshop waitlist landing page with a green sports car and the headline Get in, loser. We pay with posts now.",
    coverVideoWidth: 1920,
    coverVideoHeight: 1144,
    coverVideoBordered: false,
    coverVideoRounded: false,
    sections: [],
  },
  {
    slug: "creatorshop-webgpu-agents",
    title: "Creatorshop",
    description:
      "Built and designed with WebGPU library by Vercel, designed for agents.",
    tags: ["CRO", "Landing Page", "Design Engineering"],
    hiddenFromPortfolio: true,
    externalUrl: "https://www.creatorshop.store/waitlist-diamond",
    cursorLabel: "View Live Site",
    role: "Product Designer & Developer, Self-led Exploration",
    tools: "Next.js, React, TypeScript, Tailwind CSS, WebGPU",
    coverVideo: "/videos/creatorshop-webgpu-agents.mp4",
    coverVideoAlt:
      "Creatorshop landing page built with Vercel's WebGPU library, designed for agents",
    coverVideoWidth: 1920,
    coverVideoHeight: 1144,
    coverVideoBordered: false,
    coverVideoRounded: false,
    sections: [],
  },
  {
    slug: "creatorshop-plutus",
    title: "Creatorshop",
    description:
      "Built and designed with ChatGPT for Image Generation and Codex for engineering and WebGL for Cloud Text",
    tags: ["CRO", "Landing Page", "Design Engineering"],
    hiddenFromPortfolio: true,
    externalUrl: "https://www.creatorshop.store/waitlist-plutus",
    cursorLabel: "View Live Site",
    role: "Product Designer & Developer, Self-led Exploration",
    tools: "ChatGPT, Codex, WebGL",
    image: "/images/creatorshop-plutus.png",
    imageAlt:
      "Creatorshop landing page with blue sky, cloud typography, and a mythological figure sitting on a cloud",
    imageWidth: 3456,
    imageHeight: 2062,
    coverImageScale: 0.8,
    sections: [],
  },
  {
    slug: "creatorshop-spray",
    title: "Creatorshop",
    description:
      "Built and designed with ChatGPT for Image Generation and Codex for engineering",
    tags: ["CRO", "Landing Page", "Design Engineering"],
    hiddenFromPortfolio: true,
    externalUrl: "https://www.creatorshop.store/waitlist-spray",
    cursorLabel: "View Live Site",
    role: "Product Designer & Developer, Self-led Exploration",
    tools: "ChatGPT, Codex",
    image: "/images/creatorshop-spray.png",
    imageAlt:
      "Creatorshop landing page with hand-drawn spray paint lettering and an illustrated character",
    imageWidth: 3456,
    imageHeight: 2082,
    coverImageScale: 0.8,
    sections: [],
  },
  {
    slug: "thespectator-layout-exploration",
    title: "The Spectator",
    hiddenFromPortfolio: true,
    description:
      "Collaboratively designing an editorial web layout experience for the world’s oldest magazine",
    tags: ["Editorial Design", "UX Design", "UI Design"],
    externalUrl: "https://spectator.com/",
    cursorLabel: "View Live Site",
    role: "Product Designer, Self-led Exploration",
    tools: "Editorial Design, UX Design, UI Design",
    image: "/images/thespectator-layout-exploration.png",
    imageAlt:
      "The Spectator editorial homepage with a newspaper-inspired layout, article columns, and a latest analysis sidebar",
    imageWidth: 3456,
    imageHeight: 2062,
    coverImageScale: 0.8,
    sections: [],
  },
  {
    slug: "creatorshop",
    title: "Creatorshop",
    description:
      "Using landing page data to iterate on the product itself, not just the page around it.",
    tags: ["CRO", "Landing Page", "Design Engineering"],
    role: "Product Designer, Solo Founder",
    tools:
      "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, React Three Fiber, drei, three.js, @paper-design/shaders-react, Radix UI, Base UI, Heroicons, Geist, Codex, Claude Code",
    coverVideo: "/videos/creatorshop-cover.mp4",
    coverVideoAlt: "Creator-side hero header with the lime green barter card and a spinning scroll-down badge",
    coverVideoBordered: false,
    coverVideoRounded: false,
    squareFramedMedia: true,
    coverVideoWidth: 3456,
    coverVideoHeight: 2168,
    sections: [
      {
        heading: "The Problem Statement",
        navLabel: "Problem Statement",
        body: [
          "PR gifting is not treated like a transaction because it is not one. Brands send products hoping for coverage, creators post when they feel like it, and the whole model runs on goodwill.",
          "Creatorshop starts from a different premise: content is currency. Creators should be able to choose what they want and pay with a post. Brands should get coverage from creators who actually chose their product.",
          "The challenge was turning that idea into a landing page that could attract both sides of a two-sided marketplace before the marketplace existed.",
        ],
      },
      {
        heading: "The First Site",
        navLabel: "First Site",
        body: [
          "I built the initial landing page as a basic Tailwind waitlist site with a connected form, simple and functional, and it did its job of getting the product in front of people. But it surfaced a problem immediately: the ICP wasn't clearly defined. The creator industry is vast, from cooking to fashion to tech, and trying to speak to all of it meant speaking clearly to none of it. It also surfaced a product problem, since the barter model would look completely different for physical goods versus services versus software. The surface area was too large for a one-person team.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-first-site.mp4",
            alt: "Scroll through the first waitlist site, a generic SaaS-feeling dashboard mockup with shop and influencer directory pages",
            width: 3456,
            height: 2088,
            framed: true,
          },
        ],
      },
      {
        heading: "The Pivot: Landing Page Data Informed Product Design",
        navLabel: "The Pivot",
        body: [
          "Based on what the waitlist site surfaced, I adapted the product. The barter model served well as contextual to software as the first market: in the age of abundant code, distribution becomes the bottleneck, and the barter model could be especially powerful for software teams where product access is cheaper than traditional physical PR and gifting. Niching down to software specifically made sense on every level. It's delivered remotely with no fulfilment overhead, it costs less to give away, and it maps well to the current wave of AI and vibe-coded tools looking for distribution. A solo founder can actually serve this market.",
        ],
      },
      {
        heading: "The Second Waitlist Site",
        navLabel: "Second Site",
        body: [
          "I built a second waitlist site to reflect the new direction, built off quick identity explorations I'd already been working on. The brand side responded well to the landing page. But feedback from creators was still coming in.",
        ],
        images: [
          {
            src: "/images/creatorshop-identity-exploration.png",
            alt: "Identity exploration board with product cards, a Pay With Influence button, and category selection that informed the second waitlist site",
            width: 7680,
            height: 4320,
            framed: true,
            scale: 0.85,
          },
        ],
        videos: [
          {
            src: "/videos/creatorshop-second-waitlist-site.mp4",
            alt: "Scroll through the second waitlist site",
            width: 3456,
            height: 2064,
            framed: true,
          },
        ],
      },
      {
        heading: "Creator Feedback",
        navLabel: "Creator Feedback",
        body: [
          "The feedback split into two threads. For some creators the message felt lost, they needed more context to understand what Creatorshop was offering them. For others the issue was the identity design: 'This is nice, but it feels very corporate.' I agreed. It felt like a classic SaaS design, but the startup has a bold proposition in the attention economy, the idea that digital content could be a financial primitive. Unlike the NFT wave before it, this model has real utility, and I wanted to reflect that disruptive spirit in the design.",
        ],
      },
      {
        heading: "The Final Two Landing Pages: The Craft of Information Architecture",
        navLabel: "Information Architecture",
        body: [
          "The first decision was to emphasise clarity on an idea as dense as 'social content as a new financial primitive.' Splitting into two dedicated landing pages, one for each side of the marketplace, meant the language didn't get diluted across the site, avoiding confusion and sharpening the message for each audience. The pages mirror each other structurally but subvert each other tonally, tailored to context.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-creator-page-scroll-1.mp4",
            alt: "Full page scroll of the final creator landing page, from the variant B header through How it Works to the FAQ",
            width: 3456,
            height: 2088,
            framed: true,
          },
          {
            src: "/videos/creatorshop-creator-page-scroll-2.mp4",
            alt: "Second full page scroll of the final creator landing page",
            width: 3456,
            height: 2088,
            framed: true,
          },
        ],
      },
      {
        heading: "The Header: Between Maximalist Chaos and Minimalist Restraint",
        navLabel: "The Header",
        body: [
          "I had a lot of fun working on these two headers. I wanted them to exist between maximalist chaos and minimalist restraint. Metal animation and shaders are a favourite design trend of mine, so that's what I went with as the central UI direction for the brand page. But I didn't want the card animated there, since there were already so many animated elements at play; the restraint was intentional. For the creator landing page I wanted a more fun energy, even more subversive and playful. Because the context was creators, I was deeply inspired by the history of cellphones and UI design from previous eras, hence the pixel trail and the ASCII art. The scribbles felt like they directly subverted the 'this feels too corporate' feedback, bringing a playfulness that's almost synonymous with youth culture.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-header-brand.mp4",
            alt: "Brand-side hero header with the metal barter card on an animated shader background",
            width: 1920,
            height: 1204,
            framed: true,
          },
          {
            src: "/videos/creatorshop-header-creator.mp4",
            alt: "Creator-side hero header with the lime green barter card and a spinning scroll-down badge",
            width: 1920,
            height: 1204,
            framed: true,
          },
        ],
      },
      {
        heading: "How it Works",
        navLabel: "How it Works",
        body: [
          "Three steps, three metal objects: a floppy disk to browse the drop, a bag to apply to shop, and a key to pay with a post. The metal treatment carries the shimmer from the header into the page body, so the mechanic reads as an extension of the same material language rather than a separate illustration style. On the brand side, the same three-step structure uses the same metal icons with a more restrained treatment: grey cards, no colour, and a walkthrough of listing a campaign, reviewing pitches, and paying in access instead of cash.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-how-it-works.mp4",
            alt: "The 'How it works' section with three rotating metal icon cards: browse the drop, apply to shop, pay with a post",
            width: 1920,
            height: 1204,
            framed: true,
          },
          {
            src: "/videos/creatorshop-how-it-works-brand.mp4",
            alt: "The brand-side 'Everything you need to run a campaign' section with three grey icon cards: list in minutes, you choose who gets in, pay in access not cash",
            width: 1920,
            height: 1204,
            framed: true,
          },
        ],
      },
      {
        heading: "Bringing the Product to the Landing Page",
        navLabel: "Product in the Page",
        body: [
          "The brand side allows visitors to engage with the core creator-management mechanic right inside the landing page before signing up. The swipe feature gives brands a feel for the inbound creator-management experience before they commit.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-swipe-interaction.mp4",
            alt: "Swipe interaction on brand hero, reviewing creator profiles and swiping to approve or pass",
            width: 3456,
            height: 2168,
            framed: true,
          },
        ],
      },
      {
        heading: "UX Writing: The Soul of a Brand, in Text",
        navLabel: "UX Writing",
        body: [
          "I wanted the UX writing to be incredibly specific for both sides of the marketplace, so I fed Claude some quotes and built a system of throwaway posters generated using Claude Code. It helped me think through how the brand sounds and feels before a single word landed on the page. I wanted the writing to feel internet-native, as far from 'this feels corporate' as linguistically possible, moving as far away from polished SaaS copy as the audience would allow.",
        ],
        posterTicker: [
          { src: "/images/creatorshop-posters/clout-is-collateral.png", alt: "Poster: Clout is the new collateral." },
          { src: "/images/creatorshop-posters/broke-in-dollars.png", alt: "Poster: Broke in dollars. Rich in reach." },
          { src: "/images/creatorshop-posters/reach-is-currency.png", alt: "Poster: Reach is the real currency." },
          { src: "/images/creatorshop-posters/feed-is-paycheck.png", alt: "Poster: Your feed is your paycheck." },
          { src: "/images/creatorshop-posters/followers-are-funds.png", alt: "Poster: Followers are the new funds." },
          { src: "/images/creatorshop-posters/settles-bill.png", alt: "Poster: This face doesn't split the bill. It settles it." },
          { src: "/images/creatorshop-posters/comps-the-table.png", alt: "Poster: My face card comps the whole table." },
          { src: "/images/creatorshop-posters/engagement-pays.png", alt: "Poster: Engagement pays the bill." },
          { src: "/images/creatorshop-posters/receipts-last-year.png", alt: "Poster: Receipts are so last year." },
          { src: "/images/creatorshop-posters/caption-clears-tab.png", alt: "Poster: A caption clears the tab." },
        ],
        videos: [
          {
            src: "/videos/creatorshop-ascii-fire.mp4",
            alt: "The 'Ditch the Subscription' section with the ASCII fire element in context",
            width: 1920,
            height: 1204,
            framed: true,
          },
        ],
      },
      {
        heading: "Pricing",
        navLabel: "Pricing",
        body: ["Highlighting what we want picked."],
        videos: [
          {
            src: "/videos/creatorshop-pricing.mp4",
            alt: "Pricing section with a subscription plan and a custom plan",
            width: 3456,
            height: 2168,
            framed: true,
          },
        ],
      },
      {
        heading: "What Didn't Make the Cut",
        navLabel: "What Didn't Make It",
        body: [
          "Not every idea made it. Some cool ideas got cut, not because they failed on their own terms, but because they didn't belong in the visual world being built. A landing page that tries to include everything stops being a landing page.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-receipt-checkout.mp4",
            alt: "A printed-receipt checkout confirmation animation, cut for not belonging to the card system's visual world",
            width: 3456,
            height: 2088,
            framed: true,
          },
        ],
      },
      {
        heading: "The New Brand Book: Brand Engineering, the Kit and Internal Tool",
        navLabel: "Brand Engineering",
        body: [
          "I went on to build a brand engineering kit that could help scale the brand, unlike a static brand book. This kit is a Github repo that can be plugged into Claude Code for quick context on how the brand works for generative purposes. Assets like Logos, ASCII Animations, 3D assets, and brand-specific gradients exist in code while having utility across various creative production efforts.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-brand-engineering-kit.mp4",
            alt: "The Brand Engineering Kit internal tool, showing the fire studies tool shelf with seven build variants",
            width: 3456,
            height: 2168,
            framed: true,
          },
        ],
      },
      {
        heading: "The Build",
        navLabel: "The Build",
        body: [
          "Both final sites were designed and built by one person using the following stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, React Three Fiber, drei, three.js, @paper-design/shaders-react, Radix UI, Base UI, Heroicons, Geist with the help of Codex and Claude Code. No handoff. Design decisions could be made, tested in the browser, and iterated the same day.",
        ],
      },
      {
        heading: "What's Next",
        navLabel: "What's Next",
        body: [
          "The creator side has a more playful feel and the brand side is more polished while echoing the brand's edge in subtle ways. The next step is putting the two header variants against each other for A/B testing since while I love the more subversive layout we have, I wonder what would convert more. Variant 2 leads with the product mechanic: it's clear and structured, but risks reading as SaaS. Variant 1 is more editorial in feel, with more personality, but risks making the core message harder to land immediately. If the creator-side header leads with desire and feeling rather than mechanics, I'd expect higher scroll depth and stronger waitlist conversion from the creator ICP, so what's next is testing that hypothesis.",
        ],
        videos: [
          {
            src: "/videos/creatorshop-ab-test-variants.mp4",
            alt: "Variant A and variant B creator headers, one hand-drawn and tilted, one flat with 'Barter is so back'",
            width: 3456,
            height: 2088,
            framed: true,
          },
        ],
      },
      {
        heading: "Test Setup",
        body: [
          "Variant A: editorial entry point, hyper-minimalist restraint and a focus on playfulness and subversion of current layouts as a branding decision and touchpoint.",
          "Variant B: product mechanic first, what Creatorshop does, with the CTA next, the conventional SaaS layout.",
          "Success metric: waitlist signups from the creator ICP. Secondary: scroll depth past the hero.",
          "The test goes live on launch. What we learn will inform not just the page but the web brand positioning going forward.",
        ],
      },
    ],
  },
  {
    slug: "comments-moderation",
    title: "Coeditor",
    description:
      "Creating an AI-powered comments moderation platform for some of the UK's leading magazines.",
    tags: ["UI Design", "Product Design", "Frontend Development"],
    role: "Product Designer",
    tools: "Product Design, CSS",
    image: "/images/coeditor-cover.png",
    imageAlt: "Coeditor detailed comment view with source, commenter details, and moderation history",
    imageWidth: 5774,
    imageHeight: 3591,
    coverImageScale: 0.72,
    sections: [
      {
        heading: "Problem Statement",
        navLabel: "Problem Statement",
        body: [
          "News and politics platforms often struggle with comments sections filled with bigotry and behaviour that does not align with community guidelines. How can AI create a moderation system that is contextual, non-deterministic, and flexible enough to be used as a plug-in by a wide variety of magazines?",
        ],
      },
      {
        heading: "The Solution",
        body: [
          "A plug-in connected to our internal platform that analyses comments against defined parameters and provides contextual feedback aligned with community guidelines. It helps maintain safety without heavy-handedness by automating the review process while keeping a human reviewer in the loop for final decision-making.",
        ],
      },
      {
        heading: "The Process",
        body: [
          "The team followed a standard UX process, from user flow mapping, workshops, and critiques through to wireframes and Figma designs. As the only designer on the project, I contributed across the full product journey: mapping the UX flows, shaping how the system would work alongside the backend context of an AI model, designing the UI, and creating CSS styling, animations, V0 prototypes, and other implementation resources to guide engineers beyond the design files.",
        ],
      },
      {
        heading: "The Non-Deterministic Nature of AI Output as a UX Writing Design Challenge",
        navLabel: "UX Writing",
        body: [
          "This proved to be the most difficult part of the project: delivering AI-based feedback that was both contextual and non-deterministic, while still maintaining an empathetic tone across a wide range of publishers.",
          "There was significant stakeholder alignment around the prompt system and how the moderation feedback would work linguistically. The UX needed to feel neutral: clear enough to flag a problem, but never so final that it felt like the system had made an irreversible judgement. If a user felt the feedback was unfair, they needed a clear path to bring a human reviewer into the loop.",
          "The political context made the challenge even more delicate. The system needed to identify inappropriate comments without feeling like it was suppressing freedom of speech. This UX writing template became the basis for prompting how the AI would generally respond.",
        ],
        images: [
          {
            src: "/images/coeditor-moderation-feedback.png",
            alt: "Comment editor showing AI moderation feedback on a flagged comment",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "Introducing the Team to V0: A New Way to Prototype",
        navLabel: "V0 Prototyping",
        body: [
          "While working closely with the engineering team, my collaboration was called out during standup, particularly around the implementation resources I was providing alongside the design work. One of the ways I made the development process easier was by introducing V0 to the team. Because the project was built with Next.js, it felt like a natural fit for prototyping interface ideas in a format closer to the final product.",
          "I had initially been giving engineers small code snippets for specific pieces of the design, but V0 helped us move faster. It gave the team a source of truth that was closer to the material of software than a polished Figma file, making it easier to test ideas, discuss implementation, and translate design intent into production.",
        ],
      },
      {
        heading: "Designing System Feedback",
        navLabel: "System Feedback",
        body: [
          "We were moving quickly, and I wanted a loading state that felt unique but was still feasible to ship on deadline, with me as the only designer on the project. I started from an open-source loader and built on top of it to create a small visual system for the loading states.",
        ],
        images: [
          {
            src: "/images/coeditor-css-spinner-code.png",
            alt: "CSS code for the pink and blue gradient loader animation",
            width: 6912,
            height: 4320,
            framed: true,
            scale: 0.75,
          },
        ],
      },
      {
        heading: "The Loader",
        body: [
          "I began by editing the styles, turning the orb from dark mode to light mode to match the visual direction of the MVP's light-mode widget. This gave us a distinct, friendly loading pattern without starting from scratch.",
        ],
        videos: [
          {
            src: "/videos/coeditor-loader-animation.mp4",
            alt: "Pink and blue gradient orb loader animation in motion",
            width: 800,
            height: 926,
            framed: true,
          },
        ],
      },
      {
        heading: "The Loader States in Context",
        navLabel: "Loader States",
        tightImages: true,
        body: [
          "The idea for the loader was that it would move between states using colour as a visual signal: a classic set of colours for approvals and acceptances, and a pink-and-blue colourway for the primary loading state. This made it easy for users to read system status at a glance.",
        ],
        images: [
          {
            src: "/images/coeditor-loader-context-success.png",
            alt: "Loader state: comment posted successfully",
            width: 6912,
            height: 4320,
          },
          {
            src: "/images/coeditor-loader-context-moderating.png",
            alt: "Loader state: comment being moderated",
            width: 6912,
            height: 4320,
          },
          {
            src: "/images/coeditor-loader-context-feedback.png",
            alt: "Loader state: moderation feedback",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "Then I Made a Business Tradeoff",
        navLabel: "Business Tradeoff",
        body: [
          "The team was excited about the loader as a visual direction, but I realised it would not work in every context it needed to. The plug-in had to sit comfortably alongside the brand colours of any publisher using it, and the colourful orb risked clashing with existing visual systems. It looked strong when tested with the publishers we had in-house, but it did not feel built to scale, so I recommended moving in a more minimalist direction.",
        ],
      },
      {
        heading: "New Loader Animation",
        navLabel: "New Loader",
        body: [
          "We shifted direction to something more neutral and flexible: a simple open-source search icon, with colours edited to better adapt to different brand environments. The animation and design felt more context-agnostic, something that could exist as a plugin multiple publishers could use without worrying whether it aligned perfectly with their visual language.",
        ],
        images: [
          {
            src: "/images/coeditor-loader-final.png",
            alt: "Final monochrome moderating feedback loader in the comment editor",
            width: 6912,
            height: 4320,
          },
        ],
        videos: [
          {
            src: "/videos/coeditor-new-loader-animation.mp4",
            alt: "New monochrome loader animation in motion",
            width: 898,
            height: 984,
            framed: true,
          },
        ],
      },
      {
        heading: "Success State",
        body: [
          "Approved comments display a clear message confirming that their comment had been successfully published, without unnecessary flourishes.",
        ],
        images: [
          {
            src: "/images/coeditor-success-state.png",
            alt: "Comment posted successfully confirmation state",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "The Dashboard UI",
        body: [
          "The moderation dashboard is where moderators review comments that didn't pass the AI check, with enough context to approve, reject, or escalate quickly and confidently.",
        ],
        images: [
          {
            src: "/images/coeditor-dashboard.png",
            alt: "Comment moderation dashboard with a table of flagged comments",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "The Modal",
        body: [
          "Designing the moderation modal was my favourite part of this project: it had to surface the article, the comment itself, user details, and comment history in one compact, high-signal view, without drowning moderators in noise.",
        ],
        images: [
          {
            src: "/images/coeditor-modal-compact.png",
            alt: "Detailed comment view modal within the moderation dashboard",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "The Results",
        body: [
          "The MVP delivered feedback that felt intelligent and contextual, even within the largely non-deterministic nature of AI output. Users of the tool reported that it helped publishing teams moderate more efficiently while maintaining safer communities.",
          "On the consumer side, we arrived at a solution that remained contextually impartial while giving commenters a clear way to bring a human reviewer into the loop. The system did not rely on AI judgement as the final say.",
        ],
      },
    ],
  },
  {
    slug: "next-of-kin",
    title: "Next of Kin",
    description:
      "Helping people securely organise information about their assets for the people they leave behind.",
    tags: ["Product Design", "UI/UX Design", "Design Systems", "Frontend Development"],
    role: "Product Designer & Frontend Developer",
    tools: "Figma, Next.js, TypeScript, Design Systems",
    image: "/images/next-of-kin-overview.png",
    imageAlt:
      "Next of Kin desktop overview showing recorded value, vault readiness, family access and records that need attention",
    imageWidth: 3200,
    imageHeight: 2000,
    coverImageScale: 0.82,
    sections: [
      {
        heading: "The Problem",
        body: [
          "Financial records rarely live in one place. Funeral cover, life policies, retirement annuities, property documents and investment details are spread across providers, inboxes and filing systems. That fragmentation leaves families without a reliable source of truth when they need it most.",
          "The brief was to create a secure asset-management portal that gathers those records into one understandable repository, so individuals can organise what exists today and the people they leave behind can find the right context later.",
        ],
      },
      {
        heading: "The Opportunity",
        body: [
          "Next of Kin brings assets, supporting documents, trusted access, tasks and plain-language education into one product. The experience is designed as a calm inventory rather than a financial dashboard: it helps people understand what they own, what is missing and what their family may need next.",
          "AI acts as an educational guide, not a financial adviser. It makes complex records easier to understand and turns gaps in the vault into practical review steps, while the recorded provider documents remain the source to verify.",
        ],
      },
      {
        heading: "What I Did",
        navLabel: "My Role",
        body: [
          "I owned the product end to end: problem framing, UX, visual identity, UI, design-system creation and frontend implementation. Working from a broad brief, I translated the service into navigable flows and a working product rather than stopping at static design files.",
          "I also partnered with backend, engineering and DevOps from the start, giving the team shared interaction patterns, implementation-ready components and a live prototype that made product decisions concrete.",
        ],
      },
      {
        heading: "Competitive Analysis",
        body: [
          "I compared estate-planning, asset-tracking, document-vault and personal-finance products to understand how they handled trust, disclosure and sensitive information. The clearest gap was not another net-worth dashboard, but a calm system that pairs financial records with family context and controlled access.",
        ],
        images: [
          {
            src: "/images/next-of-kin-competitive-analysis.png",
            alt: "Competitive analysis comparing GoodTrust, Fabric, Trust and Will, and Everplans across strengths and limitations",
            width: 1920,
            height: 1024,
          },
        ],
      },
      {
        heading: "Information Architecture",
        navLabel: "Information Architecture",
        body: [
          "I organised the service around objects people already recognise: assets, documents, trusted people, learning and tasks. Desktop supports review across a wider workspace, while mobile keeps the same mental model in a smaller navigation system instead of becoming a reduced product.",
        ],
        images: [
          {
            src: "/images/next-of-kin-information-architecture.png",
            alt: "Next of Kin information architecture map showing onboarding, home navigation, assets, trusted people, learning and tasks",
            width: 1536,
            height: 1024,
          },
        ],
      },
      {
        heading: "Wireframes",
        body: [
          "Low-fidelity flows helped test the hierarchy before visual polish: what belongs in the overview, where an asset record ends and its documents begin, how access is explained and where educational AI should appear. Separating structure from styling exposed gaps early and made stakeholder reviews more focused.",
        ],
      },
      {
        heading: "Logo Design",
        navLabel: "Logo Design",
        body: [
          "I designed the Next of Kin logo around the idea of people held together by care. The grouped figures and heart make the product’s purpose legible at a glance, while the rounded square and restrained monochrome treatment give the mark a secure, dependable presence across the vault and supporting touchpoints.",
        ],
        images: [
          {
            src: "/images/next-of-kin-brand-logo.png",
            alt: "Next of Kin brand mark showing three people beneath a heart on a dark rounded square",
            width: 488,
            height: 488,
            framed: true,
            scale: 0.34,
            noHover: true,
          },
        ],
      },
      {
        heading: "Design System",
        body: [
          "I built a reusable system for page shells, panels, rows, statuses, controls and responsive behaviour. The system created a shared language between design and engineering and let new screens be assembled from consistent components rather than recreated one by one.",
        ],
        componentShowcase: true,
      },
      {
        heading: "High-Fidelity Designs",
        navLabel: "High-Fidelity UI",
        body: [
          "The approved structure became a responsive interface and then a working frontend prototype. The UI uses legible records, quiet hierarchy and precise status language so dense financial information can be scanned without feeling clinical or overwhelming.",
        ],
        images: [
          {
            src: "/images/next-of-kin-overview.png",
            alt: "Next of Kin desktop overview showing recorded value, vault readiness, family access and records that need attention",
            width: 3200,
            height: 2000,
            framed: true,
          },
        ],
      },
      {
        heading: "A Clear Asset Inventory",
        navLabel: "Asset Inventory",
        body: [
          "The inventory gives every asset a name, category, provider, reference, recorded value and completion state. A dedicated detail view then brings ownership, beneficiaries, documents and family guidance together without making the list itself harder to scan.",
        ],
        tightImages: true,
        images: [
          {
            src: "/images/next-of-kin-assets.png",
            alt: "Next of Kin asset inventory with search, filters, values and completion statuses",
            width: 3200,
            height: 2000,
            framed: true,
          },
          {
            src: "/images/next-of-kin-asset-detail.png",
            alt: "Retirement annuity detail showing record information, beneficiaries and family guidance",
            width: 3200,
            height: 2000,
            framed: true,
          },
        ],
      },
      {
        heading: "Trusted Access",
        body: [
          "Access is explicit and revocable. The interface distinguishes between a person who may view selected asset details and an emergency contact who can only see that instructions exist, making the privacy boundary understandable before anyone is invited.",
        ],
        images: [
          {
            src: "/images/next-of-kin-trusted-people.png",
            alt: "Trusted people screen explaining access principles, permissions and restricted emergency-contact visibility",
            width: 3200,
            height: 2000,
            framed: true,
          },
        ],
      },
      {
        heading: "Learning With Context",
        navLabel: "Learning With AI",
        body: [
          "The vault guide gives people a safe place to ask plain-language questions about their own records, while suggested prompts and short learning paths make the first step obvious. Clear guardrails state that the product provides education rather than financial, legal or tax advice.",
        ],
        images: [
          {
            src: "/images/next-of-kin-learn.png",
            alt: "Next of Kin learning screen with an AI vault guide, suggested questions and guided learning modules",
            width: 3200,
            height: 2000,
            framed: true,
          },
        ],
      },
      {
        heading: "From Gaps to Next Steps",
        navLabel: "Tasks",
        body: [
          "The task layer turns incomplete records into small, practical actions. Priority, due date and linked-asset context stay visible in one row, helping people move the vault forward without having to understand the entire system at once.",
        ],
        images: [
          {
            src: "/images/next-of-kin-tasks.png",
            alt: "Next of Kin task list showing open and completed work with priorities, due dates and linked assets",
            width: 3200,
            height: 2000,
            framed: true,
          },
        ],
      },
      {
        heading: "The Outcome",
        body: [
          "The working prototype brought brand, system, flows and implementation into one shared artefact the team could review. It gave engineering a concrete foundation and showed how the product could scale from a private asset inventory into trusted access, guided learning and ongoing maintenance.",
        ],
      },
    ],
  },
  {
    slug: "absa-case-management",
    title: "ABSA Case Management",
    description:
      "Turning a manual account-reactivation workflow into a clear, batch-based experience for bank operations teams.",
    tags: ["Product Design", "UI/UX Design", "Enterprise UX"],
    role: "UI/UX Designer",
    tools: "Figma, Product Design, UI/UX Design",
    image: "/images/absa-case-management-laptop-overview.png",
    imageAlt:
      "ABSA Kenya case management dashboard displayed in a front-facing silver laptop mockup",
    imageWidth: 1586,
    imageHeight: 992,
    coverImageScale: 0.82,
    sections: [
      {
        heading: "The Problem",
        body: [
          "Customer accounts with no activity for more than two years can become dormant and be deactivated. Reactivating those accounts was often a manual process, which made it difficult for bank teams to work through large customer batches efficiently.",
          "The internal tool needed to help operators move customers from inactive to active status using a defined set of checks, including ID and photo verification, while keeping the progress and outcome of every case visible.",
        ],
      },
      {
        heading: "My Role",
        body: [
          "I focused on the UI/UX and product design for the internal workflow. Starting from an already-mapped user journey, I translated the process into a clear, functional interface while working within the design-system and component limitations of legacy banking software.",
        ],
      },
      {
        heading: "The Interface",
        body: [
          "The dashboard brings filtering, bulk document upload, report generation, status tracking, and case review into one workspace. Clear hierarchy separates batch-level actions from individual cases, while expandable rows let operators inspect failed verification checks without losing their place in the queue.",
        ],
        tightImages: true,
        images: [
          {
            src: "/images/absa-case-management-laptop-overview.png",
            alt: "ABSA case management dashboard showing filters, bulk upload controls, and customer case statuses",
            width: 1586,
            height: 992,
            framed: true,
            scale: 0.82,
          },
          {
            src: "/images/absa-case-management-laptop-detail.png",
            alt: "ABSA case management dashboard showing an expanded failed application with verification reasons and customer details",
            width: 1585,
            height: 992,
            framed: true,
            scale: 0.82,
          },
        ],
      },
    ],
  },
  {
    slug: "thespectator",
    title: "The Spectator",
    description:
      "Creating a subscription flow that drove record highs for the world's oldest magazine.",
    tags: ["Product Design", "Strategy", "UX Research"],
    role: "UI/UX Designer",
    tools: "UI/UX Design",
    image: "/images/imagegen/spectator-christmas-flatlay-large.png",
    imageAlt: "The Spectator Christmas magazine lying flat as a tactile physical mock-up",
    imageWidth: 6912,
    imageHeight: 4320,
    sections: [
      {
        heading: "The Challenge",
        body: [
          "The oldest continuously published magazine in the world needed a clearer way to sell gift subscriptions during the busiest gifting period of the year: the holiday season.",
          "The product requirement was straightforward, but commercially important: move users smoothly through the subscription flow while making the value, differences, and payment options of each offer immediately clear.",
          "That meant the gifting journey had to do more than collect checkout details. We had to think through two connected flows: the gifter, who needed to understand what they were buying, compare plans without friction, feel confident about timing and delivery, and complete the purchase with as little hesitation as possible; and the gifted recipient, who needed a clear path to receive, understand, and activate their subscription.",
        ],
      },
      {
        heading: "The Solution",
        body: [
          "I worked with the Spectator team through stakeholder alignment meetings to define and agree on the final subscription flow. That shared UX document became the foundation for my wireframe explorations and the high-fidelity, fully annotated Figma screens prepared for developer handoff.",
        ],
      },
      {
        heading: "The Process",
        body: [
          "The team began by mapping the user flows together, aligning on how the gifting journey needed to work across the gifter and gifted recipient experience. These flows became the key artefact for exploring layout, interaction, and communication hierarchy through wireframes and final UI design.",
        ],
      },
      {
        heading: "Wireframes",
        body: [
          "This is where I started working solo. I began wireframing the experience to clarify what we wanted the UI to look and feel like, without yet focusing on brand identity. This helped us align early and commit to a clear direction for layout and interaction.",
        ],
      },
      {
        heading: "UI Design",
        body: [
          "This is where I led the design effort, evolving the wireframes into high-fidelity screens that expressed the final vision for the UI and all its key states, while making sure everything was annotated, clear, and structured for the engineers.",
        ],
        tightImages: true,
        images: [
          {
            src: "/images/spectator-ui-terms-digital-macbook.png",
            alt: "Digital gift subscription terms screen displayed in a front-facing silver laptop mockup",
            width: 3112,
            height: 2022,
            framed: true,
            scale: 1.08,
          },
          {
            src: "/images/spectator-ui-terms-digital-iphone.png",
            alt: "Digital gift subscription terms screen displayed in a front-facing iPhone-style mockup",
            width: 2048,
            height: 3072,
            framed: true,
            scale: 0.8,
          },
          {
            src: "/images/spectator-ui-terms-print-digital-macbook.png",
            alt: "Print and digital gift subscription terms screen displayed in a front-facing silver laptop mockup",
            width: 3112,
            height: 2022,
            framed: true,
            scale: 1.08,
          },
          {
            src: "/images/spectator-ui-terms-print-digital-iphone.png",
            alt: "Print and digital gift subscription terms screen displayed in a front-facing iPhone-style mockup",
            width: 2048,
            height: 3072,
            framed: true,
            scale: 0.8,
          },
          {
            src: "/images/spectator-ui-gift-type-macbook-high-fidelity-v2.png",
            alt: "Gift subscription type screen displayed in a front-facing silver laptop mockup",
            width: 3112,
            height: 2022,
            framed: true,
            scale: 1.08,
          },
          {
            src: "/images/spectator-ui-gift-type-iphone.png",
            alt: "Mobile gift subscription type screen cropped inside a front-facing iPhone-style mockup",
            width: 2048,
            height: 3072,
            framed: true,
            scale: 0.8,
          },
        ],
      },
      {
        heading: "The Outcome?",
        body: [
          "The Spectator hit record subscription highs after this flow went live: results significant enough that the magazine wrote about them in [its own pages](https://spectator.com/article/the-spectators-record-subscriber-numbers), noting more paying subscribers than at any point in its 198-year history. It was especially satisfying to see this project among the work behind that milestone.",
        ],
      },
    ],
  },
  {
    slug: "spectra-2",
    title: "Spectra",
    hiddenFromHome: true,
    description: "Transforming storytelling with AI-generated content.",
    tags: ["Product Design", "Strategy", "UX Research"],
    role: "Self-led Project",
    tools: "UI/UX Design",
    coverVideo: "/videos/spectra-cover.mp4",
    coverVideoAlt: "Spectra — series and movies with infinite possibilities",
    coverVideoWidth: 3332,
    coverVideoHeight: 1856,
    coverVideoFill: true,
    coverVideoScale: 1.15,
    sections: [
      {
        heading: "The Challenges",
        body: [
          "Traditional filmmaking is expensive, technical, and out of reach for most people. Plenty of people have ideas for films and series, but not the skills, equipment, or resources to turn them into something tangible.",
        ],
      },
      {
        heading: "The Solutions",
        body: [
          "I designed an interface that turns movie-making into something anyone can pick up: curating characters, locations, and styles through visual previews and simple interactive choices. The goal was to make building a custom film or series feel playful rather than technical.",
        ],
      },
      {
        heading: "Welcome to Spectra",
        body: [
          "The welcome screen features falling CDs against a vibrant backdrop, layered with a looping hero video. It's a nostalgic nod paired with a forward-looking idea of media: an entry point that sets the tone for creative exploration before the user's even signed up.",
        ],
        videos: [
          {
            src: "/videos/spectra-cover.mp4",
            alt: "Spectra — series and movies with infinite possibilities",
            width: 3332,
            height: 1856,
            fill: true,
            scale: 1.15,
          },
        ],
      },
      {
        heading: "Prompt Input & Featured Content",
        navLabel: "Prompt Input",
        body: [
          "The home screen leads with a prompt input where users can start generating a movie or series in their own words. Below it, they can scroll through content generated by others, a feed that doubles as inspiration and proof the tool actually works.",
        ],
        images: [
          {
            src: "/images/spectra-home.png",
            alt: "Spectra home screen with prompt input and featured content",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "AI Video Aesthetic Builder UI Workflow",
        navLabel: "Aesthetic Builder",
        body: [
          "Curation starts with the visual aesthetic (realism, anime, or something more stylized), presented as a grid of options. A refresh button regenerates the set if nothing clicks, keeping exploration lightweight and fun without losing the sense of curation.",
        ],
        images: [
          {
            src: "/images/spectra-aesthetic-selector.png",
            alt: "Spectra select a visual aesthetic screen",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "Movie/Show Description",
        navLabel: "Show Description",
        body: [
          "The description screen lets users watch the selected film or episode, read a short synopsis of the story and characters, and find similar titles through recommendations tailored to what they've made. It's the layer that turns a single generated piece into a reason to keep exploring.",
        ],
        images: [
          {
            src: "/images/spectra-movie-description.png",
            alt: "Spectra movie description screen for Boys Love Aspen",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "Generated Character Selector Screen",
        navLabel: "Character Selector",
        body: [
          "This Tinder-style swiping screen lets users curate their movie by swiping right on characters, styles, or locations they want, and left on what they don't. The familiar pattern lowers friction and turns customisation into something closer to a game than a form.",
        ],
        images: [
          {
            src: "/images/spectra-character-selector.png",
            alt: "Spectra character selector screen with swipeable character cards",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "Generating Loader",
        body: [
          "While the movie generates, a minimal loader simply reads \"Generating.\" It's deliberately understated, enough to keep users informed and build a little anticipation without getting in the way.",
        ],
        images: [
          {
            src: "/images/spectra-generating-loader.png",
            alt: "Spectra generating loader screen",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "Movie Playback Screen",
        navLabel: "Playback Screen",
        body: [
          "The playback screen uses a blurred, glassmorphic treatment behind the video for the controls and metadata to sit on. It keeps focus on the content itself while still giving the frame around it some presence.",
        ],
        images: [
          {
            src: "/images/spectra-playback.png",
            alt: "Spectra movie playback screen with glassmorphism controls",
            width: 6912,
            height: 4320,
          },
        ],
      },
      {
        heading: "The Process",
        body: [
          "The process started with a user persona and empathy maps to understand who I was designing for. From there I built out the information architecture, which informed the wireframes and, eventually, the final UI. Each step was in service of one thing: making AI-generated movies and series easy to actually create.",
        ],
      },
      {
        heading: "Persona",
        body: [
          "I started by mapping the needs and motivations of Spectra's users (their goals, their frustrations) into a persona: a creative person who loves experimenting with technology, wants to express themselves visually, and wants to tell stories without needing a full production studio behind them.",
        ],
        images: [
          {
            src: "/images/spectra-persona.png",
            alt: "Spectra user persona card for Ben Patel",
            width: 4320,
            height: 2284,
          },
        ],
      },
      {
        heading: "Empathy Maps",
        body: [
          "From there, I built an empathy map (what users said, did, thought, and felt during their creative process) to get past assumptions and design around what they actually needed. It surfaced the real motivations and pain points behind the persona.",
        ],
        images: [
          {
            src: "/images/spectra-empathy-map.png",
            alt: "Spectra empathy map for the Ben persona",
            width: 2560,
            height: 2416,
          },
        ],
      },
      {
        heading: "Ideation",
        body: [
          "Next was the information architecture: organising content and defining the core user pathways so navigation felt obvious rather than learned. That structure is what let users move easily between style selection, character customisation, playback, and discovery.",
        ],
        images: [
          {
            src: "/images/spectra-user-flow.png",
            alt: "Spectra user flow diagram covering sign up, home, and profile paths",
            width: 2560,
            height: 2004,
          },
        ],
      },
      {
        heading: "Wireframes",
        body: [
          "The information architecture became low-fidelity layouts next, focused on a clean interface for movie and series creation, with the key interactions (prompts, character selection, style customization, plot outlining) front and center. Testing flows at this stage, before high-fidelity visuals, made changes cheap.",
          "1. The AI movie creation experience begins with the user writing a prompt.",
          "2. Once a visual aesthetic has been selected, the user selects various aspects of the movie experience through a swiping interface.",
          "3. Once all selections have been made, the movie is generated and begins playing.",
        ],
        images: [
          {
            src: "/images/spectra-wireframes-flow.png",
            alt: "Spectra wireframe flow from welcome screen through to movie playback",
            width: 2332,
            height: 6480,
          },
        ],
      },
      {
        heading: "Reflections",
        body: [
          "Spectra showed me what's possible when generative AI puts users in the seat of author rather than consumer. Structuring the information architecture early made every downstream decision easier, and working on a purely conceptual project taught me how much weight aesthetics have to carry when there's no working product yet: the design has to make the idea's viability feel obvious on its own.",
        ],
      },
    ],
  },
];

export const projects: Project[] = [...projectEntries].sort((a, b) => {
  if (a.slug === "comments-moderation") return -1;
  if (b.slug === "comments-moderation") return 1;
  if (a.slug === "absa-case-management") return -1;
  if (b.slug === "absa-case-management") return 1;
  if (a.slug === "next-of-kin") return -1;
  if (b.slug === "next-of-kin") return 1;
  if (a.slug === "thespectator") return -1;
  if (b.slug === "thespectator") return 1;
  if (a.slug === "creatorshop") return -1;
  if (b.slug === "creatorshop") return 1;
  if (a.slug === "the-scene") return -1;
  if (b.slug === "the-scene") return 1;
  if (a.slug === "thespectator-layout-exploration") return -1;
  if (b.slug === "thespectator-layout-exploration") return 1;
  return 0;
});

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
  video?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "vibe-coding-101-and-figma-make-2",
    title: "Vibe Coding 101 and Figma Make",
    date: "2026-03-08",
    excerpt:
      "Figma Make is like a sketchbook you interact with using English, that moves at the speed of AI generation.",
    video: "/videos/figma-make-widget.mp4",
    image: "/images/cover-vibe-coding-101.png",
    imageAlt: "Abstract chrome sculpture in the shape of a letter",
    imageWidth: 2560,
    imageHeight: 1312,
    body: [
      "If someone asked me to explain Figma Make to them I would tell them its like a sketchbook you interact with using English, that moves at the speed of AI generation.",
      "Wireframes used to be the base level, an entry point into our visual understanding of a piece of software's form and structure. The value of the pencil sketches and the grey boxes in figma has always been speed. \"It's faster than high-fidelity\" \"it can help teams align on ideas early\" all things we learnt in design school, before an era where wireframes would soon feel like more of a tool in a toolbox, and less like the definitive answer to the problem of creating a starting point to align on visual direction early in the design process.",
      "There were so many ideas around how we validate ideas and which tools we reached out for, it all begins to collapse under the rise of generative and agentic design workflows. Suddenly prototyping isn't hidden behind the guarded walls of syntax and advanced Figma or Origami workflows, suddenly English is the prototyping tool of choice, a chat based interaction pattern arguably even more democratic than the GUI as a design interface.",
      "Natural language becomes a tool that blurs, subverts and disrupts various paradigms and assumptions in our conception of how we design interfaces. And so artefacts like wireframes take on a new purpose in the product design process, visual context for an agent in an era where the ceiling for fidelity has been raised, and is being turned upside down and complicated. What's higher fidelity a one-shotted AI prototype with no polish or alignment to our design system or a wireframe with much more accurate design intent. The workflow is now cyborgian, an idea which is inherently postmodern and so lines blur and ideas collapse.",
      "In some workflows, the sketchbook metaphor completely falls apart, take for example how I built Pixel Vault, a tool to help teams store and share code, prompts and prototypes to a shared resource base, think of it as a teams shared second brain for modern UI engineering worklows. I built in 3 days for the Figma Make hackathon, and it's not just a prototype, it… works. It's actual code that works an artefact of a more abstracted workflow, but real nonetheless.",
      "So if you asked me what I thought about Figma Make I would tell you it's the natural conclusion to a shifting cultural context that presents itself as almost like a karmic gift to the designers who grew up on the \"developer ruined the designs\" ux memes and are now lucky enough to have the most high tech genies from frontier tech labs grant them their one and only true wish as product people. To ship with taste, intent and consideration.",
    ],
  },
  {
    slug: "tailwind-the-last-css-framework-3",
    title: "Tailwind the Last CSS Framework?",
    date: "2026-02-28",
    excerpt:
      "Models default to this framework for the art of styling the internet. How did we get here?",
    video: "/videos/tailwind-widget.mp4",
    image: "/images/cover-tailwind-the-last-css-framework.png",
    imageAlt: "Abstract chrome swirl shapes on a light grey background",
    imageWidth: 2560,
    imageHeight: 1312,
    body: [
      "You open up your coding tool of choice, you have some insane idea that you think will optimise your morning routine and maybe just maybe change the world. You tell your agent to have a go at it and it gets to work. You take a look at the syntax because you want to tweak some of the styling yourself so you don't burn through too many tokens on tasks that don't feel worth it \"taste is the moat\" you whisper to yourself as you obsess over border radius, so there you are tweaking utility classes instead of vanilla CSS, how did we get here? Models default to this framework for the art of styling the internet.",
      "The conversation needs us to go back to basics. What is Tailwind? Tailwind is what happened when someone got tired of naming things. Instead of inventing class names and writing CSS in a separate file, you describe your layout inline, in your HTML, using small utility classes that do exactly one thing each. It's verbose in a way that somehow ends up feeling like clarity. It's a design system that speaks like a designer, a set of syntax as rules for quick styling.",
      "So why do models default to Tailwind? and what does this mean for the underlying architecture underneath English as programming abstraction in a new world of programming. Well, there are a couple of reasons why models default to tailwind for one, it's everywhere. Laravel, Vue, Rails, React, even email and React Native. When a model is trained on the collective output of the web, Tailwind shows up more than almost anything else in the styling layer. Statistical likelihood increases, the model reaches for this as the logic prediction, the most likely to work, the thing that will make sense to whoever reads the code next.",
      "But the more interesting reason is why Tailwind became popular in the first place pre-AI, and that's legibility. Tailwind's utility classes map almost directly to design intent. flex, items-center, gap-4 — that reads less like code and more like a design tool in syntax. And so a models doesn't have to invent a styling language or guess at conventions, it just reaches for the one that already sounds like design thinking or at the very least the pattern that has been culturally determined as directionally correct.",
      "And then there's the social reason, the one that matters most. Tailwind solved the problem that no CSS framework before it could — it gave teams a shared vocabulary for styling. The death of obligatory arguing about class names, just a common language everyone agrees on that is as beautiful as it reads. Turns out that's exactly what you need when one of your teammates is a robot.",
    ],
  },
  {
    slug: "dx-as-the-final-ux-meta",
    title: "On Generative UI and DX as the final UX meta",
    date: "2026-03-28",
    excerpt:
      "Non-deterministic UX is an unsolved problem, and Generative UI is about to make it everyone's problem.",
    image: "/images/cover-dx-as-the-final-ux-meta.png",
    imageAlt: "Glowing orange triangle with a blue halo on a black background",
    imageWidth: 2560,
    imageHeight: 1312,
    body: [
      "I remember the first time I experienced good developer experience. I didn't know the term yet, but I felt it and I became obsessed. This was the first time I ever deployed a project to Vercel.",
      "It was so glaringly good and integrated into Git workflows and the UI was so well crafted with so much minimalist attention to detail and intentionality. I was enchanted, not only by the pretty pixels in my deployment platform but by the feeling of being empowered to create and share.",
      "Software is changing. It is now abundant and ubiquitous. A set of patterns and predictions algorithmically predictable to the state of the art intelligence systems. Enter the post chatbot UI hypothesis Generative UI, software that is in a constant state of flux, dynamic, designed with the deepest desire to solve very specific and contextual problems. But a problem arises. Non-deterministic UX is an unsolved pattern. A system in constant flux sounds glamorous, futuristic even, our obsession with \"more\" and novelty could not be more satiated by the idea.",
      "But a bleak reality remains. The socio-cultural artefacts we produce as designers have a massive impact take the $300 million button, a single registration form standing between a user and checkout cost one e-commerce company hundreds of millions before anyone noticed the friction. Or the infinite scroll swallowing whole the ambitions and dreams of millions, an addiction centre in your pocket. Likes and follower counts turn into depression and anxiety. So if humans are in even less control over the interfaces delivered to users, what does a world like that look like in a context where we've begun to understand the virtual can be tragic.",
      "And so in our quest for a more generative and contextual interaction pattern, how much freedom do we give to the opportunities of what could be the form of the interface.",
      "At the core of it all is a problem that spans three layers simultaneously — DX for the agents doing the building, UI for the interfaces they generate, and UX for the humans who ultimately use them. We've collapsed the entire design process into a set of parameters we haven't figured out how to write yet.",
      "New questions arise. What are the parameters for empowering agents to create these interfaces, assuming this is the future. And I guess the answer to that, like most things in life and in working with AI, will depend a whole lot on the context. We've just never had to design for that before.",
    ],
  },
  {
    slug: "on-design-and-the-spectrum-of-technical-ability",
    title: "On abstraction and the spectrum of technical ability",
    date: "2026-02-12",
    excerpt:
      "\"Should designers code?\" is the wrong question — abstraction turned technical ability into a spectrum, and English is its newest layer.",
    image: "/images/cover-spectrum-of-technical-ability.png",
    imageAlt: "Retro dithered green CRT computer illustration on a navy background",
    imageWidth: 2560,
    imageHeight: 1312,
    body: [
      "\"Should designers code?\" If you're anything like me and have been around this industry for a while now, I'm sure that's a question that brings about feelings akin to those you get when a fashion item becomes too trendy and you get visual fatigue from the 22nd pair of Adidas Sambas on your Instagram feed again.",
      "I think this is a conversation in my field that gives me a whole lot of discourse fatigue, because I think it's such a misguided question to begin with and the reality of creation is a bit more messy than the dichotomy of \"designers who code\" vs \"designers who don't\". I mean there are so many different types of developers and that alone tells us that code is a tool that does a lot of jobs, but if we look a bit closer one thing you'll realise is that to some extent it's all a spectrum.",
      "On one end you have designers who aren't interested in shipping any code, maybe they're more interested in other aspects of product design: mapping out flows, information hierarchy, brand identity in product, and so on. On the other end we have design and product engineers, shipping production code and thinking through UI details. In a lot of ways this exists outside of design culture as well, within a spectrum that runs from low level programming all the way up to vibe coders programming in English.",
      "But there is a messy middle that throws the whole notion on its head. To discuss that we first need to talk about abstraction. Abstraction is just a fancy word for how far removed you are from the actual machine. Every programming language ever written has been an attempt to speak less like a computer and more like a human. English is the logical conclusion of that, the final abstraction layer, the one we've been building toward the whole time without knowing it. If English is the hottest new programming language, then jargon becomes the hottest new framework.",
      "The specificity with which you can talk UI is a product design skill that will ultimately matter more, and it's a skill that throws the spectrum of technical ability on its head. If one designer remembers more Tailwind classes and another has a deep understanding of UI components and can prompt with richer context, who would you consider more technical, considering this new abstraction layer is now embedded into the technical paradigm?",
      "So the question shouldn't be whether designers should code or not, but rather how much technical fluency designers should acquire, be it in code or plain English, to create with as much contextual awareness as possible.",
    ],
  },
].sort((a, b) => a.date.localeCompare(b.date));
