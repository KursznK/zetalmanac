// Kamus per bahasa. Bisa dipakai di Server Component maupun Client Component
// (isinya kecil, dan fungsi di dalamnya tidak perlu dikirim lewat props).

import type { Lang } from "@/lib/i18n";
import { en } from "./en";
import { id, type Kamus } from "./id";

const KAMUS: Record<Lang, Kamus> = { id, en };

export function kamus(lang: Lang): Kamus {
  return KAMUS[lang];
}

export type { Kamus };
