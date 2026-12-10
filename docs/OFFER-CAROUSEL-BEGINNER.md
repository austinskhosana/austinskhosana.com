# Editing the Offer Carousel: Beginner Guide

This guide explains how to change the projects shown on `/offer` and the Selected work slide in the pitch decks.

You only need to edit one main file:

```text
src/app/offer/OfferWorkCarousel.tsx
```

## Add your image first

Put your image in:

```text
public/images/
```

For example, if your file is called `new-project.png`, its website path is:

```text
/images/new-project.png
```

## Add a new project card

In `src/app/offer/OfferWorkCarousel.tsx`, find the `carouselProjects` list.

Before that section, add a project like this:

```ts
const myProject = {
  slug: "my-project",
  title: "My Project",
  comingSoon: true,
  description: "A short sentence explaining what this project is.",
  tags: ["Product Design", "Branding"],
  role: "Product Designer",
  tools: "Figma, Claude Code",
  image: "/images/new-project.png",
  imageAlt: "Preview of My Project",
  imageWidth: 1600,
  imageHeight: 1000,
  sections: [],
};
```

Then add the name `myProject` inside `carouselProjects`:

```ts
const carouselProjects = [
  ...leadingCarouselProjects,
  nimbusCarouselProject,
  ...(spectatorProject ? [spectatorProject] : []),
  myProject,
  // Keep the existing remaining project entries here.
];
```

The position of `myProject` in this list controls where it appears in the carousel.

## Change a project’s name or description

Find the project’s object and edit these lines:

```ts
title: "New project name",
description: "New project description.",
```

The `title` is the bold heading. The `description` is the supporting text beside it.

## Change the order

The first three projects are controlled here:

```ts
const leadingCarouselSlugs = [
  "creatorshop",
  "creatorshop-webgpu-agents",
  "creatorshop-waitlist-car",
];
```

Move those lines up or down to change their order. Keep the quotation marks and commas.

Nimbus comes after those three, and The Spectator comes after Nimbus.

## Make a card say “Coming Soon”

Add this line inside the project object:

```ts
comingSoon: true,
```

The card will no longer be clickable and the cursor will say “Coming Soon.”

## Check your changes

Save the file and check the carousel on `/offer` and the Selected work slide in a pitch deck, such as `/pitch/nuanced`.

If something looks broken, run these commands in the project folder:

```bash
npm run lint
npx tsc --noEmit
```

If both commands finish without an error, the code is valid.

## Quick glossary

- `title`: the project name
- `description`: the supporting sentence
- `image`: the image shown in the card
- `tags`: the small category text
- `comingSoon`: makes the card non-clickable
- `carouselProjects`: the list that controls the carousel order
