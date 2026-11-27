import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ProjectCard } from "@/components/ProjectCard";
import { MemojiAvatar } from "@/components/MemojiAvatar";
import { LogoTicker } from "@/components/LogoTicker";
import { SelectedText } from "@/components/SelectedText";
import { SelectedWaterArtwork } from "@/components/SelectedWaterArtwork";
import { projects } from "@/lib/data";
import styles from "./home.module.css";

// The memoji video avatar in the hero is hidden for now. The component lives
// in src/components/MemojiAvatar.tsx — flip this to true to bring it back.
const SHOW_HERO_AVATAR = false;

export default function Home() {
  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-24 px-6 pt-20 pb-32">
      <section
        className={`${styles.hero} mx-auto flex w-full min-w-0 max-w-[820px] flex-col items-center gap-8 text-center`}
      >
        <SelectedWaterArtwork
          className={styles.artworkLeft}
          image="/images/pitch/nuanced-water-lilies.webp"
          label="Claude Monet’s water lilies with a live water treatment"
        />
        <SelectedWaterArtwork
          className={styles.artworkRight}
          image="/images/pitch/nuanced-cosmos.webp"
          label="Claude Monet’s Water Lilies and Japanese Bridge with a live water treatment"
        />

        {SHOW_HERO_AVATAR && <MemojiAvatar />}

        <div
          className={`${styles.heroContent} flex w-full min-w-0 flex-col items-center gap-6`}
        >
          <div className="flex w-full min-w-0 flex-col items-center gap-4">
            <h1 className="text-balance font-display text-2xl leading-snug font-semibold tracking-tight">
              Hi, I&apos;m Austin Skhosana
              <br />
              Where <SelectedText>design meets development</SelectedText>
            </h1>
            <p className="max-w-[720px] font-mono text-base leading-snug font-normal text-muted">
              I design and code complex products and the systems behind them:
              <br />
              understanding real workflows, testing assumptions, and working
              <br />
              alongside engineers to turn complexity into clear, useful software.
            </p>
          </div>

          <div className="flex w-full min-w-0 flex-col items-center">
            <CopyEmailButton />
            <LogoTicker />
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1057px] flex-col gap-[100px]">
        {projects
          .filter(
            (project) => !project.hiddenFromHome && !project.hiddenFromPortfolio,
          )
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </section>
    </div>
  );
}
