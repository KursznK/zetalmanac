"use client";

import Link from "next/link";
import { useSearchParams, useSelectedLayoutSegment } from "next/navigation";
import { type Halaman, type Lang, tautan } from "@/lib/i18n";
import { kamus } from "@/lib/kamus";

const HALAMAN: readonly string[] = ["konversi", "kalender", "validasi", "tanya"];

// Tombol pindah bahasa: membuka halaman yang sama dalam bahasa lain, termasuk isian
// formulirnya (query ?from=...&date=...), supaya hasil konversi tidak hilang.
export default function LanguageToggle({ lang, tanpaQuery = false }: { lang: Lang; tanpaQuery?: boolean }) {
  const segmen = useSelectedLayoutSegment();
  const halaman = (segmen && HALAMAN.includes(segmen) ? segmen : "") as Halaman;
  const tujuan: Lang = lang === "id" ? "en" : "id";
  const t = kamus(lang).bahasa;
  return tanpaQuery ? (
    <Tombol href={tautan(tujuan, halaman)} lang={tujuan} teks={t.tombol} label={t.label} />
  ) : (
    <DenganQuery halaman={halaman} tujuan={tujuan} teks={t.tombol} label={t.label} />
  );
}

function DenganQuery({ halaman, tujuan, teks, label }: { halaman: Halaman; tujuan: Lang; teks: string; label: string }) {
  const query = useSearchParams();
  return <Tombol href={tautan(tujuan, halaman, query.toString())} lang={tujuan} teks={teks} label={label} />;
}

function Tombol({ href, lang, teks, label }: { href: string; lang: Lang; teks: string; label: string }) {
  return (
    <Link
      href={href}
      hrefLang={lang}
      lang={lang}
      aria-label={label}
      title={label}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-current/40 px-3 text-sm font-semibold tracking-[0.06em] transition-colors hover:bg-white/10"
    >
      {teks}
    </Link>
  );
}
