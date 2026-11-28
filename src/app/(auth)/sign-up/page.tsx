import type { Metadata } from "next";
import { SignUpFlow } from "./SignUpFlow";

export const metadata: Metadata = {
  title: "Register your agency",
  description: "Create a private Roadbook workspace for your travel agency.",
};

export default function SignUpPage() {
  return <SignUpFlow />;
}
