// Bantuan untuk halaman di app/[lang]/: membaca bahasa dari alamat dan membuat metadata.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { type Halaman, type Lang, isLang, tautan } from "@/lib/i18n";
import { kamus } from "@/lib/kamus";

// Bahasa dari parameter [lang]. Selain "id" dan "en": halaman 404.
export async function bahasa(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

// Judul halaman dan tautan ke versi bahasa lainnya (hreflang), untuk mesin pencari.
export async function metaHalaman(params: Promise<{ lang: string }>, halaman: Halaman): Promise<Metadata> {
  const lang = await bahasa(params);
  return {
    ...(halaman ? { title: kamus(lang).meta[halaman] } : {}),
    alternates: {
      canonical: tautan(lang, halaman),
      languages: { id: tautan("id", halaman), en: tautan("en", halaman) },
    },
  };
}
