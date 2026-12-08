import Image from "next/image";
import styles from "./LogoTicker.module.css";

const logos = [
  { src: "/logos/trace.png", alt: "Trace" },
  { src: "/logos/spectator.png", alt: "The Spectator" },
  { src: "/logos/unherd.png", alt: "UnHerd" },
  { src: "/logos/johnnie-walker.png", alt: "Johnnie Walker" },
  { src: "/logos/absa.png", alt: "Absa" },
];

export function LogoTicker({
  label = "A few brands I’ve worked with",
}: {
  label?: string;
}) {
  return (
    <div className={styles.brandProof}>
      <p className={styles.brandProofLabel}>{label}</p>
      <div className={styles.brandCloud} aria-label="Selected clients">
        <div className={styles.brandTrack}>
          <div className={styles.brandList}>
            {logos.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={130}
                height={24}
              />
            ))}
          </div>
          <div className={styles.brandList} aria-hidden="true">
            {logos.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt=""
                width={130}
                height={24}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
