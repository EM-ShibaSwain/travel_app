export type Errors<T> = Partial<Record<keyof T, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_IN = /^[6-9]\d{9}$/;
const PIN_IN = /^[1-9]\d{5}$/;
/** 15-char GSTIN: 2-digit state code, PAN, entity number, Z, checksum. */
const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const WORKSPACE = /^[a-z0-9](?:[a-z0-9-]{1,30}[a-z0-9])$/;

export const required = (v: string, label: string) => (v.trim() ? undefined : `Enter ${label}.`);

export function email(v: string) {
  if (!v.trim()) return "Enter an email address.";
  return EMAIL.test(v.trim()) ? undefined : "Enter a valid email, like name@agency.in.";
}

export function mobile(v: string) {
  const digits = v.replace(/\D/g, "");
  if (!digits) return "Enter a mobile number.";
  return MOBILE_IN.test(digits) ? undefined : "Enter a 10-digit Indian mobile number.";
}

export function pinCode(v: string) {
  if (!v.trim()) return "Enter a PIN code.";
  return PIN_IN.test(v.trim()) ? undefined : "PIN code must be 6 digits.";
}

export function gstin(v: string) {
  if (!v.trim()) return undefined; // optional
  return GSTIN.test(v.trim().toUpperCase()) ? undefined : "GSTIN should be 15 characters, like 21ABCDE1234F1Z5.";
}

export function workspace(v: string) {
  if (!v) return "Choose a workspace address.";
  return WORKSPACE.test(v) ? undefined : "Use 3–32 lowercase letters, numbers or hyphens.";
}

export function password(v: string) {
  if (!v) return "Enter a password.";
  if (v.length < 8) return "Use at least 8 characters.";
  if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return "Mix letters and numbers.";
  return undefined;
}

/** Lowercase, hyphenated subdomain from free text. */
export const toWorkspace = (v: string) =>
  v
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "")
    .replace(/^-+/, "")
    .slice(0, 32);

export const hasErrors = <T,>(errors: Errors<T>) => Object.values(errors).some(Boolean);
