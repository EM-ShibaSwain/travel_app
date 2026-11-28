import styles from "./VanIllustration.module.css";

/** Monoline travel van driving along a road. Animation respects reduced motion. */
export function VanIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 160"
      className={[styles.svg, className].filter(Boolean).join(" ")}
      role="img"
      aria-label="Animated line illustration of a travel van driving along a road"
    >
      <circle cx="292" cy="40" r="15" fill="none" stroke="#E8590C" strokeWidth="1.6" />
      <g className={styles.hills}>
        <path
          d="M0 116 C40 96 80 96 120 110 S200 92 240 106 S320 96 360 110 S440 92 480 106"
          fill="none"
          stroke="#D6D6D0"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
      <path d="M0 136 H360" fill="none" stroke="#141517" strokeWidth="1.6" />
      <g className={styles.road}>
        <path
          d="M0 148h18M40 148h18M80 148h18M120 148h18M160 148h18M200 148h18M240 148h18M280 148h18M320 148h18M360 148h18M400 148h18"
          fill="none"
          stroke="#C9CACD"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <g className={styles.wind}>
        <path d="M78 94h20M70 106h24M84 118h12" fill="none" stroke="#C9CACD" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g className={styles.van}>
        <path
          d="M116 124V86a8 8 0 0 1 8-8h88c5 0 9 2 12 6l18 24c2 3 3 6 3 9v7a4 4 0 0 1-4 4H120a4 4 0 0 1-4-4z"
          fill="#fff"
          stroke="#141517"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <rect x="128" y="88" width="20" height="14" rx="3" fill="#F6F6F4" stroke="#141517" strokeWidth="1.4" />
        <rect x="154" y="88" width="20" height="14" rx="3" fill="#F6F6F4" stroke="#141517" strokeWidth="1.4" />
        <rect x="180" y="88" width="20" height="14" rx="3" fill="#F6F6F4" stroke="#141517" strokeWidth="1.4" />
        <path d="M208 88h7l14 16h-21z" fill="#F6F6F4" stroke="#141517" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M117 112h127" fill="none" stroke="#E8590C" strokeWidth="2" />
        <path d="M205 104v20" fill="none" stroke="#141517" strokeWidth="1.2" />
        <circle cx="240" cy="118" r="1.6" fill="#141517" />
      </g>
      {[146, 220].map((cx) => (
        <g key={cx} className={styles.wheel}>
          <circle cx={cx} cy="128" r="11" fill="#fff" stroke="#141517" strokeWidth="1.6" />
          <path d={`M${cx} 120v16M${cx - 8} 128h16`} fill="none" stroke="#141517" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}
