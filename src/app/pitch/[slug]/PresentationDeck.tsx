"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LogoTicker } from "@/components/LogoTicker";
import { SelectedText } from "@/components/SelectedText";
import { SelectedWaterArtwork } from "@/components/SelectedWaterArtwork";
import {
  useCallback,
  useEffect,
  useState,
  type AnimationEvent as ReactAnimationEvent,
  type CSSProperties,
  type ReactNode,
} from "react";
import { CalEmbed } from "@/app/offer/CalEmbed";
import { LiquidMetalIcon } from "@/app/offer/LiquidMetalIcon";
import type { PitchConfig, StartSlideItem } from "@/lib/pitch-data";
import {
  STACK_TRANSITION,
  type StackTransitionPhase,
} from "@/transitions/stack";
import styles from "./pitch.module.css";
import { KaleDevice } from "./KaleDevice";

const RULER_LABELS = Array.from({ length: 17 }, (_, index) => index * 100);
const FOLDER_LABELS = [
  "Web Design",
  "UX Design",
  "Search Engine Optimisation",
  "Brand identity",
  "Brand messaging",
  "Growth",
  "Product design",
  "Front-end Development",
];

interface PresentationDeckProps {
  config: PitchConfig;
  workCarousel: ReactNode;
}

interface MessageBubbleProps {
  message: string;
  variant: "received" | "sent";
  attribution?: string;
  href?: string;
}

interface StartCompositionProps {
  items: [StartSlideItem, StartSlideItem, StartSlideItem];
}

function MessageBubble({
  message,
  variant,
  attribution,
  href,
}: MessageBubbleProps) {
  const variantClassName =
    variant === "sent"
      ? styles.messageBubbleSent
      : styles.messageBubbleReceived;

  const contents = (
    <>
      <span>{message}</span>
      {attribution && (
        <span className={styles.messageBubbleAttribution}>{attribution}</span>
      )}
    </>
  );

  if (href) {
    return (
      <div className={styles.messageBubbleLinkItem} role="listitem">
        <a
          className={`${styles.messageBubble} ${variantClassName} ${styles.messageBubbleLink}`}
          href={href}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          {contents}
        </a>
      </div>
    );
  }

  return (
    <p
      className={`${styles.messageBubble} ${variantClassName}`}
      role="listitem"
    >
      {contents}
    </p>
  );
}

// Balanced wrapping shortens the lines without shrinking their containing box.
function fitKaleMessages(thread: HTMLDivElement) {
  const messages = Array.from(thread.querySelectorAll<HTMLSpanElement>("p > span"));
  const fit = () => {
    for (const text of messages) text.parentElement!.style.removeProperty("width");
    const widths = messages.map((text) => text.offsetWidth);
    messages.forEach((text, index) => {
      text.parentElement!.style.width = `${widths[index] + 1}px`;
    });
  };

  const observer = new ResizeObserver(fit);
  observer.observe(thread.parentElement!);
  document.fonts.addEventListener("loadingdone", fit);
  return () => {
    observer.disconnect();
    document.fonts.removeEventListener("loadingdone", fit);
  };
}

function StartComposition({ items }: StartCompositionProps) {
  return (
    <div
      className={styles.startCanvas}
      role="list"
      aria-label="Three recommended starting points"
    >
      {items.map((item, index) => (
        <article
          className={styles.startNote}
          role="listitem"
          key={item.title}
        >
          <span className={styles.startNoteNumber}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className={styles.startNoteTitle}>{item.title}</h2>
          <p className={styles.startNoteBody}>{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function PresentationDeck({ config, workCarousel }: PresentationDeckProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [pendingSlide, setPendingSlide] = useState<number | null>(null);
  const [transitionPhase, setTransitionPhase] =
    useState<StackTransitionPhase>("idle");
  const [clock, setClock] = useState({ label: "", iso: "" });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const lastAvailableSlide = config.slides.length - 1;

  const navigateToSlide = useCallback(
    (targetSlide: number) => {
      const nextSlide = Math.max(0, Math.min(targetSlide, lastAvailableSlide));

      if (nextSlide === activeSlide || transitionPhase !== "idle") {
        return;
      }

      if (prefersReducedMotion) {
        setActiveSlide(nextSlide);
        return;
      }

      setPendingSlide(nextSlide);
      setTransitionPhase("leaving");
    },
    [
      activeSlide,
      lastAvailableSlide,
      prefersReducedMotion,
      transitionPhase,
    ],
  );

  const showNextSlide = useCallback(() => {
    navigateToSlide(activeSlide + 1);
  }, [activeSlide, navigateToSlide]);

  const showPreviousSlide = useCallback(() => {
    navigateToSlide(activeSlide - 1);
  }, [activeSlide, navigateToSlide]);

  useEffect(() => {
    const viewerLocale = navigator.languages[0] || navigator.language || "en-US";
    const viewerTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const timeFormatter = new Intl.DateTimeFormat(viewerLocale, {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: viewerTimeZone,
    });

    const updateClock = () => {
      const now = new Date();
      setClock({ label: timeFormatter.format(now), iso: now.toISOString() });
    };

    updateClock();
    const clockInterval = window.setInterval(updateClock, 1000);

    return () => window.clearInterval(clockInterval);
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () => {
      setPrefersReducedMotion(motionPreference.matches);
    };

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);

    return () =>
      motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;

      if (
        event.key === " " &&
        event.target instanceof Element &&
        event.target.closest("[data-pitch-projects] button, [data-slide-control]")
      ) {
        return;
      }

      if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === " "
      ) {
        event.preventDefault();
        showNextSlide();
        return;
      }

      if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowUp" ||
        event.key === "PageUp"
      ) {
        event.preventDefault();
        showPreviousSlide();
        return;
      }

      if (event.key === "Home") {
        event.preventDefault();
        navigateToSlide(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        navigateToSlide(lastAvailableSlide);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lastAvailableSlide, navigateToSlide, showNextSlide, showPreviousSlide]);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        Math.abs(event.deltaY) < 12
      ) {
        return;
      }

      const projectsRegion =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-pitch-projects]")
          : null;

      if (projectsRegion) {
        const { scrollTop, scrollHeight, clientHeight } = projectsRegion;
        const canScroll =
          event.deltaY > 0
            ? scrollTop + clientHeight < scrollHeight - 1
            : scrollTop > 0;

        if (canScroll) return;
      }

      event.preventDefault();

      if (event.deltaY > 0) {
        showNextSlide();
      } else {
        showPreviousSlide();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [showNextSlide, showPreviousSlide]);

  const slide = config.slides[activeSlide];
  const isKale = config.slug === "kale";
  const showSlideControls = config.showSlideControls;

  const renderTitleLine = (line: string, highlightText: string) => {
    const highlightStart = line
      .toLocaleLowerCase()
      .indexOf(highlightText.toLocaleLowerCase());

    if (highlightStart === -1) {
      return line;
    }

    const before = line.slice(0, highlightStart);
    const highlighted = line.slice(
      highlightStart,
      highlightStart + highlightText.length,
    );
    const after = line.slice(highlightStart + highlightText.length);

    return (
      <>
        {before}
        <SelectedText>{highlighted}</SelectedText>
        {after}
      </>
    );
  };

  const handleStackAnimationEnd = (
    event: ReactAnimationEvent<HTMLDivElement>,
  ) => {
    if (event.currentTarget !== event.target) {
      return;
    }

    if (transitionPhase === "leaving") {
      if (pendingSlide === null) {
        setTransitionPhase("idle");
        return;
      }

      setActiveSlide(pendingSlide);
      setTransitionPhase("entering");
      return;
    }

    if (transitionPhase === "entering") {
      setPendingSlide(null);
      setTransitionPhase("idle");
    }
  };

  const stackStyle = {
    "--stack-scale": String(STACK_TRANSITION.scale),
    "--stack-dim": String(STACK_TRANSITION.dim),
    "--stack-leave-duration": `${STACK_TRANSITION.leaveDurationMs}ms`,
    "--stack-enter-duration": `${STACK_TRANSITION.enterDurationMs}ms`,
  } as CSSProperties;

  const stackPageClassName = [
    styles.stackPage,
    slide.type === "blank" ||
    slide.type === "sectionTitle" ||
    slide.type === "brands" ||
    slide.type === "projects" ||
    slide.type === "prototype" ||
    slide.type === "why" ||
    slide.type === "caseStudy" ||
    slide.type === "closing"
      ? styles.stackPageBlank
      : "",
    transitionPhase === "leaving" ? styles.stackPageLeaving : "",
  ]
    .filter(Boolean)
    .join(" ");

  const stackSheetClassName = [
    styles.stackSheet,
    transitionPhase === "leaving" ? styles.stackSheetLeaving : "",
    transitionPhase === "entering" ? styles.stackSheetEntering : "",
  ]
    .filter(Boolean)
    .join(" ");

  const renderSlideFooter = () => (
    <footer className={styles.slideFooter}>
      <p className={styles.documentTitle}>{config.documentTitle}</p>
      <time dateTime={config.isoDate}>{config.displayDate}</time>
      <div className={styles.slideProgress}>
        {slide.type === "cover" && config.coverAdvanceHint && (
          <p className={styles.advanceHint}>{config.coverAdvanceHint}</p>
        )}
        {showSlideControls && (
          <button
            type="button"
            data-slide-control
            className={styles.slideControl}
            aria-label="Previous slide"
            disabled={activeSlide === 0}
            onClick={(event) => {
              event.stopPropagation();
              showPreviousSlide();
            }}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
        )}
        <p
          className={styles.slideCounter}
          aria-label={`Slide ${activeSlide + 1} of ${config.totalSlides}`}
          aria-live="polite"
        >
          {String(activeSlide + 1).padStart(2, "0")} /{" "}
          {String(config.totalSlides).padStart(2, "0")}
        </p>
        {showSlideControls && (
          <button
            type="button"
            data-slide-control
            className={styles.slideControl}
            aria-label="Next slide"
            disabled={activeSlide === lastAvailableSlide}
            onClick={(event) => {
              event.stopPropagation();
              showNextSlide();
            }}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </footer>
  );

  return (
    <div className={styles.pitchPage}>
      <main
        className={styles.deckViewport}
        style={stackStyle}
        onClick={showNextSlide}
        aria-label={`${config.documentTitle} presentation. Use the arrow keys, scroll, or click to advance.`}
      >
        <div className={stackPageClassName}>
          {slide.type !== "prototype" && (
            <div className={styles.ruler} aria-hidden="true">
              <div className={styles.rulerScale}>
                {RULER_LABELS.map((label) => (
                  <span className={styles.rulerTick} key={label}>
                    <span className={styles.rulerLabel}>{label}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {slide.type === "cover" && (
            <time
              className={styles.deckClock}
              dateTime={clock.iso || undefined}
              data-ready={clock.label ? "true" : "false"}
              aria-hidden="true"
            >
              {clock.label || "00:00:00 AM"}
            </time>
          )}

          {slide.type === "cover" && (
            <>
              <aside
                className={styles.presentationWidgets}
                aria-label="Presentation overview"
              >
                {config.widgets.map((widget, index) => (
                  <article
                    className={styles.presentationWidget}
                    key={widget.label}
                  >
                    {index === 0 && (
                      <span
                        className={styles.widgetNotification}
                        aria-label="2 updates"
                      >
                        2
                      </span>
                    )}
                    <span className={styles.widgetMark} aria-hidden="true">
                      <LiquidMetalIcon
                        name={widget.mark}
                        label=""
                        className={styles.widgetMetalIcon}
                        speed={prefersReducedMotion ? 0 : 1}
                        scale={0.82}
                      />
                    </span>
                    <span className={styles.widgetCopy}>
                      <span className={styles.widgetLabel}>{widget.label}</span>
                      <span className={styles.widgetTitle}>{widget.title}</span>
                    </span>
                  </article>
                ))}
              </aside>

              <aside
                className={styles.documentWidget}
                aria-label="Document summary"
              >
                <div
                  className={styles.documentWidgetAccent}
                  aria-hidden="true"
                />
                <p>{config.documentSummary}</p>
              </aside>
            </>
          )}

          {slide.type === "cover" && (
            <section className={styles.coverSlide} aria-labelledby="cover-title">
              <SelectedWaterArtwork
                className={styles.coverArtworkBridge}
                image="/images/pitch/nuanced-cosmos.webp"
                label="Claude Monet’s Water Lilies and Japanese Bridge shown with an animated water treatment"
              />

              <SelectedWaterArtwork
                className={styles.coverArtworkLilies}
                image="/images/pitch/nuanced-water-lilies.webp"
                label="Claude Monet’s water lilies shown with an animated water treatment"
              />

              <div className={styles.coverContent}>
                <h1
                  id="cover-title"
                  className={styles.coverTitle}
                  aria-label={slide.title}
                >
                  {slide.titleLines.map((line) => (
                    <span key={line} aria-hidden="true">
                      {renderTitleLine(line, slide.highlightText)}
                    </span>
                  ))}
                </h1>

                <div
                  className={styles.folderCluster}
                  role="list"
                  aria-label="Design service folders"
                >
                  {(config.folderLabels ?? FOLDER_LABELS).map((label) => (
                    <figure
                      className={styles.serviceFolder}
                      role="listitem"
                      key={label}
                    >
                      <Image
                        className={styles.serviceFolderIcon}
                        src="/images/pitch/macos-folder-blue.png"
                        alt=""
                        width={512}
                        height={512}
                        draggable={false}
                      />
                      <figcaption>{label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "blank" && (
            <section className={styles.blankSlide} aria-label={slide.label}>
              <div
                className={styles.messageThread}
                role="list"
                aria-label="A short introduction from Austin"
              >
                <MessageBubble message="Hi, I’m Austin!" variant="sent" />
                <MessageBubble
                  message="This brand audit covers brand messaging, web design, first-time experience, growth, and SEO."
                  variant="sent"
                />
              </div>
              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "sectionTitle" && (
            <section className={styles.blankSlide} aria-label={slide.label}>
              <div
                key={slide.label}
                ref={isKale ? fitKaleMessages : undefined}
                className={`${styles.messageThread} ${isKale ? styles.kaleThread : styles.sectionTitleThread}`}
                role="list"
                aria-label="Section title"
              >
                {slide.openingMessage && (
                  <MessageBubble message={slide.openingMessage} variant="sent" />
                )}
                <MessageBubble message={slide.label} variant="sent" />
              </div>
              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "prototype" && (
            <section className={styles.projectsSlide} aria-label={slide.label}>
              <KaleDevice src={slide.src} title={slide.label} />
              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "working" && (
            <section
              className={styles.workingSlide}
              aria-labelledby="working-slide-title"
            >
              <div
                className={
                  slide.layout === "audit"
                    ? `${styles.workingSelectionFrame} ${styles.auditSelectionFrame}`
                    : styles.workingSelectionFrame
                }
              >
                <h1
                  id="working-slide-title"
                  className={styles.visuallyHidden}
                >
                  {slide.label}
                </h1>
                <span className={styles.workingSelectionLabel} aria-hidden="true">
                  {slide.label}
                </span>
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleTopLeft}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleTopRight}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleBottomLeft}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleBottomRight}`}
                  aria-hidden="true"
                />

                <div
                  className={styles.workingNotes}
                  role="list"
                  aria-label={
                    slide.layout === "audit" ? "Audit findings" : "What is already working"
                  }
                >
                  {slide.items.map((item, index) => (
                    <article
                      className={styles.workingNote}
                      role="listitem"
                      key={item.eyebrow}
                    >
                      <div className={styles.workingNoteHeader}>
                        <span className={styles.workingNoteNumber}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className={styles.workingNoteEyebrow}>
                          {item.eyebrow}
                        </p>
                      </div>
                      <p className={styles.workingNoteBody}>{item.body}</p>
                    </article>
                  ))}
                </div>
              </div>

              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "messaging" && (
            <section
              className={styles.workingSlide}
              aria-labelledby="messaging-slide-title"
            >
              <div
                className={`${styles.workingSelectionFrame} ${styles.messagingSelectionFrame}`}
              >
                <span className={styles.workingSelectionLabel} aria-hidden="true">
                  {slide.label}
                </span>
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleTopLeft}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleTopRight}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleBottomLeft}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleBottomRight}`}
                  aria-hidden="true"
                />

                <div className={styles.messagingComposition}>
                  <h1
                    id="messaging-slide-title"
                    className={styles.messagingTitle}
                  >
                    {slide.title}
                  </h1>

                  <div
                    className={styles.messagingCards}
                    role="list"
                    aria-label="Current and proposed brand messaging"
                  >
                    {slide.cards.map((card) => (
                      <div
                        className={styles.messagingCardGroup}
                        role="listitem"
                        key={card.eyebrow}
                      >
                        <p className={styles.messagingCardEyebrow}>
                          {card.eyebrow}
                        </p>
                        <article className={styles.messagingCard}>
                          <p className={styles.messagingCardHeadline}>
                            {card.headline}
                          </p>
                          <ul className={styles.messagingCardBullets}>
                            {card.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </article>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "start" && (
            <section
              className={styles.workingSlide}
              aria-labelledby="start-slide-title"
            >
              <div
                className={`${styles.workingSelectionFrame} ${styles.startSelectionFrame}`}
              >
                <h1 id="start-slide-title" className={styles.visuallyHidden}>
                  {slide.label}
                </h1>
                <span className={styles.workingSelectionLabel} aria-hidden="true">
                  {slide.label}
                </span>
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleTopLeft}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleTopRight}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleBottomLeft}`}
                  aria-hidden="true"
                />
                <span
                  className={`${styles.workingSelectionHandle} ${styles.workingSelectionHandleBottomRight}`}
                  aria-hidden="true"
                />

                <StartComposition items={slide.items} />
              </div>

              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "brands" && (
            <section className={styles.blankSlide} aria-label={slide.title}>
              <div className={styles.brandsComposition}>
                <LogoTicker label={slide.title} />
              </div>
              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "projects" && (
            <section className={styles.projectsSlide} aria-label={slide.label}>
              <div
                className={styles.projectsComposition}
                data-pitch-projects
                onClick={(event) => event.stopPropagation()}
              >
                {workCarousel}
              </div>
              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "why" && (
            <section
              className={styles.whySlide}
              aria-labelledby="why-slide-title"
            >
              <div className={styles.whyComposition}>
                <h1 id="why-slide-title" className={styles.whyTitle}>
                  {slide.title}
                </h1>

                <div
                  className={styles.whyCards}
                  role="list"
                  aria-label="Reasons to work with Austin"
                >
                  {slide.items.map((item) => (
                    <article
                      className={styles.whyCard}
                      role="listitem"
                      key={item.title}
                    >
                      <div className={styles.whyIconStage}>
                        <LiquidMetalIcon
                          name={item.icon}
                          label=""
                          className={styles.whyMetalIcon}
                          speed={prefersReducedMotion ? 0 : 1}
                        />
                      </div>
                      <div className={styles.whyCardText}>
                        <h2 className={styles.whyCardTitle}>{item.title}</h2>
                        <p className={styles.whyCardBody}>{item.body}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "caseStudy" && (
            <section className={styles.blankSlide} aria-label={slide.label}>
              <h1 className={styles.visuallyHidden}>{slide.label}</h1>
              <div
                className={`${styles.messageThread} ${styles.caseStudyThread}`}
                role="list"
                aria-label="The Spectator case study"
              >
                {slide.messages.map((message) => (
                  <MessageBubble
                    key={message.message}
                    message={message.message}
                    variant={message.variant}
                    attribution={message.attribution}
                    href={message.href}
                  />
                ))}
              </div>

              {renderSlideFooter()}
            </section>
          )}

          {slide.type === "closing" && (
            <section
              className={styles.closingSlide}
              aria-labelledby="closing-slide-title"
            >
              <header className={styles.closingHeader}>
                <h1 id="closing-slide-title" className={styles.closingTitle}>
                  {slide.title}
                </h1>
                <p className={styles.closingBody}>{slide.body}</p>
              </header>

              <div
                className={styles.closingCalendar}
                aria-label="Book a 15-minute introduction call"
                onClick={(event) => event.stopPropagation()}
              >
                <CalEmbed className={styles.closingCalendarEmbed} />
              </div>

              {renderSlideFooter()}
            </section>
          )}

          <div className={styles.stackDim} aria-hidden="true" />
        </div>

        <div
          className={stackSheetClassName}
          onAnimationEnd={handleStackAnimationEnd}
          aria-hidden="true"
        />
      </main>
    </div>
  );
}
