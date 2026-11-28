"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AgencyMark, LogoMark } from "@/components/brand/Logo";
import { VanIllustration } from "@/components/brand/VanIllustration";
import styles from "./loader.module.css";

const MESSAGES = [
  "Syncing today’s bookings, trips and fleet status…",
  "Checking vehicle availability…",
  "Loading drivers and assignments…",
  "Preparing your dashboard…",
];

type Agency = { agencyName: string; agencyInitials: string };

/** Reads the agency saved at sign-in without a hydration mismatch. */
function useAgency(): Agency | null {
  const raw = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem("roadbook.agency"),
    () => null,
  );
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Agency;
  } catch {
    return null;
  }
}

export function WorkspaceLoader() {
  const agency = useAgency();
  const [message, setMessage] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setMessage((m) => (m + 1) % MESSAGES.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <main className={styles.page}>
      <VanIllustration className={styles.art} />

      <div className={styles.copy}>
        {agency ? <AgencyMark initials={agency.agencyInitials} name={agency.agencyName} /> : null}
        <div className={styles.text}>
          <h1 className={styles.title}>Getting your workspace ready</h1>
          <p className={styles.status} aria-live="polite">
            {MESSAGES[message]}
          </p>
        </div>
        <div className={styles.bar} role="progressbar" aria-label="Loading workspace" aria-valuetext="Loading">
          <span />
        </div>
      </div>

      <footer className={styles.footer}>
        <Link href="/sign-in" className={styles.powered}>
          <LogoMark size={16} />
          Powered by Roadbook
        </Link>
      </footer>
    </main>
  );
}
