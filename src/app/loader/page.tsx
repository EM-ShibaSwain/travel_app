import type { Metadata } from "next";
import { WorkspaceLoader } from "./WorkspaceLoader";

export const metadata: Metadata = {
  title: "Getting your workspace ready",
};

export default function LoaderPage() {
  return <WorkspaceLoader />;
}
