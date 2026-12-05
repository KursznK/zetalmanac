import { bahasa, metaHalaman } from "@/lib/halaman";
import { kamus } from "@/lib/kamus";

export function generateMetadata(props: PageProps<"/[lang]/validasi">) {
  return metaHalaman(props.params, "validasi");
}

export default async function ValidasiPage(props: PageProps<"/[lang]/validasi">) {
  const lang = await bahasa(props.params);
  const t = kamus(lang).validasi;
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-14">
      <div className="flex max-w-3xl flex-col gap-3">
        <p className="font-caps text-sm tracking-[0.14em] text-accent">{t.label}</p>
        <h1 className="font-display text-5xl leading-tight">{t.judul}</h1>
        <p className="text-lg text-muted">{t.pengantar}</p>
      </div>

      <section aria-labelledby="status" className="flex flex-col gap-4">
        <h2 id="status" className="font-display text-3xl">
          {t.statusJudul}
        </h2>
        <div className="overflow-x-auto border border-rule bg-surface">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead className="bg-chip font-caps text-sm tracking-[0.08em] text-muted">
              <tr>
                {t.kolom.map((k) => (
                  <th key={k} scope="col" className="px-4 py-3 font-normal">
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.status.map(([kalender, pembanding, tes, status]) => (
                <tr key={kalender} className="border-t border-rule align-top">
                  <th scope="row" className="px-4 py-4 text-lg font-medium">
                    {kalender}
                  </th>
                  <td className="px-4 py-4">{pembanding}</td>
                  <td className="px-4 py-4 font-mono">{tes}</td>
                  <td className="px-4 py-4">
                    <span className="inline-block border border-current px-2.5 py-0.5 text-sm font-bold whitespace-nowrap text-accent">
                      {status === "terverifikasi" ? t.terverifikasi : t.teruji}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted">
          <strong className="text-ink">{t.definisiTerverifikasi}</strong>
          {t.definisiTerverifikasiIsi} <strong className="text-ink">{t.definisiTeruji}</strong>
          {t.definisiTerujiIsi}
        </p>
      </section>

      <section aria-labelledby="pengecualian" className="flex flex-col gap-4">
        <h2 id="pengecualian" className="font-display text-3xl">
          {t.hkoJudul}
        </h2>
        <dl className="flex flex-col">
          {t.hko.map(([tanggal, alasan]) => (
            <div key={tanggal} className="flex flex-col gap-1 border-b border-rule py-4">
              <dt className="text-lg font-semibold">{tanggal}</dt>
              <dd className="text-muted">{alasan}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted">{t.hkoCatatan}</p>
      </section>

      <section aria-labelledby="lapis" className="flex flex-col gap-4">
        <h2 id="lapis" className="font-display text-3xl">
          {t.lapisJudul}
        </h2>
        <ol className="flex flex-wrap gap-5">
          {t.lapis.map(([judul, isi], i) => (
            <li key={judul} className="flex min-w-0 flex-[1_1_11rem] flex-col gap-1 border-t-2 border-ink pt-3">
              <span className="font-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
              <strong className="text-xl font-semibold">{judul}</strong>
              <span className="text-sm text-muted">{isi}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="sumber" className="flex flex-col gap-3">
        <h2 id="sumber" className="font-display text-3xl">
          {t.sumberJudul}
        </h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted">
          <li>
            {t.sumberReingoldSebelum} <em>{t.sumberReingoldBuku}</em> {t.sumberReingoldSesudah}
          </li>
          <li>{t.sumberIcu}</li>
          <li>{t.sumberSkyfield}</li>
          <li>
            {t.sumberHkoSebelum}
            <a className="underline" href="https://www.hko.gov.hk/en/gts/time/conversion1_text.htm">
              {t.sumberHkoTautan}
            </a>
            {t.sumberHkoSesudah}
          </li>
        </ul>
      </section>
    </main>
  );
}
