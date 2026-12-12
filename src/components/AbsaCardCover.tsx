import Image from "next/image";
import styles from "./AbsaCardCover.module.css";

export function AbsaCardCover() {
  return (
    <div className={styles.stage} role="img" aria-label="Red Absa debit card with a gold chip, issued to Austin">
      <div className={styles.card} aria-hidden="true">
        <div className={styles.details}>
          <Image className={styles.logo} src="/logos/absa-debit.png" width={40} height={40} alt="" />
          <span className={styles.type}>Debit</span>
          <svg className={styles.chip} viewBox="0 0 48 38" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round">
              <path d="M16 8h16l-4 5v12l4 5H16l4-5V13z" fill="#ffedb5" fillOpacity=".22" />
              <path d="M16 0v8H0m32-8v8h16M16 38v-8H0m32 8v-8h16" />
              <path d="M0 15h11l5 4h4m8 0h4l5-4h11M0 23h11l5-4m16 0 5 4h11" />
            </g>
          </svg>
          <div className={styles.number}>
            <span>5412</span><span>4816</span><span>2048</span><span>1024</span>
          </div>
          <span className={styles.name}>Austin</span>
          <span className={styles.expiry}><small>VALID THRU</small>01/38</span>
        </div>
      </div>
    </div>
  );
}
