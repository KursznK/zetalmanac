import { type NextRequest, NextResponse } from "next/server";
import { SLUG_EN } from "@/lib/i18n";

// Peta alamat ke folder app/[lang]/...
//   /konversi           -> /id/konversi      (rewrite: alamat di browser tetap /konversi)
//   /en/convert         -> /en/konversi      (rewrite)
//   /en/konversi        -> /en/convert       (redirect ke alamat Inggris yang benar)
//   /id/konversi        -> /konversi         (redirect: alamat Indonesia tidak memakai /id)
const KE_FOLDER: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_EN).map(([folder, slug]) => [slug, folder]),
);
const KE_SLUG: Record<string, string> = SLUG_EN;

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const bagian = url.pathname.split("/").filter(Boolean);

  if (bagian[0] === "id") {
    url.pathname = `/${bagian.slice(1).join("/")}`;
    return NextResponse.redirect(url, 308);
  }

  if (bagian[0] === "en") {
    const [halaman, ...sisa] = bagian.slice(1);
    if (!halaman) return NextResponse.next(); // /en = Beranda Inggris
    if (Object.hasOwn(KE_FOLDER, halaman)) {
      url.pathname = ["", "en", KE_FOLDER[halaman], ...sisa].join("/");
      return NextResponse.rewrite(url);
    }
    if (Object.hasOwn(KE_SLUG, halaman)) {
      url.pathname = ["", "en", KE_SLUG[halaman], ...sisa].join("/");
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next(); // tidak dikenal: halaman 404
  }

  url.pathname = `/id${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Lewati API (/api diteruskan ke FastAPI oleh next.config.ts), berkas internal Next.js,
  // dan berkas statis (apa pun yang namanya mengandung titik, misalnya favicon.ico).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
