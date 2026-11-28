import { brandIcon } from "@/lib/brand-icon";

export function GET() {
  return brandIcon({ size: 512, maskable: true });
}
