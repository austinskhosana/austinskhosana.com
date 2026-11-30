"use client";

import Image from "next/image";
import { BanknotesIcon, UserGroupIcon } from "@heroicons/react/24/solid";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type {
  CSSProperties,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import type { Project } from "@/lib/data";
import { CoverVideo } from "@/components/CoverVideo";
import { useAutoplayVideo } from "@/components/useAutoplayVideo";
import { useIsDesktop } from "@/components/windows/useIsDesktop";
import { Button } from "@/components/quartz/ui/button";
import { Checkbox } from "@/components/quartz/ui/checkbox";
import { ChipButton, ChipGroup } from "@/components/quartz/ui/chip";
import { Input } from "@/components/quartz/ui/input";
import { Panel, PanelBody, PanelHeader, PanelTitle } from "@/components/quartz/ui/panel";
import { Stat, StatDescription, StatValue } from "@/components/quartz/ui/stat";
import { VaultStatusBadge } from "@/components/next-of-kin/VaultPrimitives";

type LightboxImage = { src: string; alt: string; width: number; height: number };
type Rect = { x: number; y: number; width: number; height: number };

function ComponentShowcase() {
  return (
    <div className="quartz mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex min-h-44 items-center justify-center bg-[#f5f5f5] p-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button>Primary action</Button>
          <Button variant="secondary">Secondary</Button>
        </div>
      </div>
      <div className="flex min-h-44 items-center justify-center bg-[#f5f5f5] p-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ChipGroup>
            <ChipButton>All assets</ChipButton>
            <ChipButton>Needs attention</ChipButton>
            <ChipButton count={8}>Recorded</ChipButton>
          </ChipGroup>
        </div>
      </div>
      <div className="flex min-h-44 items-center justify-center bg-[#f5f5f5] p-8">
        <Input aria-label="Search assets" placeholder="Search assets" />
      </div>
      <div className="flex min-h-44 items-center justify-center bg-[#f5f5f5] p-8">
        <label className="flex items-center gap-2 text-sm">
          <Checkbox defaultChecked />
          Mark as reviewed
        </label>
      </div>
      <div className="flex min-h-44 items-center justify-center bg-[#f5f5f5] p-6">
        <Panel aria-label="Recorded value" className="w-full max-w-sm">
          <PanelHeader><PanelTitle className="flex items-center gap-2"><BanknotesIcon aria-hidden="true" className="size-4 shrink-0" />Recorded value</PanelTitle></PanelHeader>
          <PanelBody className="p-4">
            <Stat size="lg"><StatValue>R 9 285 500</StatValue><StatDescription>Across 8 recorded assets</StatDescription></Stat>
          </PanelBody>
        </Panel>
      </div>
      <div className="flex min-h-44 items-center justify-center bg-[#f5f5f5] p-6">
        <Panel aria-label="Family access" className="w-full max-w-sm">
          <PanelHeader><PanelTitle className="flex items-center gap-2"><UserGroupIcon aria-hidden="true" className="size-4 shrink-0" />Family access</PanelTitle></PanelHeader>
          <PanelBody className="p-4 text-sm"><div className="flex items-center justify-between border-b border-line-row py-2"><span>Lerato Mokoena</span><VaultStatusBadge status="Verified" /></div><div className="flex items-center justify-between py-2"><span>Thabo Mokoena</span><VaultStatusBadge status="Pending" /></div></PanelBody>
        </Panel>
      </div>
    </div>
  );
}

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function renderBodyLine(line: string) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  for (const match of line.matchAll(MARKDOWN_LINK)) {
    const [full, text, href] = match;
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(line.slice(lastIndex, index));
    parts.push(
      <a
        key={index}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-foreground underline underline-offset-2 transition-colors hover:text-accent"
      >
        {text}
      </a>,
    );
    lastIndex = index + full.length;
  }
  if (lastIndex < line.length) parts.push(line.slice(lastIndex));
  return parts;
}

function SectionVideo({
  video,
  squareCorners = false,
}: {
  video: {
    src: string;
    alt: string;
    width: number;
    height: number;
    framed?: boolean;
    // Edge-to-edge, cropped, no border/shadow — same treatment as the case
    // study's cover video, for reusing that exact clip within a section.
    fill?: boolean;
    scale?: number;
  };
  squareCorners?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useAutoplayVideo(videoRef);

  if (video.fill) {
    return (
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#f5f5f5]">
        <CoverVideo
          src={video.src}
          alt={video.alt}
          width={video.width}
          height={video.height}
          fill
          scale={video.scale}
        />
      </div>
    );
  }

  if (video.framed) {
    // Same tray size as every other section rectangle (images, cover video).
    // The video sits absolutely within it so its own aspect ratio can never
    // stretch the tray — it just letterboxes to fit, like object-fit: contain.
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5f5f5]">
        <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-12">
          <video
            ref={videoRef}
            src={video.src}
            aria-label={video.alt}
            className={`h-full w-full object-contain ${squareCorners ? "" : "rounded-2xl"}`}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      src={video.src}
      aria-label={video.alt}
      className="h-auto w-full"
      style={{ aspectRatio: `${video.width} / ${video.height}` }}
      autoPlay
      loop
      muted
      playsInline
    />
  );
}

function PosterTicker({ posters }: { posters: { src: string; alt: string }[] }) {
  const track = [...posters, ...posters];
  return (
    <div className="mt-10 flex w-full items-center justify-center bg-[#f5f5f5] py-10 sm:py-14">
      <div
        className="w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 2.5%, black 7%, black 93%, rgba(0,0,0,0.35) 97.5%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 2.5%, black 7%, black 93%, rgba(0,0,0,0.35) 97.5%, transparent 100%)",
        }}
      >
        <div
          className="flex w-max items-center gap-4"
          style={{ animation: "marquee 90s linear infinite" }}
        >
          {track.map((poster, i) => (
            <Image
              key={`${poster.src}-${i}`}
              src={poster.src}
              alt={poster.alt}
              width={324}
              height={405}
              className="h-56 w-auto shrink-0 rounded-lg shadow-lg shadow-black/10 sm:h-72"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const MARGIN = 48;
const DRAG_MARGIN = 8;
const TITLE_BAR_HEIGHT = 41;
const CONTENT_PADDING = 16;
const ENTER_DURATION = 380;
const EXIT_DURATION = 300;

const ZOOM_MIN = 25;
const ZOOM_MAX = 300;
const ZOOM_STEP = 25;

function computeLayout(image: LightboxImage, zoomPercent: number) {
  const maxContentW = window.innerWidth - MARGIN * 2 - CONTENT_PADDING * 2;
  const maxContentH =
    window.innerHeight -
    MARGIN * 2 -
    TITLE_BAR_HEIGHT -
    CONTENT_PADDING * 2;
  const fitScale = Math.min(
    1,
    maxContentW / image.width,
    maxContentH / image.height,
  );
  const baseW = image.width * fitScale;
  const baseH = image.height * fitScale;
  const imgWidth = baseW * (zoomPercent / 100);
  const imgHeight = baseH * (zoomPercent / 100);
  const contentWidth = Math.min(imgWidth, maxContentW);
  const contentHeight = Math.min(imgHeight, maxContentH);
  return {
    imgWidth,
    imgHeight,
    windowWidth: contentWidth + CONTENT_PADDING * 2,
    windowHeight: contentHeight + CONTENT_PADDING * 2 + TITLE_BAR_HEIGHT,
  };
}

function clampRect(rect: Rect): Rect {
  const maxX = Math.max(
    DRAG_MARGIN,
    window.innerWidth - rect.width - DRAG_MARGIN,
  );
  const maxY = Math.max(
    DRAG_MARGIN,
    window.innerHeight - rect.height - DRAG_MARGIN,
  );
  return {
    ...rect,
    x: Math.min(Math.max(rect.x, DRAG_MARGIN), maxX),
    y: Math.min(Math.max(rect.y, DRAG_MARGIN), maxY),
  };
}

function genieVars(rect: Rect, origin: Rect): CSSProperties {
  return {
    "--gtx": `${origin.x - rect.x}px`,
    "--gty": `${origin.y - rect.y}px`,
    "--gsx": origin.width / rect.width,
    "--gsy": origin.height / rect.height,
  } as CSSProperties;
}

function Lightbox({
  image,
  origin,
  onClose,
}: {
  image: LightboxImage | null;
  origin: Rect | null;
  onClose: () => void;
}) {
  const isDesktop = useIsDesktop();
  const [phase, setPhase] = useState<"entering" | "idle" | "closing">(
    "entering",
  );
  const [mountedImage, setMountedImage] = useState<LightboxImage | null>(
    null,
  );
  const [mountedOrigin, setMountedOrigin] = useState<Rect | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);
  const [zoom, setZoom] = useState(100);
  const dragState = useRef<{
    startX: number;
    startY: number;
    origin: Rect;
  } | null>(null);

  if (image && image !== mountedImage && phase !== "closing") {
    setMountedImage(image);
    setMountedOrigin(origin);
    setPhase("entering");
    setZoom(100);
    // The draggable, resizable window chrome (title bar, zoom controls) is a
    // desktop-only affordance — mobile gets a plain full-screen image, which
    // doesn't need a positioned/sized rect at all.
    if (isDesktop) {
      const layout = computeLayout(image, 100);
      setRect(
        clampRect({
          x: (window.innerWidth - layout.windowWidth) / 2,
          y: (window.innerHeight - layout.windowHeight) / 2,
          width: layout.windowWidth,
          height: layout.windowHeight,
        }),
      );
    }
  }

  useEffect(() => {
    if (!mountedImage) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") requestClose();
      if (e.key === "+" || e.key === "=") applyZoom(zoom + ZOOM_STEP);
      if (e.key === "-") applyZoom(zoom - ZOOM_STEP);
      if (e.key === "0") applyZoom(100);
    }
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mountedImage, zoom]);

  if (!mountedImage || (isDesktop && !rect)) return null;

  function requestClose() {
    setPhase("closing");
    onClose();
  }

  function handleAnimationEnd() {
    if (phase === "closing") {
      setMountedImage(null);
      setPhase("idle");
    } else if (phase === "entering") {
      setPhase("idle");
    }
  }

  if (!isDesktop) {
    const mobileAnimationStyle: CSSProperties =
      phase !== "idle"
        ? {
            animation: `${phase === "closing" ? "fade-out" : "fade-in"} ${
              phase === "closing" ? EXIT_DURATION : ENTER_DURATION
            }ms var(--ease-out) forwards`,
          }
        : {};

    return createPortal(
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6"
        style={mobileAnimationStyle}
        onClick={requestClose}
        onAnimationEnd={handleAnimationEnd}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={requestClose}
          className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-lg text-foreground shadow-lg transition-opacity hover:opacity-80"
        >
          ✕
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mountedImage.src}
          alt={mountedImage.alt}
          className="max-h-full max-w-full object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      </div>,
      document.body,
    );
  }

  function applyZoom(nextZoom: number) {
    // Window size is fixed once opened — zoom only resizes the image inside
    // it (scrolling to reveal overflow). Resizing the window on every zoom
    // step would shift the +/- controls out from under the cursor.
    setZoom(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, nextZoom)));
  }

  function handleDragStart(e: ReactPointerEvent) {
    if (phase !== "idle" || !rect) return;
    dragState.current = { startX: e.clientX, startY: e.clientY, origin: rect };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }

  function handleDragMove(e: ReactPointerEvent) {
    if (!dragState.current) return;
    const { startX, startY, origin } = dragState.current;
    setRect(
      clampRect({
        ...origin,
        x: origin.x + (e.clientX - startX),
        y: origin.y + (e.clientY - startY),
      }),
    );
  }

  function handleDragEnd(e: ReactPointerEvent) {
    dragState.current = null;
    (e.currentTarget as Element).releasePointerCapture(e.pointerId);
  }

  if (!rect) return null;

  const layout = computeLayout(mountedImage, zoom);

  const animationStyle: CSSProperties =
    phase !== "idle" && mountedOrigin
      ? {
          ...genieVars(rect, mountedOrigin),
          animation: `${
            phase === "closing" ? "genie-out" : "genie-in"
          } ${phase === "closing" ? EXIT_DURATION : ENTER_DURATION}ms var(--ease-in-out) forwards`,
          transformOrigin: "0 0",
        }
      : {};

  return createPortal(
    <div className="fixed inset-0 z-[100]" onClick={requestClose}>
      <div
        className="absolute flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-2xl shadow-black/20"
        style={{
          left: rect.x,
          top: rect.y,
          width: rect.width,
          height: rect.height,
          ...animationStyle,
        }}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={handleAnimationEnd}
      >
        <div
          className="flex shrink-0 cursor-grab items-center border-b border-border px-4 py-3 active:cursor-grabbing"
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Close"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={requestClose}
              className="h-3 w-3 rounded-full bg-[#ff5f57] transition-opacity hover:opacity-80"
            />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
          </div>
          <span className="flex-1 truncate px-4 text-center font-mono text-xs text-muted select-none">
            {mountedImage.alt}
          </span>
          <div
            className="flex shrink-0 items-center gap-0.5 font-mono text-xs text-muted select-none"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => applyZoom(zoom - ZOOM_STEP)}
              disabled={zoom <= ZOOM_MIN}
              className="flex h-5 w-5 items-center justify-center rounded transition-colors hover:bg-black/5 hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
            >
              −
            </button>
            <button
              type="button"
              aria-label="Reset zoom"
              onClick={() => applyZoom(100)}
              className="w-11 text-center transition-colors hover:text-foreground"
            >
              {zoom}%
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => applyZoom(zoom + ZOOM_STEP)}
              disabled={zoom >= ZOOM_MAX}
              className="flex h-5 w-5 items-center justify-center rounded transition-colors hover:bg-black/5 hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 overflow-auto bg-[#f5f5f5] p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mountedImage.src}
            alt={mountedImage.alt}
            className="m-auto shrink-0 max-w-none"
            style={{ width: layout.imgWidth, height: layout.imgHeight }}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function CaseStudyContent({ project }: { project: Project }) {
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(
    null,
  );
  const [lightboxOrigin, setLightboxOrigin] = useState<Rect | null>(null);

  function openLightbox(
    e: ReactMouseEvent<HTMLButtonElement>,
    img: LightboxImage,
  ) {
    const r = e.currentTarget.getBoundingClientRect();
    setLightboxOrigin({ x: r.x, y: r.y, width: r.width, height: r.height });
    setLightboxImage(img);
  }

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center gap-12 px-6 pt-20 pb-36">
      <header className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <span className="text-sm text-muted">{project.title}</span>
        <h1 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {project.description}
        </h1>
        <div className="mt-4 flex flex-wrap gap-x-16 gap-y-6 font-mono text-sm">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
              Role
            </span>
            <span className="leading-relaxed text-muted">{project.role}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
              Tools
            </span>
            <span className="leading-relaxed text-muted">{project.tools}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
              Skills
            </span>
            <span className="leading-relaxed text-muted">
              {project.tags.join(", ")}
            </span>
          </div>
        </div>
      </header>

      {project.coverVideo && (
        <div
          style={
            project.coverVideoFill &&
            project.coverVideoFitWidth &&
            !project.gamingFrame
              ? {
                  aspectRatio: `${project.coverVideoWidth ?? 1600} / ${project.coverVideoHeight ?? 1000}`,
                }
              : undefined
          }
          className={
            project.coverVideoFill
              ? `${project.coverVideoFitWidth && !project.gamingFrame ? "" : "aspect-[16/10]"} flex w-full items-center justify-center overflow-hidden bg-[#f5f5f5]`
              : "flex aspect-[16/10] w-full items-center justify-center bg-[#f5f5f5] p-8 sm:p-12"
          }
        >
          <CoverVideo
            src={project.coverVideo}
            alt={project.coverVideoAlt ?? project.title}
            width={project.coverVideoWidth ?? 1600}
            height={project.coverVideoHeight ?? 1000}
            fill={project.coverVideoFill}
            fitWidth={project.coverVideoFitWidth}
            scale={project.coverVideoScale}
            bordered={project.coverVideoBordered}
            rounded={false}
            darkBorder={project.coverVideoDarkBorder}
            gamingFrame={project.gamingFrame}
          />
        </div>
      )}

      {!project.coverVideo && project.image === "" && (
        <div className="aspect-[16/10] w-full bg-[#f5f5f5]" />
      )}

      {!project.coverVideo && project.image && (
        <button
          type="button"
          onClick={(e) =>
            openLightbox(e, {
              src: project.image!,
              alt: project.imageAlt ?? project.title,
              width: project.imageWidth ?? 1600,
              height: project.imageHeight ?? 1000,
            })
          }
          aria-label={`View larger image: ${project.imageAlt ?? project.title}`}
          className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#f5f5f5]"
        >
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.title}
            fill
            quality={100}
            className={`${
              project.coverImageScale
                ? "object-contain"
                : "object-cover object-top"
            } transition-opacity duration-150 ease-[var(--ease-out)] group-hover:opacity-90`}
            style={
              project.coverImageScale
                ? { transform: `scale(${project.coverImageScale})` }
                : undefined
            }
            sizes="(min-width: 1120px) 1072px, 100vw"
            loading="eager"
          />
        </button>
      )}

      <div className="flex w-full flex-col gap-12">
        {project.sections.map((section) => (
          <section
            key={section.heading}
            className="flex w-full flex-col items-center gap-4"
          >
            <h2 className="mx-auto w-full max-w-2xl font-display text-xl font-medium tracking-tight">
              {section.heading}
            </h2>
            {section.body.length > 1 ? (
              <ul className="mx-auto flex w-full max-w-2xl flex-col gap-3">
                {section.body.map((line) => (
                  <li
                    key={line}
                    className="font-mono text-sm leading-relaxed text-muted"
                  >
                    {renderBodyLine(line)}
                  </li>
                ))}
              </ul>
            ) : section.body.length === 1 ? (
              <p className="mx-auto w-full max-w-2xl font-mono text-sm leading-relaxed text-muted">
                {renderBodyLine(section.body[0])}
              </p>
            ) : null}

            {section.posterTicker && section.posterTicker.length > 0 && (
              <PosterTicker posters={section.posterTicker} />
            )}

            {section.componentShowcase && <ComponentShowcase />}

            {section.images && section.images.length > 0 && (
              <div
                className={`w-full ${section.sideBySideImages ? "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6" : "flex flex-col"} ${section.tightImages ? "mt-6 gap-4" : "mt-10 gap-16"}`}
              >
                {section.images.map((image) =>
                  image.src === "" ? (
                    <div
                      key={image.alt}
                      className="w-full bg-[#f5f5f5]"
                      style={{ aspectRatio: `${image.width} / ${image.height}` }}
                    />
                  ) : image.framed ? (
                    <button
                      key={image.src}
                      type="button"
                      onClick={(e) =>
                        openLightbox(e, {
                          src: image.src,
                          alt: image.alt,
                          width: image.width,
                          height: image.height,
                        })
                      }
                      aria-label={`View larger image: ${image.alt}`}
                      className={`group relative block aspect-[16/10] w-full overflow-hidden bg-[#f5f5f5] ${image.noHover ? "cursor-default" : "cursor-zoom-in"}`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-12">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          quality={100}
                          style={{
                            transform: `scale(${image.scale ?? 1})`,
                            transformOrigin: "center",
                          }}
                          className={`h-full w-full object-contain ${image.noHover ? "" : "transition-[opacity,transform] duration-150 ease-[var(--ease-out)] group-hover:opacity-90"}`}
                          sizes="(min-width: 1120px) 1072px, 100vw"
                        />
                      </div>
                    </button>
                  ) : (
                    <button
                      key={image.src}
                      type="button"
                      onClick={(e) =>
                        openLightbox(e, {
                          src: image.src,
                          alt: image.alt,
                          width: image.width,
                          height: image.height,
                        })
                      }
                      aria-label={`View larger image: ${image.alt}`}
                      className={`group block cursor-zoom-in ${section.sideBySideImages ? "flex aspect-[4/3] min-w-0 items-center justify-center overflow-hidden bg-[#f5f5f5] p-4 sm:p-8" : "w-full"}`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        quality={100}
                        className={`h-auto w-full transition-opacity duration-150 ease-[var(--ease-out)] group-hover:opacity-90 ${section.sideBySideImages ? "max-h-full object-contain" : ""}`}
                        sizes="(min-width: 1120px) 1072px, 100vw"
                      />
                    </button>
                  ),
                )}
              </div>
            )}

            {section.videos && section.videos.length > 0 && (
              <div className="mt-10 flex w-full flex-col gap-6">
                {section.videos.map((video) => (
                  <SectionVideo
                    key={video.src}
                    video={video}
                    squareCorners={project.squareFramedMedia}
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-3">
          {project.gallery.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={(e) =>
                openLightbox(e, {
                  src: image.src,
                  alt: image.alt,
                  width: image.width,
                  height: image.height,
                })
              }
              aria-label={`View larger image: ${image.alt}`}
              className="group relative block aspect-[9/16] cursor-zoom-in overflow-hidden bg-[#f5f5f5]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                quality={100}
                className="object-cover transition-opacity duration-150 ease-[var(--ease-out)] group-hover:opacity-90"
                sizes="(min-width: 1120px) 341px, (min-width: 640px) 33vw, 100vw"
              />
            </button>
          ))}
        </div>
      )}

      <Lightbox
        image={lightboxImage}
        origin={lightboxOrigin}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
