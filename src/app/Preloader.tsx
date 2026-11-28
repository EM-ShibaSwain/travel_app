"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type CSSProperties } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { VanIllustration } from "@/components/brand/VanIllustration";
import styles from "./loader/loader.module.css";

const SPLASH_MS = 3000;

/** First screen of the site and the installed PWA: brand splash, then sign-in. */
export function Preloader() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/sign-in");
    const t = setTimeout(() => router.replace("/sign-in"), SPLASH_MS);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <main className={styles.page} style={{ "--splash-ms": `${SPLASH_MS}ms` } as CSSProperties}>
      <VanIllustration className={styles.art} />

      <div className={styles.copy}>
        <span className={styles.brand}>
          <LogoMark size={28} />
          Roadbook
        </span>
        <div className={styles.text}>
          <h1 className={styles.title}>Travel agency ERP</h1>
          <p className={styles.status}>Bookings, trips, fleet and invoices in one workspace</p>
        </div>
        <div className={`${styles.bar} ${styles.barTimed}`} role="progressbar" aria-label="Loading Roadbook">
          <span />
        </div>
      </div>

      <footer className={styles.footer}>
        <Link href="/sign-in" className={styles.powered}>
          Skip to sign in
        </Link>
      </footer>
    </main>
  );
}
