import Link from "next/link";
import styles from "./Logo.module.css";

type LogoMarkProps = { size?: number; inverted?: boolean };

/** Roadbook mark: a road curve ending at the platform accent dot. */
export function LogoMark({ size = 28, inverted = false }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="28" height="28" rx="8" fill={inverted ? "#ffffff" : "#141517"} />
      <path
        d="M8 21c0-7 12-6 12-13"
        fill="none"
        stroke={inverted ? "#141517" : "#ffffff"}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="8" r="2.6" fill="#E8590C" />
    </svg>
  );
}

export function Logo({ href = "/sign-in" }: { href?: string }) {
  return (
    <Link href={href} className={styles.logo} aria-label="Roadbook home">
      <LogoMark />
      <span className={styles.word}>Roadbook</span>
    </Link>
  );
}

/** Tenant mark shown once an agency workspace is known. */
export function AgencyMark({ initials, name }: { initials: string; name: string }) {
  return (
    <span className={styles.agency}>
      <span className={styles.agencyBadge} aria-hidden="true">
        {initials}
      </span>
      <span className={styles.agencyName}>{name}</span>
    </span>
  );
}
