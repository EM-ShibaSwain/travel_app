import { brandIcon } from "@/lib/brand-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS adds its own rounding, so use the full-bleed variant. */
export default function AppleIcon() {
  return brandIcon({ size: 180, maskable: true });
}
