export type StepId = "account" | "agency" | "verify" | "review";

export const STEPS: { id: StepId; title: string; hint: string }[] = [
  { id: "account", title: "Owner account", hint: "Your name and login" },
  { id: "agency", title: "Agency details", hint: "Business, address and tax info" },
  { id: "verify", title: "Verify email", hint: "6-digit code to your inbox" },
  { id: "review", title: "Platform review", hint: "We verify and activate your agency" },
];

export const INDIAN_STATES = [
  "Odisha",
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export const COUNTRIES = ["India"] as const;
