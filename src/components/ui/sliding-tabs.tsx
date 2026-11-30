"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type SlidingTab = { id: string; label: string; count?: number };

type SlidingTabsProps = {
  tabs: SlidingTab[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
  ariaLabel?: string;
  id?: string;
};

/** Segmented tabs with a sliding active rectangle and arrow-key navigation. */
export function SlidingTabs({
  tabs,
  value,
  defaultValue,
  onChange,
  className,
  ariaLabel = "Views",
  id,
}: SlidingTabsProps) {
  const reduceMotion = useReducedMotion();
  const instanceId = useId();
  const baseId = id ?? instanceId;
  const [internal, setInternal] = useState(defaultValue ?? tabs[0]?.id);
  const current = value ?? internal;
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const list = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ x: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const element = refs.current[current];
      if (element) setIndicator({ x: element.offsetLeft, width: element.offsetWidth });
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [current, tabs]);

  function select(id: string) {
    setInternal(id);
    onChange?.(id);
    refs.current[id]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent) {
    const index = tabs.findIndex((tab) => tab.id === current);
    const next =
      event.key === "ArrowRight" ? (index + 1) % tabs.length
      : event.key === "ArrowLeft" ? (index - 1 + tabs.length) % tabs.length
      : event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
      : -1;

    if (next < 0) return;
    event.preventDefault();
    select(tabs[next].id);
  }

  return (
    <div
      ref={list}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative inline-flex w-fit max-w-full items-center overflow-x-auto rounded-soft bg-selected p-1",
        className,
      )}
    >
      {indicator ? (
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-1 left-0 rounded-inner bg-page"
          initial={false}
          animate={{ x: indicator.x, width: indicator.width }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
        />
      ) : null}
      {tabs.map((tab) => {
        const selected = tab.id === current;
        const tabId = `${baseId}-tab-${tab.id}`;
        const panelId = `${baseId}-panel-${tab.id}`;

        return (
          <button
            key={tab.id}
            id={tabId}
            ref={(element) => {
              refs.current[tab.id] = element;
            }}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => select(tab.id)}
            className={cn(
              "relative z-10 flex min-h-(--control-sm) items-center gap-1.5 rounded-inner px-4 type-label transition-colors duration-(--dur-fast) focus-visible:focus-ring",
              selected ? "text-text-1" : "text-text-2 hover:text-text-1",
            )}
          >
            {tab.label}
            {tab.count !== undefined ? (
              <span className="rounded-inner bg-selected px-1.5 type-label-sm text-text-2 data">
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
