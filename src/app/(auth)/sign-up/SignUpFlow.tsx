"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button, ButtonLink } from "@/components/ui/Button";
import { OtpInput, PasswordField, SelectField, TextField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import {
  ApiError,
  checkWorkspace,
  registerAgency,
  resendVerification,
  verifyEmail,
  type AgencyDetails,
  type OwnerAccount,
  type RegistrationResult,
} from "@/lib/auth";
import * as v from "@/lib/validation";
import { COUNTRIES, INDIAN_STATES, STEPS, type StepId } from "./steps";
import s from "./signup.module.css";

const EMPTY_OWNER: OwnerAccount = { fullName: "", email: "", mobile: "", password: "" };
const EMPTY_AGENCY: AgencyDetails = {
  agencyName: "",
  workspace: "",
  contactNumber: "",
  businessEmail: "",
  address: "",
  city: "",
  state: "Odisha",
  pinCode: "",
  country: "India",
  gstin: "",
  registrationNumber: "",
  registrationDocument: null,
};

export function SignUpFlow() {
  const [step, setStep] = useState<StepId>("account");
  const [owner, setOwner] = useState<OwnerAccount>(EMPTY_OWNER);
  const [agency, setAgency] = useState<AgencyDetails>(EMPTY_AGENCY);
  const [result, setResult] = useState<RegistrationResult | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const index = STEPS.findIndex((x) => x.id === step);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    headingRef.current?.focus();
  }, [step]);

  const back = () => setStep(STEPS[Math.max(0, index - 1)].id);

  return (
    <div className={s.page}>
      <aside className={s.aside}>
        <Logo />
        <div className={s.intro}>
          <h2 className={s.introTitle}>Register your agency</h2>
          <p className={s.introText}>
            Each agency gets its own private workspace — vehicles, drivers, customers and accounts stay isolated from every
            other agency.
          </p>
        </div>
        <Stepper current={index} owner={owner} agency={agency} />
        <p className={s.asideFoot}>
          Already registered? <Link href="/sign-in">Sign in</Link>
        </p>
      </aside>

      <main className={s.main}>
        <div className={s.mobileBar}>
          {index > 0 && step !== "review" ? (
            <button type="button" className={s.iconBtn} onClick={back} aria-label="Back to previous step">
              <Icon name="arrowLeft" size={20} />
            </button>
          ) : (
            <Link href="/sign-in" className={s.iconBtn} aria-label="Back to sign in">
              <Icon name="arrowLeft" size={20} />
            </Link>
          )}
          <span className={`${s.eyebrow} mono`}>
            STEP {index + 1} OF {STEPS.length}
          </span>
          <span className={s.iconSpacer} />
        </div>
        <div className={s.progress} aria-hidden="true">
          {STEPS.map((x, i) => (
            <span key={x.id} className={i <= index ? s.progressOn : undefined} />
          ))}
        </div>

        <div className={s.body}>
          {step === "account" && (
            <AccountStep
              headingRef={headingRef}
              value={owner}
              onChange={setOwner}
              onNext={() => setStep("agency")}
            />
          )}
          {step === "agency" && (
            <AgencyStep
              headingRef={headingRef}
              value={agency}
              onChange={setAgency}
              onBack={back}
              onSubmit={async () => {
                const res = await registerAgency(owner, agency);
                setResult(res);
                setStep("verify");
              }}
            />
          )}
          {step === "verify" && result && (
            <VerifyStep
              headingRef={headingRef}
              result={result}
              onChangeEmail={() => setStep("account")}
              onVerified={() => setStep("review")}
            />
          )}
          {step === "review" && result && <ReviewStep headingRef={headingRef} result={result} agency={agency} />}
        </div>
      </main>
    </div>
  );
}

/* ---------------------------------- Stepper --------------------------------- */

function Stepper({ current, owner, agency }: { current: number; owner: OwnerAccount; agency: AgencyDetails }) {
  return (
    <ol className={s.stepper} aria-label="Registration progress">
      {STEPS.map((step, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        const detail =
          state === "done" && step.id === "account" && owner.email
            ? `${owner.fullName} · ${owner.email}`
            : state === "done" && step.id === "agency" && agency.agencyName
              ? `${agency.agencyName}${agency.city ? ` · ${agency.city}` : ""}`
              : step.hint;
        return (
          <li key={step.id} className={s.step} aria-current={state === "current" ? "step" : undefined}>
            <div className={s.stepRail}>
              <span className={`${s.dot} ${s[state]}`}>
                {state === "done" ? <Icon name="check" size={13} strokeWidth={2.4} /> : i + 1}
              </span>
              {i < STEPS.length - 1 ? <span className={`${s.line} ${i < current ? s.lineDone : ""}`} /> : null}
            </div>
            <div className={s.stepText}>
              <span className={state === "current" ? s.stepTitleOn : s.stepTitle}>{step.title}</span>
              <span className={s.stepHint}>{detail}</span>
            </div>
            <span className="visually-hidden">{state === "done" ? "Completed" : state === "current" ? "Current step" : "Not started"}</span>
          </li>
        );
      })}
    </ol>
  );
}

/* --------------------------------- Shared bits ------------------------------ */

type HeadingRef = RefObject<HTMLHeadingElement | null>;

function StepHeader({ headingRef, n, title, lead }: { headingRef: HeadingRef; n: number; title: string; lead: ReactNode }) {
  return (
    <header className={s.header}>
      <span className={`${s.eyebrow} ${s.eyebrowDesk} mono`}>STEP {n} OF 4</span>
      <h1 ref={headingRef} tabIndex={-1} className={s.title}>
        {title}
      </h1>
      <p className={s.lead}>{lead}</p>
    </header>
  );
}

/* ------------------------------- Step 1 · Account --------------------------- */

function AccountStep({
  headingRef,
  value,
  onChange,
  onNext,
}: {
  headingRef: HeadingRef;
  value: OwnerAccount;
  onChange: (v: OwnerAccount) => void;
  onNext: () => void;
}) {
  const [errors, setErrors] = useState<v.Errors<OwnerAccount & { terms: string }>>({});
  const [terms, setTerms] = useState(false);

  const set = (key: keyof OwnerAccount) => (val: string) => {
    onChange({ ...value, [key]: val });
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = {
      fullName: v.required(value.fullName, "your full name"),
      email: v.email(value.email),
      mobile: v.mobile(value.mobile),
      password: v.password(value.password),
      terms: terms ? undefined : "Accept the terms to continue.",
    };
    setErrors(next);
    if (!v.hasErrors(next)) onNext();
  }

  return (
    <form className={s.form} onSubmit={submit} noValidate>
      <StepHeader headingRef={headingRef} n={1} title="Create the owner account" lead="You’ll be the agency owner and can invite your team later." />
      <div className={s.grid}>
        <TextField
          fieldClassName={s.full}
          label="Full name"
          placeholder="e.g. Ravi Sahu"
          autoComplete="name"
          value={value.fullName}
          onChange={(e) => set("fullName")(e.target.value)}
          error={errors.fullName}
        />
        <TextField
          label="Email"
          type="email"
          inputMode="email"
          placeholder="you@agency.in"
          autoComplete="email"
          value={value.email}
          onChange={(e) => set("email")(e.target.value)}
          error={errors.email}
        />
        <TextField
          label="Mobile number"
          type="tel"
          inputMode="numeric"
          prefix="+91"
          placeholder="98765 43210"
          autoComplete="tel-national"
          value={value.mobile}
          onChange={(e) => set("mobile")(e.target.value.replace(/[^\d ]/g, "").slice(0, 11))}
          error={errors.mobile}
        />
        <PasswordField
          fieldClassName={s.full}
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={value.password}
          onChange={(e) => set("password")(e.target.value)}
          error={errors.password}
          hint="Use 8 or more characters with letters and numbers."
        />
      </div>
      <div>
        <label className={s.check}>
          <input
            type="checkbox"
            checked={terms}
            onChange={(e) => {
              setTerms(e.target.checked);
              if (errors.terms) setErrors((x) => ({ ...x, terms: undefined }));
            }}
            aria-invalid={errors.terms ? true : undefined}
          />
          <span>
            I agree to the <Link href="#">Terms of Service</Link> and <Link href="#">Privacy Policy</Link>
          </span>
        </label>
        {errors.terms ? (
          <p className={s.inlineError} role="alert">
            {errors.terms}
          </p>
        ) : null}
      </div>
      <div className={s.actions}>
        <ButtonLink href="/sign-in" variant="secondary">
          <Icon name="arrowLeft" />
          Sign in instead
        </ButtonLink>
        <Button type="submit">
          Continue
          <Icon name="arrowRight" />
        </Button>
      </div>
    </form>
  );
}

/* ------------------------------- Step 2 · Agency ---------------------------- */

type WsState = "idle" | "checking" | "available" | "taken";

function AgencyStep({
  headingRef,
  value,
  onChange,
  onBack,
  onSubmit,
}: {
  headingRef: HeadingRef;
  value: AgencyDetails;
  onChange: (v: AgencyDetails) => void;
  onBack: () => void;
  onSubmit: () => Promise<void>;
}) {
  const [errors, setErrors] = useState<v.Errors<AgencyDetails>>({});
  const [wsTouched, setWsTouched] = useState(Boolean(value.workspace));
  const [checked, setChecked] = useState<{ name: string; available: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Availability is derived from the last completed check for the current name.
  const wsInvalid = Boolean(v.workspace(value.workspace));
  const ws: WsState = wsInvalid
    ? "idle"
    : checked?.name === value.workspace
      ? checked.available
        ? "available"
        : "taken"
      : "checking";
  const [formError, setFormError] = useState<string>();

  const set = <K extends keyof AgencyDetails>(key: K, val: AgencyDetails[K]) => {
    onChange({ ...value, [key]: val });
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // Debounced workspace availability check.
  useEffect(() => {
    if (wsInvalid) return;
    const name = value.workspace;
    let cancelled = false;
    const t = setTimeout(async () => {
      const available = await checkWorkspace(name);
      if (!cancelled) setChecked({ name, available });
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [value.workspace, wsInvalid]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(undefined);
    const next: v.Errors<AgencyDetails> = {
      agencyName: v.required(value.agencyName, "your agency name"),
      workspace: v.workspace(value.workspace) ?? (ws === "taken" ? "That address is already taken." : undefined),
      contactNumber: v.mobile(value.contactNumber),
      businessEmail: v.email(value.businessEmail),
      address: v.required(value.address, "the business address"),
      city: v.required(value.city, "a city"),
      pinCode: v.pinCode(value.pinCode),
      gstin: v.gstin(value.gstin ?? ""),
    };
    setErrors(next);
    if (v.hasErrors(next)) return;
    setSubmitting(true);
    try {
      await onSubmit();
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : "Couldn’t submit your registration. Try again.");
      setSubmitting(false);
    }
  }

  const wsMessage =
    ws === "checking" ? undefined : ws === "available" ? `${value.workspace}.roadbook.app is available` : undefined;

  return (
    <form className={s.form} onSubmit={submit} noValidate>
      <StepHeader headingRef={headingRef} n={2} title="Tell us about your agency" lead="This appears on invoices and helps us verify your business." />

      {formError ? (
        <p className={s.formError} role="alert">
          <Icon name="alert" size={15} />
          {formError}
        </p>
      ) : null}

      <div className={s.grid}>
        <TextField
          fieldClassName={s.full}
          label="Agency name"
          placeholder="e.g. Odisha Travels"
          autoComplete="organization"
          value={value.agencyName}
          onChange={(e) => {
            const name = e.target.value;
            onChange({
              ...value,
              agencyName: name,
              workspace: wsTouched ? value.workspace : v.toWorkspace(name.replace(/\s+/g, "")),
            });
            if (errors.agencyName) setErrors((x) => ({ ...x, agencyName: undefined }));
          }}
          error={errors.agencyName}
        />
        <TextField
          fieldClassName={s.full}
          label="Workspace address"
          placeholder="odishatravels"
          suffix=".roadbook.app"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={value.workspace}
          onChange={(e) => {
            setWsTouched(true);
            set("workspace", v.toWorkspace(e.target.value));
          }}
          error={errors.workspace ?? (ws === "taken" ? "That address is already taken — try another." : undefined)}
          success={wsMessage}
          hint={ws === "checking" ? "Checking availability…" : "Your team signs in here. You can add a custom domain later."}
        />
        <TextField
          label="Contact number"
          type="tel"
          inputMode="numeric"
          prefix="+91"
          placeholder="98765 43210"
          value={value.contactNumber}
          onChange={(e) => set("contactNumber", e.target.value.replace(/[^\d ]/g, "").slice(0, 11))}
          error={errors.contactNumber}
        />
        <TextField
          label="Business email"
          type="email"
          inputMode="email"
          placeholder="accounts@agency.in"
          value={value.businessEmail}
          onChange={(e) => set("businessEmail", e.target.value)}
          error={errors.businessEmail}
        />
        <TextField
          fieldClassName={s.full}
          label="Business address"
          placeholder="Building, street, area"
          autoComplete="street-address"
          value={value.address}
          onChange={(e) => set("address", e.target.value)}
          error={errors.address}
        />
        <TextField
          label="City"
          placeholder="Bhubaneswar"
          autoComplete="address-level2"
          value={value.city}
          onChange={(e) => set("city", e.target.value)}
          error={errors.city}
        />
        <SelectField label="State" options={INDIAN_STATES} value={value.state} onChange={(e) => set("state", e.target.value)} />
        <TextField
          label="PIN code"
          inputMode="numeric"
          placeholder="751001"
          mono
          autoComplete="postal-code"
          value={value.pinCode}
          onChange={(e) => set("pinCode", e.target.value.replace(/\D/g, "").slice(0, 6))}
          error={errors.pinCode}
        />
        <SelectField label="Country" options={COUNTRIES} value={value.country} onChange={(e) => set("country", e.target.value)} />
      </div>

      <div className={s.divider} />

      <div className={s.grid}>
        <TextField
          label="GSTIN"
          optional
          placeholder="21ABCDE1234F1Z5"
          mono
          autoCapitalize="characters"
          value={value.gstin}
          onChange={(e) => set("gstin", e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 15))}
          error={errors.gstin}
        />
        <TextField
          label="Business registration no."
          optional
          placeholder="Udyam / trade licence"
          value={value.registrationNumber}
          onChange={(e) => set("registrationNumber", e.target.value)}
        />
        <label className={`${s.upload} ${s.full}`}>
          <span className={s.uploadIcon}>
            <Icon name={value.registrationDocument ? "file" : "upload"} size={18} />
          </span>
          <span className={s.uploadText}>
            <span className={s.uploadTitle}>
              {value.registrationDocument ? value.registrationDocument.name : "Upload registration document"}
            </span>
            <span className={s.uploadHint}>PDF, JPG or PNG up to 10 MB — speeds up verification</span>
          </span>
          <span className={s.uploadAction}>{value.registrationDocument ? "Replace" : "Browse"}</span>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="visually-hidden"
            onChange={(e) => set("registrationDocument", e.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      <div className={s.actions}>
        <Button variant="secondary" onClick={onBack}>
          <Icon name="arrowLeft" />
          Back
        </Button>
        <Button type="submit" loading={submitting}>
          {submitting ? "Submitting…" : "Continue"}
          {!submitting ? <Icon name="arrowRight" /> : null}
        </Button>
      </div>
    </form>
  );
}

/* ------------------------------- Step 3 · Verify ---------------------------- */

function VerifyStep({
  headingRef,
  result,
  onChangeEmail,
  onVerified,
}: {
  headingRef: HeadingRef;
  result: RegistrationResult;
  onChangeEmail: () => void;
  onVerified: () => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [seconds, setSeconds] = useState(45);
  const [resent, setResent] = useState(false);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (code.length < 6) {
      setError("Enter all 6 digits.");
      return;
    }
    setSubmitting(true);
    setError(undefined);
    try {
      await verifyEmail(result.applicationId, code);
      onVerified();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn’t verify the code. Try again.");
      setSubmitting(false);
    }
  }

  async function resend() {
    await resendVerification(result.applicationId);
    setSeconds(45);
    setResent(true);
    setCode("");
  }

  return (
    <form className={`${s.form} ${s.narrow}`} onSubmit={submit} noValidate>
      <span className={s.badgeIcon}>
        <Icon name="mail" size={24} />
      </span>
      <StepHeader
        headingRef={headingRef}
        n={3}
        title="Check your inbox"
        lead={
          <>
            We sent a 6-digit code to <b className={s.strong}>{result.verificationEmail}</b>.{" "}
            <button type="button" className={s.linkBtn} onClick={onChangeEmail}>
              Change
            </button>
          </>
        }
      />
      <div className={s.otpBlock}>
        <OtpInput
          value={code}
          onChange={(c) => {
            setCode(c);
            if (error) setError(undefined);
          }}
          invalid={Boolean(error)}
          describedBy={error ? "otp-error" : undefined}
        />
        {error ? (
          <p id="otp-error" className={s.inlineError} role="alert">
            {error}
          </p>
        ) : null}
      </div>
      <Button type="submit" block loading={submitting}>
        {submitting ? "Verifying…" : "Verify email"}
      </Button>
      <p className={s.muted} aria-live="polite">
        {resent && seconds > 40 ? "A new code is on its way. " : "Didn’t get it? Check spam, or "}
        {seconds > 0 ? (
          <span className={s.strong}>resend in 0:{String(seconds).padStart(2, "0")}</span>
        ) : (
          <button type="button" className={s.linkBtn} onClick={resend}>
            resend the code
          </button>
        )}
      </p>
    </form>
  );
}

/* ------------------------------- Step 4 · Review ---------------------------- */

function ReviewStep({ headingRef, result, agency }: { headingRef: HeadingRef; result: RegistrationResult; agency: AgencyDetails }) {
  const now = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  const timeline: { label: string; meta: string; state: "done" | "now" | "todo" }[] = [
    { label: "Registration submitted", meta: now, state: "done" },
    { label: "Email verified", meta: now, state: "done" },
    { label: "Platform review", meta: "In progress", state: "now" },
    { label: "Workspace activated", meta: "Pending", state: "todo" },
  ];
  return (
    <div className={`${s.form} ${s.narrow}`}>
      <div className={s.reviewCard}>
        <svg viewBox="0 0 120 88" width="120" height="88" role="img" aria-label="Application document with a clock, waiting for review">
          <rect x="18" y="8" width="58" height="72" rx="8" fill="#F6F6F4" stroke="#141517" strokeWidth="1.6" />
          <path d="M30 26h34M30 36h34M30 46h22" stroke="#141517" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M30 60h14" stroke="#C9CACD" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="82" cy="58" r="20" fill="#fff" stroke="#141517" strokeWidth="1.6" />
          <path d="M82 47v11l7 5" fill="none" stroke="#E8590C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div className={s.reviewHead}>
          <span className={`${s.pill} mono`}>
            <span className={s.pillDot} />
            PENDING VERIFICATION
          </span>
          <h1 ref={headingRef} tabIndex={-1} className={s.title}>
            Your agency is under review
          </h1>
          <p className={s.lead}>
            We’re checking the details for <b className={s.strong}>{agency.agencyName}</b>. You’ll get an email at{" "}
            {result.verificationEmail} as soon as your workspace is activated — usually within one business day.
          </p>
        </div>

        <dl className={s.summary}>
          <div>
            <dt>Workspace</dt>
            <dd>{agency.workspace}.roadbook.app</dd>
          </div>
          <div>
            <dt>Application ID</dt>
            <dd className="mono">{result.applicationId}</dd>
          </div>
        </dl>

        <ol className={s.timeline}>
          {timeline.map((t) => (
            <li key={t.label} className={s.tlItem}>
              <span className={`${s.tlMark} ${s[`tl_${t.state}`]}`}>
                {t.state === "done" ? <Icon name="check" size={12} strokeWidth={2.6} /> : t.state === "now" ? <span /> : null}
              </span>
              <span className={t.state === "now" ? s.tlLabelNow : t.state === "todo" ? s.tlLabelTodo : s.tlLabel}>{t.label}</span>
              <span className={t.state === "now" ? s.tlMetaNow : s.tlMeta}>{t.meta}</span>
            </li>
          ))}
        </ol>

        <div className={s.actions}>
          <ButtonLink href="/sign-in" block>
            Go to sign in
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
