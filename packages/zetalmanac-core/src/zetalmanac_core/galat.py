"""Galat input yang bisa ditampilkan ke pengguna dalam dua bahasa.

GalatInput tetap turunan ValueError dan str(galat) tetap bahasa Indonesia, jadi kode lama
yang menangkap ValueError tidak berubah. API memanggil galat.pesan(lang) untuk bahasa lain.
"""

PESAN: dict[str, dict[str, str]] = {
    "format_tanggal": {
        "id": "Format tanggal harus TAHUN-BULAN-TANGGAL, misalnya 2026-11-05; didapat {teks!r}",
        "en": "Date format must be YEAR-MONTH-DAY, for example 2026-11-05; got {teks!r}",
    },
    "format_maya": {
        "id": "Format Hitungan Panjang harus b.k.t.w.k, misalnya 13.0.14.1.7; didapat {teks!r}",
        "en": "Long Count format must be b.k.t.w.k, for example 13.0.14.1.7; got {teks!r}",
    },
    "kalender": {
        "id": "Kalender harus salah satu dari {pilihan}, didapat {nilai!r}",
        "en": "Calendar must be one of {pilihan}; got {nilai!r}",
    },
    "rentang": {
        "id": "Tanggal di luar rentang yang didukung (tahun 10000 SM sampai 9999 M)",
        "en": "Date is outside the supported range (10000 BCE to 9999 CE)",
    },
    "rentang_tahun": {
        "id": "Tahun di luar rentang yang didukung (10000 SM sampai 9999 M)",
        "en": "Year is outside the supported range (10000 BCE to 9999 CE)",
    },
    "bulan": {
        "id": "Bulan harus 1–12, didapat {bulan}",
        "en": "Month must be 1–12; got {bulan}",
    },
    "tanggal_tidak_ada": {
        "id": "Tanggal{jenis_id} {tanggal} tidak ada (bulan ini {jumlah} hari)",
        "en": "{jenis_en} {tanggal} does not exist (this month has {jumlah} days)",
    },
    "china_rentang": {
        "id": "RD {rd} di luar rentang data kalender China",
        "en": "RD {rd} is outside the Chinese calendar data range",
    },
    "china_hari": {
        "id": "Bulan ini hanya {jumlah} hari, didapat tanggal {hari}",
        "en": "This month has only {jumlah} days; got day {hari}",
    },
    "china_bulan_tidak_ada": {
        "id": "Tahun {tahun} tidak punya bulan {bulan}{kabisat_id}",
        "en": "Year {tahun} has no {kabisat_en}month {bulan}",
    },
    "maya_korelasi": {
        "id": "Korelasi harus salah satu dari {pilihan}, didapat {nilai}",
        "en": "Correlation must be one of {pilihan}; got {nilai}",
    },
    "maya_tidak_valid": {
        "id": "Hitungan Panjang tidak valid: {lc}",
        "en": "Invalid Long Count: {lc}",
    },
    "hijri_skema": {
        "id": "Skema harus salah satu dari {pilihan}, didapat {nilai!r}",
        "en": "Scheme must be one of {pilihan}; got {nilai!r}",
    },
    "hijri_epoch": {
        "id": "Epoch harus salah satu dari {pilihan}, didapat {nilai!r}",
        "en": "Epoch must be one of {pilihan}; got {nilai!r}",
    },
}


class GalatInput(ValueError):
    """Input pengguna tidak valid. `kode` memilih templat di PESAN."""

    def __init__(self, kode: str, **data: object) -> None:
        self.kode = kode
        self.data = data
        super().__init__(self.pesan("id"))

    def pesan(self, lang: str = "id") -> str:
        templat = PESAN[self.kode]
        return templat.get(lang, templat["id"]).format(**self.data)
