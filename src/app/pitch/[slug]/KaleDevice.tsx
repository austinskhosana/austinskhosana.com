"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./pitch.module.css";

// Five CSS pixels per model unit. The tablet-screen mesh spans x = ±117,
// y = -56.7…89.3 in the orthographic view, with 2.5-unit quadratic corners.
const width = 1340;
const height = 1050;

export function KaleDevice({ src, title }: { src: string; title: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = stage.current!;
    const surface = canvas.current!;
    const controller = new AbortController();
    const resize = new ResizeObserver(([{ contentRect }]) => {
      const scale = Math.min(contentRect.width / width, contentRect.height / height);
      container.style.setProperty("--device-scale", String(scale));
    });
    resize.observe(container);

    import("./kaleModel")
      .then(({ renderKale }) => renderKale(surface, controller.signal))
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.warn("Showing the standalone prototype without WebGL.", error);
        setFailed(true);
      });

    return () => {
      controller.abort();
      resize.disconnect();
    };
  }, []);

  return (
    <div className={styles.deviceStage} ref={stage}>
      <div
        className={styles.device}
        style={failed ? undefined : { width, height }}
        data-failed={failed || undefined}
        onClick={(event) => event.stopPropagation()}
        onWheel={(event) => event.stopPropagation()}
      >
        <canvas ref={canvas} aria-hidden="true" />
        <iframe key={src} className={styles.prototypeFrame} title={title} src={src} />
      </div>
    </div>
  );
}
