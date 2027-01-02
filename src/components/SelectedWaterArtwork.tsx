"use client";

import { useEffect, useState } from "react";
import { preload } from "react-dom";
import { Water } from "@paper-design/shaders-react";
import styles from "./SelectedWaterArtwork.module.css";

interface SelectedWaterArtworkProps {
  className?: string;
  image: string;
  label: string;
}

export function SelectedWaterArtwork({
  className = "",
  image,
  label,
}: SelectedWaterArtworkProps) {
  // The shader only asks for its picture once the page's scripts have run.
  preload(image, { as: "image" });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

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

  return (
    <figure
      className={`${styles.artwork} ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      <Water
        className={styles.shader}
        width="100%"
        height="100%"
        image={image}
        colorBack="#ffffff"
        colorHighlight="#ffffff"
        highlights={0.07}
        layering={0.5}
        edges={0.8}
        waves={0.3}
        caustic={0.1}
        size={1}
        speed={prefersReducedMotion ? 0 : 1}
        scale={0.8}
        fit="contain"
      />
      <span
        className={`${styles.handle} ${styles.handleTopLeft}`}
        aria-hidden="true"
      />
      <span
        className={`${styles.handle} ${styles.handleTopRight}`}
        aria-hidden="true"
      />
      <span
        className={`${styles.handle} ${styles.handleBottomLeft}`}
        aria-hidden="true"
      />
      <span
        className={`${styles.handle} ${styles.handleBottomRight}`}
        aria-hidden="true"
      />
    </figure>
  );
}
