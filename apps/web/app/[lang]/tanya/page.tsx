import { bahasa, metaHalaman } from "@/lib/halaman";
import { kamus } from "@/lib/kamus";
import TanyaForm from "./tanya-form";

export function generateMetadata(props: PageProps<"/[lang]/tanya">) {
  return metaHalaman(props.params, "tanya");
}

export default async function TanyaPage(props: PageProps<"/[lang]/tanya">) {
  const lang = await bahasa(props.params);
  const t = kamus(lang).tanya;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-14">
      <div className="flex flex-col gap-3">
        <p className="font-caps text-sm tracking-[0.14em] text-accent">{t.label}</p>
        <h1 className="font-display text-5xl leading-tight">{t.judul}</h1>
        <p className="text-muted">{t.pengantar}</p>
        <p className="text-sm text-muted">{t.privasi}</p>
      </div>
      {siteKey ? (
        <TanyaForm siteKey={siteKey} lang={lang} />
      ) : (
        <p className="border border-rule bg-surface p-4">{t.belumDikonfigurasi}</p>
      )}
    </main>
  );
}
