// Bahasa dan alamat halaman.
// Indonesia di "/" (alamat lama tidak berubah), Inggris di "/en" dengan nama halaman diterjemahkan.
// Folder di app/[lang]/ memakai nama Indonesia. proxy.ts menerjemahkan alamat Inggris ke folder itu.

export const LANGS = ["id", "en"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(nilai: string): nilai is Lang {
  return (LANGS as readonly string[]).includes(nilai);
}

// "" = Beranda. Sama dengan nama folder di app/[lang]/.
export type Halaman = "" | "konversi" | "kalender" | "validasi" | "tanya";

// Nama halaman di alamat Inggris.
export const SLUG_EN = {
  konversi: "convert",
  kalender: "calendar",
  validasi: "validation",
  tanya: "ask",
} as const satisfies Record<Exclude<Halaman, "">, string>;

// Alamat halaman dalam bahasa tertentu, misalnya ("en", "konversi") -> "/en/convert".
// query boleh berupa "from=gregorian&date=2026-11-05" atau URLSearchParams.
export function tautan(lang: Lang, halaman: Halaman, query?: string | URLSearchParams): string {
  const slug = halaman === "" ? "" : lang === "en" ? SLUG_EN[halaman] : halaman;
  const jalur = lang === "en" ? (slug ? `/en/${slug}` : "/en") : `/${slug}`;
  const q = query ? String(query).replace(/^\?/, "") : "";
  return q ? `${jalur}?${q}` : jalur;
}
