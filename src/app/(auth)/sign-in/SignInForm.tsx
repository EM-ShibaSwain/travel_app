"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { PasswordField, TextField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { ApiError, signIn } from "@/lib/auth";
import * as v from "@/lib/validation";
import styles from "../auth.module.css";

type Values = { workspace: string; email: string; password: string };

export function SignInForm() {
  const router = useRouter();
  const [values, setValues] = useState<Values>({ workspace: "", email: "", password: "" });
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<v.Errors<Values>>({});
  const [formError, setFormError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof Values) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  function validate(): v.Errors<Values> {
    return {
      workspace: v.workspace(values.workspace),
      email: v.email(values.email),
      password: values.password ? undefined : "Enter your password.",
    };
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(undefined);
    const next = validate();
    setErrors(next);
    if (v.hasErrors(next)) return;

    setSubmitting(true);
    try {
      const session = await signIn({ ...values, email: values.email.trim(), remember });
      sessionStorage.setItem("roadbook.agency", JSON.stringify(session));
      router.push("/loader");
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : "Couldn’t sign you in. Try again in a moment.");
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.heading}>
        <h1 className={styles.title}>Sign in to your agency</h1>
        <p className={styles.lead}>Welcome back. Enter your details to continue.</p>
      </div>

      {formError ? (
        <p className={styles.formError} role="alert">
          <Icon name="alert" size={15} style={{ marginTop: 2, flex: "none" }} />
          {formError}
        </p>
      ) : null}

      <TextField
        label="Workspace"
        placeholder="your-agency"
        suffix=".roadbook.app"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        autoComplete="organization"
        value={values.workspace}
        onChange={(e) => set("workspace")(v.toWorkspace(e.target.value))}
        error={errors.workspace}
      />

      <TextField
        label="Email"
        type="email"
        placeholder="you@company.com"
        autoComplete="username"
        inputMode="email"
        value={values.email}
        onChange={(e) => set("email")(e.target.value)}
        error={errors.email}
      />

      <PasswordField
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        value={values.password}
        onChange={(e) => set("password")(e.target.value)}
        error={errors.password}
        aside={
          <Link href="#" className={styles.inlineLink}>
            Forgot password?
          </Link>
        }
      />

      <label className={styles.check}>
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
        Keep me signed in on this device
      </label>

      <Button type="submit" block loading={submitting}>
        {submitting ? "Signing in…" : "Sign in"}
      </Button>

      <p className={styles.switch}>
        New to Roadbook? <Link href="/sign-up">Register your agency</Link>
      </p>
    </form>
  );
}
