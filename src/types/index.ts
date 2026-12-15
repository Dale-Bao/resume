import type { L } from "@/lib/i18n";

export interface Link {
  title: L;
  href: string;
  thumbnail?: string;
  target?: string;
}
