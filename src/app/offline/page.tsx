import type { Metadata } from "next";
import { LogoMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import styles from "../loader/loader.module.css";

export const metadata: Metadata = {
  title: "You’re offline",
};

/** Served by the service worker when a page can’t be reached. */
export default function OfflinePage() {
  return (
    <main className={styles.page}>
      <LogoMark size={44} />
      <div className={styles.copy}>
        <div className={styles.text}>
          <h1 className={styles.title}>You’re offline</h1>
          <p className={styles.status}>Check your connection. Roadbook will pick up where you left off.</p>
        </div>
        <ButtonLink href="/sign-in" variant="secondary">
          Try again
        </ButtonLink>
      </div>
    </main>
  );
}
