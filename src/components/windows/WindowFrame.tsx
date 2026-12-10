"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import type { NavDirection, WindowOrigin } from "./WindowManagerContext";

const MARGIN = 12;
const MIN_WIDTH = 360;
const MIN_HEIGHT = 280;
// Rendered height of the draggable title bar row (border-b + py-3 + text).
// Content components sizing themselves to their own aspect ratio (e.g. a
// plain image preview) need this to size the *window*, since defaultSize
// covers the title bar too, not just the content area below it.
export const TITLE_BAR_HEIGHT = 41;
const CASCADE_STEP = 44;
const CASCADE_CYCLE = 6;
const ENTER_DURATION = 340;
const EXIT_DURATION = 260;
export const NAV_DURATION = 260;
const REDUCED_DURATION = 150;

type Rect = { x: number; y: number; width: number; height: number };
type Phase = "entering" | "idle" | "closing";
type WindowControlTone = "close" | "minimize" | "maximize";

const controlToneClass: Record<WindowControlTone, string> = {
  close: "bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]",
  minimize: "bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]",
  maximize: "bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]",
};

function WindowControlButton({
  label,
  tone,
  symbol,
  onClick,
}: {
  label: string;
  tone: WindowControlTone;
  symbol: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onClick}
      className="group/window-control relative flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-100 ease-[var(--ease-out)] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/30"
    >
      <span
        aria-hidden
        className={`h-3 w-3 rounded-full transition-[filter,opacity] duration-100 group-hover/window-control:brightness-[0.98] group-hover/window-control:opacity-95 ${controlToneClass[tone]}`}
      />
      <span className="pointer-events-none absolute -mt-px text-[8px] leading-none font-semibold text-foreground/45 opacity-0 transition-opacity duration-100 group-hover/window-control:opacity-100">
        {symbol}
      </span>
    </button>
  );
}

function genieVars(rect: Rect, origin: WindowOrigin) {
  return {
    "--gtx": `${origin.x - rect.x}px`,
    "--gty": `${origin.y - rect.y}px`,
    "--gsx": origin.width / rect.width,
    "--gsy": origin.height / rect.height,
  } as CSSProperties;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);
  return reduced;
}

function getDockGutter() {
  const gutter = getComputedStyle(document.body).getPropertyValue("--portfolio-nav-gutter");
  return parseFloat(gutter) || MARGIN;
}

function clampPosition(rect: Rect, dockGutter: number): Rect {
  const maxX = Math.max(dockGutter, window.innerWidth - rect.width - MARGIN);
  const maxY = Math.max(MARGIN, window.innerHeight - rect.height - MARGIN);
  return {
    ...rect,
    x: Math.min(Math.max(rect.x, dockGutter), maxX),
    y: Math.min(Math.max(rect.y, MARGIN), maxY),
  };
}

export function WindowFrame({
  title,
  defaultSize,
  centerX,
  fadeScroll,
  zIndex,
  spawnIndex,
  focused,
  origin,
  navDirection,
  forceClose,
  onClose,
  onFocus,
  onMinimize,
  onContentRef,
  onScrollProgress,
  children,
}: {
  title: string;
  defaultSize: { width: number; height: number };
  centerX?: boolean;
  fadeScroll?: boolean;
  zIndex: number;
  spawnIndex: number;
  focused?: boolean;
  origin?: WindowOrigin;
  navDirection?: NavDirection;
  forceClose?: boolean;
  onClose: () => void;
  onFocus: () => void;
  onMinimize: () => void;
  onContentRef?: (el: HTMLDivElement | null) => void;
  onScrollProgress?: (progress: number) => void;
  children: ReactNode;
}) {
  const [phase, setPhase] = useState<Phase>(() =>
    origin || navDirection ? "entering" : "idle",
  );
  const [rect, setRect] = useState<Rect>(() => {
    const dockGutter = getDockGutter();
    const width = Math.min(
      defaultSize.width,
      window.innerWidth - dockGutter - MARGIN,
    );
    const height = Math.min(defaultSize.height, window.innerHeight - MARGIN * 2);
    const offset = (spawnIndex % CASCADE_CYCLE) * CASCADE_STEP;
    return clampPosition(
      {
        x: (window.innerWidth + dockGutter - width) / 2 + (centerX ? 0 : offset),
        y: Math.max(MARGIN * 3, (window.innerHeight - height) / 2 - 20) + offset,
        width,
        height,
      },
      dockGutter,
    );
  });
  const reducedMotion = usePrefersReducedMotion();
  const [maximized, setMaximized] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const preMaximizeRect = useRef<Rect | null>(null);
  const contentElRef = useRef<HTMLDivElement | null>(null);
  const [scrollEdges, setScrollEdges] = useState({ atTop: true, atBottom: true });

  const updateScrollEdges = useCallback((el: HTMLDivElement) => {
    const atTop = el.scrollTop <= 1;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    setScrollEdges({ atTop, atBottom });
  }, []);

  const setContentEl = useCallback(
    (el: HTMLDivElement | null) => {
      contentElRef.current = el;
      onContentRef?.(el);
      if (el) updateScrollEdges(el);
    },
    [onContentRef, updateScrollEdges],
  );
  const dragState = useRef<{ startX: number; startY: number; origin: Rect } | null>(
    null,
  );
  const resizeState = useRef<{ startX: number; startY: number; origin: Rect } | null>(
    null,
  );

  const handleDragStart = useCallback(
    (e: ReactPointerEvent) => {
      if (maximized || phase !== "idle") return;
      onFocus();
      setDragging(true);
      dragState.current = { startX: e.clientX, startY: e.clientY, origin: rect };
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
    },
    [rect, maximized, phase, onFocus],
  );

  const handleDragMove = useCallback((e: ReactPointerEvent) => {
    if (!dragState.current) return;
    const { startX, startY, origin } = dragState.current;
    setRect(
      clampPosition(
        {
          ...origin,
          x: origin.x + (e.clientX - startX),
          y: origin.y + (e.clientY - startY),
        },
        getDockGutter(),
      ),
    );
  }, []);

  const handleDragEnd = useCallback((e: ReactPointerEvent) => {
    dragState.current = null;
    setDragging(false);
    (e.currentTarget as Element).releasePointerCapture(e.pointerId);
  }, []);

  const handleResizeStart = useCallback(
    (e: ReactPointerEvent) => {
      if (maximized || phase !== "idle") return;
      e.stopPropagation();
      onFocus();
      setResizing(true);
      resizeState.current = { startX: e.clientX, startY: e.clientY, origin: rect };
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
    },
    [rect, maximized, phase, onFocus],
  );

  const handleResizeMove = useCallback((e: ReactPointerEvent) => {
    if (!resizeState.current) return;
    const { startX, startY, origin } = resizeState.current;
    setRect({
      ...origin,
      width: Math.min(
        Math.max(MIN_WIDTH, origin.width + (e.clientX - startX)),
        window.innerWidth - origin.x - MARGIN,
      ),
      height: Math.min(
        Math.max(MIN_HEIGHT, origin.height + (e.clientY - startY)),
        window.innerHeight - origin.y - MARGIN,
      ),
    });
  }, []);

  const handleResizeEnd = useCallback((e: ReactPointerEvent) => {
    resizeState.current = null;
    setResizing(false);
    (e.currentTarget as Element).releasePointerCapture(e.pointerId);
  }, []);

  const toggleMaximize = useCallback(() => {
    if (maximized) {
      setRect(preMaximizeRect.current ?? rect);
      setMaximized(false);
    } else {
      const dockGutter = getDockGutter();
      preMaximizeRect.current = rect;
      setRect({
        x: dockGutter,
        y: 0,
        width: window.innerWidth - dockGutter,
        height: window.innerHeight,
      });
      setMaximized(true);
    }
  }, [rect, maximized]);

  const handleCloseClick = useCallback(() => {
    if (!origin || phase === "closing") {
      onClose();
      return;
    }
    setPhase("closing");
  }, [origin, phase, onClose]);

  // A window without an origin or nav direction can't animate out, so a
  // forced replacement has to be removed immediately — that's an
  // external-system update (telling the manager to drop this window),
  // which is what effects are for.
  useEffect(() => {
    if (forceClose && phase === "idle" && !origin && !navDirection) {
      onClose();
    }
  }, [forceClose, phase, origin, navDirection, onClose]);

  // Windows with an origin or nav direction animate out instead; derive
  // that during render rather than syncing it into state from an effect.
  // Checked regardless of the current phase — a replacement can arrive
  // while a window is still mid-entrance, and forcing it to closing then
  // (rather than only from "idle") is what lets that entrance be
  // interrupted instead of leaving the window stuck replaying it forever.
  const effectivePhase: Phase =
    forceClose && (origin || navDirection) ? "closing" : phase;

  useEffect(() => {
    if (contentElRef.current) updateScrollEdges(contentElRef.current);
  }, [rect.height, maximized, updateScrollEdges]);

  const handleAnimationEnd = useCallback(() => {
    if (effectivePhase === "entering") setPhase("idle");
    else if (effectivePhase === "closing") onClose();
  }, [effectivePhase, onClose]);

  const animationStyle: CSSProperties =
    effectivePhase === "entering"
      ? reducedMotion
        ? {
            animation: `fade-in ${REDUCED_DURATION}ms var(--ease-out) forwards`,
          }
        : navDirection
          ? {
              animation: `case-slide-in-${navDirection} ${NAV_DURATION}ms var(--ease-out) forwards`,
              willChange: "transform, opacity",
            }
          : {
              ...(origin ? genieVars(rect, origin) : null),
              animation: `genie-in ${ENTER_DURATION}ms var(--ease-in-out) forwards`,
              transformOrigin: "0 0",
              willChange: "transform, opacity",
            }
      : effectivePhase === "closing"
        ? reducedMotion
          ? {
              animation: `fade-out ${REDUCED_DURATION}ms var(--ease-out) forwards`,
            }
          : navDirection
            ? {
                animation: `case-slide-out-${navDirection} ${NAV_DURATION}ms var(--ease-out) forwards`,
                willChange: "transform, opacity",
              }
            : {
                ...(origin ? genieVars(rect, origin) : null),
                animation: `genie-out ${EXIT_DURATION}ms var(--ease-in-out) forwards`,
                transformOrigin: "0 0",
                willChange: "transform, opacity",
              }
        : {};

  return (
    <div
      className={`pointer-events-auto absolute flex flex-col overflow-hidden rounded-2xl border bg-white transition-[box-shadow,border-color,filter] duration-200 ease-[var(--ease-out)] ${
        focused
          ? "border-black/15 shadow-2xl shadow-black/18"
          : "border-border shadow-xl shadow-black/8 brightness-[0.985]"
      } ${dragging || resizing ? "shadow-2xl shadow-black/25 brightness-100" : ""}`}
      style={{
        left: rect.x,
        top: rect.y,
        width: rect.width,
        height: rect.height,
        zIndex,
        ...animationStyle,
      }}
      onPointerDown={onFocus}
      onAnimationEnd={handleAnimationEnd}
    >
      <div
        className={`flex shrink-0 cursor-grab items-center border-b px-3 py-2.5 backdrop-blur-xl transition-[background-color,border-color,opacity] duration-200 ease-[var(--ease-out)] active:cursor-grabbing ${
          focused
            ? "border-black/10 bg-white/90"
            : "border-border bg-white/70 opacity-90"
        }`}
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
      >
        <div className="flex items-center gap-2">
          <WindowControlButton
            label="Close"
            tone="close"
            symbol="×"
            onClick={handleCloseClick}
          />
          <WindowControlButton
            label="Minimize"
            tone="minimize"
            symbol="−"
            onClick={onMinimize}
          />
          <WindowControlButton
            label="Maximize"
            tone="maximize"
            symbol="+"
            onClick={toggleMaximize}
          />
        </div>
        <span
          className={`flex-1 text-center font-mono text-xs select-none transition-colors duration-200 ${
            focused ? "text-muted" : "text-subtle"
          }`}
        >
          {title}
        </span>
        <div className="w-[52px]" aria-hidden />
      </div>

      <div className="relative flex-1 overflow-hidden">
        {fadeScroll && (
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-white to-transparent transition-opacity duration-200 ${
              scrollEdges.atTop ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        <div
          ref={setContentEl}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (onScrollProgress) {
              const max = el.scrollHeight - el.clientHeight;
              onScrollProgress(max > 0 ? el.scrollTop / max : 0);
            }
            if (fadeScroll) updateScrollEdges(el);
          }}
          className={`h-full overflow-y-auto overscroll-contain ${
            fadeScroll
              ? "[scrollbar-width:none] pb-16 [&::-webkit-scrollbar]:hidden"
              : ""
          }`}
        >
          {children}
        </div>

        {fadeScroll && (
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-white to-transparent transition-opacity duration-200 ${
              scrollEdges.atBottom ? "opacity-0" : "opacity-100"
            }`}
          />
        )}
      </div>

      {!maximized && (
        <div
          role="presentation"
          onPointerDown={handleResizeStart}
          onPointerMove={handleResizeMove}
          onPointerUp={handleResizeEnd}
          className="absolute right-0 bottom-0 h-5 w-5 cursor-nwse-resize"
        />
      )}
    </div>
  );
}
