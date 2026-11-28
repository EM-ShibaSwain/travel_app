"use client";

import { useId, useRef, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import { Icon } from "./Icon";
import styles from "./Field.module.css";

type FieldShellProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  error?: string;
  success?: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Label + control + hint/error, wired up with aria-describedby. */
export function FieldShell({ id, label, optional, hint, error, success, aside, className, children }: FieldShellProps) {
  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={styles.label}>
          {label}
          {optional ? <span className={styles.optional}>Optional</span> : null}
        </label>
        {aside}
      </div>
      {children}
      {error ? (
        <p id={`${id}-msg`} className={styles.error} role="alert">
          <Icon name="alert" size={13} />
          {error}
        </p>
      ) : success ? (
        <p id={`${id}-msg`} className={styles.success}>
          <Icon name="check" size={13} />
          {success}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className={styles.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type BaseInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  error?: string;
  success?: string;
  aside?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  mono?: boolean;
  fieldClassName?: string;
};

export function TextField({
  label,
  optional,
  hint,
  error,
  success,
  aside,
  prefix,
  suffix,
  mono,
  fieldClassName,
  className,
  ...input
}: BaseInputProps) {
  const id = useId();
  const described = error || success || hint ? `${id}-msg` : undefined;
  const control = (
    <input
      id={id}
      className={[styles.input, mono ? styles.mono : "", prefix || suffix ? styles.bare : "", className]
        .filter(Boolean)
        .join(" ")}
      aria-invalid={error ? true : undefined}
      aria-describedby={described}
      {...input}
    />
  );
  return (
    <FieldShell
      id={id}
      label={label}
      optional={optional}
      hint={hint}
      error={error}
      success={success}
      aside={aside}
      className={fieldClassName}
    >
      {prefix || suffix ? (
        <div className={[styles.group, error ? styles.groupInvalid : ""].join(" ")}>
          {prefix ? <span className={styles.prefix}>{prefix}</span> : null}
          {control}
          {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
        </div>
      ) : (
        control
      )}
    </FieldShell>
  );
}

export function PasswordField(props: Omit<BaseInputProps, "type" | "suffix">) {
  const [visible, setVisible] = useState(false);
  const { label, optional, hint, error, aside, fieldClassName, className, ...input } = props;
  const id = useId();
  const described = error || hint ? `${id}-msg` : undefined;
  return (
    <FieldShell id={id} label={label} optional={optional} hint={hint} error={error} aside={aside} className={fieldClassName}>
      <div className={styles.passwordWrap}>
        <input
          id={id}
          type={visible ? "text" : "password"}
          className={[styles.input, styles.withToggle, className].filter(Boolean).join(" ")}
          aria-invalid={error ? true : undefined}
          aria-describedby={described}
          {...input}
        />
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
        >
          <Icon name={visible ? "eyeOff" : "eye"} size={17} />
        </button>
      </div>
    </FieldShell>
  );
}

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & {
  label: string;
  options: readonly string[];
  error?: string;
  hint?: ReactNode;
  fieldClassName?: string;
};

export function SelectField({ label, options, error, hint, fieldClassName, ...select }: SelectFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} className={fieldClassName}>
      <div className={styles.selectWrap}>
        <select
          id={id}
          className={[styles.input, styles.select].join(" ")}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-msg` : undefined}
          {...select}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" size={16} className={styles.selectIcon} />
      </div>
    </FieldShell>
  );
}

type OtpInputProps = {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
};

/**
 * One-time code input. A single real input (so typing, paste, backspace and
 * SMS/email autofill all behave natively) drawn as separate digit boxes.
 */
export function OtpInput({ length = 6, value, onChange, invalid, describedBy }: OtpInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");
  const active = Math.min(value.length, length - 1);

  return (
    <div className={styles.otp} onClick={() => inputRef.current?.focus()}>
      <input
        ref={inputRef}
        className={styles.otpInput}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]*"
        maxLength={length}
        value={value}
        aria-label="Verification code"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, length))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {digits.map((d, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={[
            styles.otpBox,
            invalid ? styles.otpInvalid : "",
            focused && i === active ? styles.otpActive : "",
          ].join(" ")}
        >
          {d}
        </span>
      ))}
    </div>
  );
}
