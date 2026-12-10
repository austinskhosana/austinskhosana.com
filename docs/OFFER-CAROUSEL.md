# Editing the Offer Carousel

`src/app/offer/OfferWorkCarousel.tsx` defines the projects shown on `/offer` and the Selected work slide in the pitch decks. `src/app/offer/OfferCarousel.tsx` handles carousel navigation.

## Add an image or video

Put assets in the public directory:

- Images: `public/images/`
- Videos: `public/videos/`

Reference them with a root-relative path, for example:

```ts
image: "/images/my-project.png",
```

or:

```ts
coverVideo: "/videos/my-project.mp4",
coverVideoAlt: "A short description of the video",
coverVideoWidth: 1920,
coverVideoHeight: 1080,
```

## Add a carousel item

For a new one-off item, create a `Project` object in `src/app/offer/OfferWorkCarousel.tsx`:

```ts
const myProject: Project = {
  slug: "my-project",
  title: "My Project",
  comingSoon: true,
  description: "A short description of the work.",
  tags: ["Product Design", "Design Engineering"],
  role: "Product Designer",
  tools: "Figma, Claude Code, Codex",
  image: "/images/my-project.png",
  imageAlt: "Preview of My Project",
  imageWidth: 1600,
  imageHeight: 1000,
  sections: [],
};
```

Then add it to the `carouselProjects` array where it should appear:

```ts
const carouselProjects = [
  ...leadingCarouselProjects,
  nimbusCarouselProject,
  ...(spectatorProject ? [spectatorProject] : []),
  myProject,
  // Keep the existing remaining project entries here.
];
```

The order in this array is the order users see when they move through the carousel.

## Reorder existing projects

The first three projects are controlled by `leadingCarouselSlugs`:

```ts
const leadingCarouselSlugs = [
  "creatorshop",
  "creatorshop-webgpu-agents",
  "creatorshop-waitlist-car",
];
```

Change the slug order to change those leading slides. The slug must match a project in `src/lib/data.ts`.

The Nimbus card is inserted immediately after those leading projects. The Spectator card is inserted after Nimbus. Other featured projects follow automatically.

## Make an item non-clickable

Add `comingSoon: true` to the project:

```ts
comingSoon: true,
```

This removes the link and changes the cursor label to “Coming Soon.” Nimbus uses this behavior currently.

## Cycle through multiple images

`src/components/ImageFlip.tsx` is ready for instant image switching. First add an optional `flipImages` field to the `Project` type in `src/lib/data.ts`, then add paths to the project:

```ts
flipImages: [
  "/images/carousel/frame-1.png",
  "/images/carousel/frame-2.png",
  "/images/carousel/frame-3.png",
],
```

In `src/components/ProjectCard.tsx`, render `ImageFlip` before the normal image/video conditions:

```tsx
{project.flipImages?.length ? (
  <ImageFlip
    images={project.flipImages}
    alt={project.imageAlt ?? project.title}
  />
) : project.coverOrb ? (
```

The component switches frames instantly every 1.2 seconds by default. Pass `intervalMs={900}` to change the timing.

## Verify your edit

Run these commands from the project root:

```bash
npm run lint
npx tsc --noEmit
```

Open `/offer` and the Selected work slide in a pitch deck, such as `/pitch/nuanced`. Check the slide order, media sizing, title, description, and cursor behavior.
