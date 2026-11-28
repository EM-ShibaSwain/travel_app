import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { BrandPanel } from "@/components/brand/BrandPanel";
import { SignInForm } from "./SignInForm";
import styles from "../auth.module.css";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage() {
  return (
    <div className={styles.page}>
      <main className={styles.formCol}>
        <Logo />
        <div className={styles.center}>
          <SignInForm />
        </div>
        <footer className={styles.footer}>
          <span>© 2026 Roadbook</span>
          <Link href="#">Privacy</Link>
          <Link href="#">Terms</Link>
          <Link href="#">Help</Link>
        </footer>
      </main>
      <BrandPanel />
    </div>
  );
}
