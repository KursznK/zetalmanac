import Link from "next/link";
import { connection } from "next/server";
import { hariIniDiJakarta, hariPenting, konversi, rdKeIso, type HasilKonversi } from "@/lib/api";
import { bahasa, metaHalaman } from "@/lib/halaman";
import { type Lang, tautan } from "@/lib/i18n";
import { kamus } from "@/lib/kamus";
import DateField from "../date-field";
import { FormatHint, FromField } from "../form-fields";

export function generateMetadata(props: PageProps<"/[lang]">) {
  return metaHalaman(props.params, "");
}

export default async function Home(props: PageProps<"/[lang]">) {
  const lang = await bahasa(props.params);
  const t = kamus(lang);
  await connection(); // "hari ini" berubah setiap hari, jadi halaman dirender saat diminta
  const tanggal = hariIniDiJakarta();
  const [hasil, acara] = await Promise.all([
    konversi({
      from: "gregorian",
      date: tanggal,
      scheme: "II",
      epoch: "civil",
      correlation: "584283",
      leap: false,
      afterSunset: false,
    }, lang),
    hariPenting(tanggal, lang),
  ]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-14 px-6 py-16">
      <section className="flex flex-col gap-5">
        <p className="font-caps text-sm tracking-[0.14em] text-accent">{t.beranda.label}</p>
        <h1 className="font-display text-[2.5rem] leading-tight text-balance sm:text-6xl">
          {t.beranda.judul}
        </h1>
        <p className="max-w-[34em] text-lg text-muted">{t.beranda.pengantar}</p>
        <form
          method="get"
          action={tautan(lang, "konversi")}
          className="border-[3px] border-double border-rule bg-surface p-1.5"
        >
          <div className="flex flex-wrap items-end gap-4 p-5">
            <DateField lang={lang} defaultValue={tanggal} className="flex-[2_1_12rem]" />
            <FromField lang={lang} defaultValue="gregorian" className="flex-[1_1_10rem]" />
            <button
              type="submit"
              className="tombol inline-flex h-12 cursor-pointer items-center gap-2 bg-btn-bg px-6 font-bold text-btn-ink"
            >
              {t.form.konversi}{" "}
              <span className="panah" aria-hidden="true">
                →
              </span>
            </button>
          </div>
          <p className="border-t border-rule px-5 pt-3 pb-2.5 text-sm text-muted">
            <FormatHint lang={lang} />
          </p>
        </form>
      </section>

      <div className="flex flex-wrap gap-8">
        <section
          aria-labelledby="hari-ini"
          className="min-w-0 flex-[999_1_34rem] self-start border border-rule bg-surface"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule px-6 py-4">
            <h2 id="hari-ini" className="font-display text-3xl">
              {t.beranda.hariIni}
            </h2>
            {hasil.ok ? (
              <p className="font-mono text-sm text-muted">
                JDN {hasil.data.jdn} · RD {hasil.data.rd}
              </p>
            ) : null}
          </div>
          {hasil.ok ? (
            <HariIni data={hasil.data} lang={lang} />
          ) : (
            <p role="alert" className="p-6">
              {hasil.pesan}
            </p>
          )}
        </section>

        <section aria-labelledby="berikutnya" className="flex min-w-0 flex-[1_1_18rem] flex-col gap-4">
          <h2 id="berikutnya" className="font-display text-3xl">
            {t.beranda.berikutnya}
          </h2>
          {acara.ok ? (
            <ul className="flex flex-col gap-3">
              {acara.data.map((a) => (
                <li key={a.nama}>
                  <Link
                    href={tautan(lang, "konversi", `from=gregorian&date=${rdKeIso(a.rd)}`)}
                    className="kartu-angkat flex items-center gap-4 border border-rule bg-surface px-5 py-3.5"
                  >
                    <span className="flex min-w-17 flex-col gap-1">
                      <span className="font-display text-4xl leading-none text-accent tabular-nums">
                        {a.hari_lagi === 0 ? t.beranda.hariIni : a.hari_lagi}
                      </span>
                      {a.hari_lagi === 0 ? null : (
                        <span className="font-caps text-[13px] leading-none tracking-[0.08em] text-muted">
                          {t.beranda.hariLagi}
                        </span>
                      )}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-bold">{a.nama}</span>
                      <span className="text-sm text-muted">{a.label}</span>
                    </span>
                    <span className="panah" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="alert">{acara.pesan}</p>
          )}
        </section>
      </div>

      <p className="text-sm text-muted">
        <b>{t.beranda.perhatian}</b>
        <br />
        {t.beranda.perhatianIsi}
      </p>

      <section className="border-y border-rule py-5 text-muted">
        <strong className="text-ink">{t.beranda.mulaiHari}</strong> {t.beranda.mulaiHariIsi}
      </section>

      <section aria-labelledby="cara" className="flex flex-col gap-6">
        <h2 id="cara" className="font-display text-3xl text-balance sm:text-4xl">
          {t.beranda.caraJudul}
        </h2>
        <div className="flex flex-wrap gap-8">
          {t.beranda.cara.map(([judul, isi], i) => (
            <div key={judul} className="flex min-w-0 flex-[1_1_16rem] flex-col gap-2 border-t-2 border-ink pt-4">
              <p className="font-mono text-accent">§{i + 1}</p>
              <h3 className="text-2xl font-semibold">{judul}</h3>
              <p className="text-muted">{isi}</p>
            </div>
          ))}
        </div>
        <Link href={tautan(lang, "validasi")} className="tautan self-start">
          {t.beranda.lihatValidasi}
        </Link>
      </section>
    </main>
  );
}

function HariIni({ data, lang }: { data: HasilKonversi; lang: Lang }) {
  const t = kamus(lang);
  const baris: [string, string, string?][] = [
    [t.hasil.gregorian, `${data.hari}, ${data.gregorian.label}`],
    [t.hasil.julian, data.julian.label],
    [t.hasil.hijri, data.hijri.label, t.beranda.catatanHijri],
    [
      t.hasil.china,
      data.china ? `${data.china.label} · ${data.china.year_ganzhi} (${data.china.year_label})` : "—",
      data.china ? t.beranda.catatanChina(data.china.day_ganzhi) : t.hasil.hanyaChina,
    ],
    [
      t.hasil.maya,
      data.maya.long_count,
      t.beranda.catatanMaya(data.maya.tzolkin, data.maya.haab, data.maya.correlation),
    ],
  ];
  return (
    <dl>
      {baris.map(([judul, utama, catatan]) => (
        <div
          key={judul}
          className="flex flex-wrap gap-x-6 gap-y-1 border-b border-rule px-6 py-4 transition-colors last:border-b-0 hover:bg-chip"
        >
          <dt className="flex-[0_0_10rem] font-caps text-sm tracking-[0.08em] text-muted">{judul}</dt>
          <dd className="flex min-w-0 flex-[1_1_16rem] flex-col">
            <span className="text-xl font-medium">{utama}</span>
            {catatan ? <span className="text-sm text-muted">{catatan}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
