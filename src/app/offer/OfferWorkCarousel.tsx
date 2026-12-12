import { ProjectCard } from "@/components/ProjectCard";
import { projects, type Project } from "@/lib/data";
import { OfferCarousel } from "./OfferCarousel";
import styles from "./offer.module.css";

const featuredProjects = projects.filter((project) => !project.hiddenFromHome);

const leadingCarouselSlugs = [
  "creatorshop",
  "creatorshop-webgpu-agents",
  "creatorshop-waitlist-car",
];

const leadingCarouselProjects = leadingCarouselSlugs.flatMap((slug) => {
  const project = featuredProjects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

const leadingCarouselSlugSet = new Set(
  leadingCarouselProjects.map((project) => project.slug),
);

const nimbusCarouselProject: Project = {
  slug: "nimbus",
  title: "Nimbus",
  comingSoon: true,
  description:
    "A logo for a ticketing system for AI-powered workflows, a software factory.",
  tags: ["Brand Identity", "AI Systems"],
  role: "Product Designer, Self-led Exploration",
  tools: "Figma, Claude Code, Codex",
  image: "/images/nimbus-logo.png",
  imageAlt: "Nimbus blue cloud logo with a central four-point star",
  imageWidth: 1440,
  imageHeight: 1440,
  coverImageScale: 0.22,
  sections: [],
};

const nextOfKinMobileProject: Project = {
  slug: "next-of-kin-mobile",
  title: "Next of Kin Mobile",
  description:
    "Designing a mobile onboarding flow that introduces the vault, beneficiaries, and reminders.",
  tags: ["Product Design", "Mobile UX"],
  role: "Product Designer",
  tools: "Figma",
  comingSoon: true,
  cursorLabel: "Coming Soon",
  image: "/images/next-of-kin-cover.webp",
  imageAlt:
    "Three Next of Kin mobile onboarding screens featuring beneficiaries, a secure vault, and a reminder clock",
  imageWidth: 2400,
  imageHeight: 1524,
  coverImageScale: 0.72,
  sections: [],
};

const remainingCarouselProjects = featuredProjects.filter(
  (project) => !leadingCarouselSlugSet.has(project.slug),
);
const spectatorProject = remainingCarouselProjects.find(
  (project) => project.slug === "thespectator",
);
const remainingWithoutSpectator = remainingCarouselProjects.filter(
  (project) => project.slug !== "thespectator",
);

const coeditorProject = featuredProjects.find(
  (project) => project.slug === "comments-moderation",
);
const coeditorDashboardImage = coeditorProject?.sections
  .flatMap((section) => section.images ?? [])
  .find((image) => image.src === "/images/coeditor-dashboard.png");

const coeditorDashboardProject: Project | undefined =
  coeditorProject && coeditorDashboardImage
    ? {
        ...coeditorProject,
        title: "Coeditor Dashboard",
        description:
          "A dashboard that helps moderators review, approve, reject, or escalate comments flagged by AI.",
        image: coeditorDashboardImage.src,
        imageAlt: coeditorDashboardImage.alt,
        imageWidth: coeditorDashboardImage.width,
        imageHeight: coeditorDashboardImage.height,
        coverImageScale: 1,
      }
    : undefined;

const carouselProjects = [
  ...leadingCarouselProjects,
  nimbusCarouselProject,
  ...(spectatorProject ? [spectatorProject] : []),
  ...remainingWithoutSpectator.flatMap((project) =>
    project.slug === "next-of-kin"
      ? [
          ...(coeditorDashboardProject ? [coeditorDashboardProject] : []),
          nextOfKinMobileProject,
          project,
        ]
      : [project],
  ),
];

const homeFeaturedProjects = [
  coeditorProject,
  featuredProjects.find((project) => project.slug === "absa-case-management"),
  featuredProjects.find((project) => project.slug === "creatorshop-webgpu-agents"),
  featuredProjects.find((project) => project.slug === "next-of-kin"),
].filter((project) => project !== undefined);

const homeCarouselProjects = [
  ...carouselProjects.slice(0, 1),
  ...homeFeaturedProjects,
  ...carouselProjects
    .slice(1)
    .filter((project) => !homeFeaturedProjects.includes(project)),
];

export function OfferWorkCarousel({
  includeHomeProjects = false,
}: {
  includeHomeProjects?: boolean;
}) {
  const slides = includeHomeProjects
    ? homeCarouselProjects
    : carouselProjects.filter(
        ({ slug }) => slug !== "absa-case-management" && slug !== "next-of-kin",
      );

  return (
    <OfferCarousel>
      {slides.map((project) => (
        <div
          className={styles.projectSlide}
          key={`${project.slug}:${project.image ?? ""}`}
          data-carousel-slide
        >
          <ProjectCard project={project} mediaClassName={styles.projectMedia} />
        </div>
      ))}
    </OfferCarousel>
  );
}
