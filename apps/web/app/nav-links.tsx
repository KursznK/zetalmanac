"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { type Halaman, type Lang, tautan } from "@/lib/i18n";
import { kamus } from "@/lib/kamus";

const NAV: Halaman[] = ["", "konversi", "kalender", "validasi", "tanya"];

// Komponen klien karena perlu tahu halaman mana yang sedang dibuka, supaya tautannya
// diberi garis bawah dan aria-current. useSelectedLayoutSegment membaca nama folder di
// bawah app/[lang] (misalnya "konversi"), jadi tetap benar untuk alamat Inggris /en/convert.
export default function NavLinks({ lang }: { lang: Lang }) {
  const segmen = useSelectedLayoutSegment();
  const t = kamus(lang).nav;
  return (
    // Di ponsel: baris sendiri di bawah logo, bisa digeser ke samping. Mulai lebar md: sebaris dengan logo.
    <nav
      aria-label={t.label}
      className="order-3 -mx-2.5 flex basis-full gap-0.5 overflow-x-auto [scrollbar-width:none] md:order-none md:mx-0 md:basis-auto md:gap-1 md:overflow-visible"
    >
      {NAV.map((halaman) => {
        const aktif = halaman === "" ? segmen === null : segmen === halaman;
        return (
          <Link
            key={halaman || "beranda"}
            href={tautan(lang, halaman)}
            aria-current={aktif ? "page" : undefined}
            className={`inline-flex min-h-11 items-center border-b-2 px-2.5 whitespace-nowrap transition-colors hover:bg-white/10 md:px-3 ${
              aktif ? "border-head-accent" : "border-transparent"
            }`}
          >
            {halaman === "" ? t.beranda : t[halaman]}
          </Link>
        );
      })}
    </nav>
  );
}
