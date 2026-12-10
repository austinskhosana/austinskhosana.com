import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MemojiAvatar } from "@/components/MemojiAvatar";
import { LogoTicker } from "@/components/LogoTicker";
import { SelectedText } from "@/components/SelectedText";
import { SelectedWaterArtwork } from "@/components/SelectedWaterArtwork";
import styles from "./home.module.css";
import { OfferWorkCarousel } from "./offer/OfferWorkCarousel";

// The memoji video avatar in the hero is hidden for now. The component lives
// in src/components/MemojiAvatar.tsx — flip this to true to bring it back.
const SHOW_HERO_AVATAR = false;

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pt-20 pb-32">
      <section
        className={`${styles.hero} mx-auto flex w-[calc(100%_-_3rem)] min-w-0 max-w-[820px] flex-col items-center gap-8 text-center`}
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
            <h1 className="text-balance font-display text-base leading-snug font-semibold tracking-tight min-[350px]:text-xl min-[385px]:text-2xl">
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

      <section className={styles.work} aria-label="Selected work">
        <OfferWorkCarousel includeHomeProjects />
      </section>
    </div>
  );
}
