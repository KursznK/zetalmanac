import type { Metadata } from "next";
import { Google_Sans_Code, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang, tautan } from "@/lib/i18n";
import { kamus } from "@/lib/kamus";
import SiteHeader from "../site-header";
import "../globals.css";

// Teks dan antarmuka: Plus Jakarta Sans (Tokotype). Angka dan rumus: Google Sans Code.
// Keduanya berlisensi OFL, diunduh saat build, lalu di-host sendiri oleh Next.js,
// jadi browser pengunjung tidak menghubungi server Google.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});
const sansCode = Google_Sans_Code({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans-code",
  display: "swap",
  adjustFontFallback: false,
});
// Khusus logo: LM Roman 17 (Latin Modern), identitas Zetalmanac sejak awal.
const lmRoman17 = localFont({
  src: "../fonts/lmroman17-regular.otf",
  variable: "--font-lm-roman17",
  display: "swap",
});

// Hanya "id" dan "en". Nilai lain (misalnya /fr) menjadi 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata(props: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLang(lang)) return {};
  const t = kamus(lang).meta;
  return {
    metadataBase: new URL("https://zetalmanac.vercel.app"),
    title: { default: t.situs, template: `%s · ${t.situs}` },
    description: t.deskripsi,
  };
}

// Dijalankan sebelum halaman tampil, supaya tema pilihan pengguna langsung berlaku
// (tanpa kedipan tema terang). Teksnya tetap, tidak memuat input dari pengguna.
const SKRIP_TEMA = `(function(){try{var t=localStorage.getItem("tema");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = kamus(lang);
  const fonts = [jakarta, sansCode, lmRoman17].map((f) => f.variable).join(" ");
  return (
    <html lang={lang} className={`${fonts} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKRIP_TEMA }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg font-sans text-base leading-relaxed text-ink">
        <SiteHeader lang={lang} />
        <div className="flex-1">{children}</div>
        <footer className="mx-auto w-full max-w-5xl px-6">
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-rule pt-7 pb-8 text-sm text-muted">
            <p>{t.footer.lisensi}</p>
            <p className="flex flex-wrap gap-5">
              <a className="tautan" href="https://github.com/KursznK/zetalmanac">
                GitHub
              </a>
              <Link className="tautan" href={tautan(lang, "validasi")}>
                {t.footer.status}
              </Link>
              <Link className="tautan" href={tautan(lang, "tanya")}>
                {t.footer.tanya}
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
