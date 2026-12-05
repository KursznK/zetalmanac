"""Teks yang tampil ke pengguna, dalam bahasa Indonesia ("id") dan Inggris ("en").

Hanya nama dan kata. Angka dan nama asli (ganzhi, Tzolk'in, Haab') tidak diterjemahkan.
"""

from typing import Literal

Lang = Literal["id", "en"]
LANGS: tuple[Lang, ...] = ("id", "en")

HARI = {
    "id": ("Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"),
    "en": (
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
    ),
}

BULAN = {
    "id": (
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
    ),
    "en": (
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ),
}

BULAN_HIJRI = {
    "id": (
        "Muharam",
        "Safar",
        "Rabiulawal",
        "Rabiulakhir",
        "Jumadilawal",
        "Jumadilakhir",
        "Rajab",
        "Syakban",
        "Ramadan",
        "Syawal",
        "Zulkaidah",
        "Zulhijah",
    ),
    "en": (
        "Muharram",
        "Safar",
        "Rabi' al-Awwal",
        "Rabi' al-Thani",
        "Jumada al-Ula",
        "Jumada al-Akhirah",
        "Rajab",
        "Sha'ban",
        "Ramadan",
        "Shawwal",
        "Dhu al-Qa'dah",
        "Dhu al-Hijjah",
    ),
}

# Urutan cabang bumi: 子 tikus, 丑 kerbau, ... 亥 babi.
SHIO = {
    "id": (
        "Tikus",
        "Kerbau",
        "Macan",
        "Kelinci",
        "Naga",
        "Ular",
        "Kuda",
        "Kambing",
        "Monyet",
        "Ayam",
        "Anjing",
        "Babi",
    ),
    "en": (
        "Rat",
        "Ox",
        "Tiger",
        "Rabbit",
        "Dragon",
        "Snake",
        "Horse",
        "Goat",
        "Monkey",
        "Rooster",
        "Dog",
        "Pig",
    ),
}

# Urutan batang langit: 甲乙 kayu, 丙丁 api, 戊己 tanah, 庚辛 logam, 壬癸 air.
ELEMEN = {
    "id": (
        "Kayu",
        "Kayu",
        "Api",
        "Api",
        "Tanah",
        "Tanah",
        "Logam",
        "Logam",
        "Air",
        "Air",
    ),
    "en": (
        "Wood",
        "Wood",
        "Fire",
        "Fire",
        "Earth",
        "Earth",
        "Metal",
        "Metal",
        "Water",
        "Water",
    ),
}

# Akhiran tahun: Hijriah, dan tahun sebelum Masehi.
TAHUN_HIJRI = {"id": "H", "en": "AH"}
SEBELUM_MASEHI = {"id": "SM", "en": "BCE"}


def cek(lang: str) -> Lang:
    """Pastikan kode bahasa didukung."""
    if lang not in LANGS:
        raise ValueError(f"Bahasa harus salah satu dari {LANGS}, didapat {lang!r}")
    return lang  # type: ignore[return-value]


def tahun(year: int, lang: Lang = "id") -> str:
    """Tahun astronomis -> label: 2026 -> '2026', 0 -> '1 SM', -43 -> '44 SM' (en: '44 BCE')."""
    return str(year) if year > 0 else f"{1 - year} {SEBELUM_MASEHI[lang]}"


def tanggal(day: int, month: int, year: int, lang: Lang = "id") -> str:
    """'5 November 2026' (id) atau '5 November 2026' (en, urutan sama: hari bulan tahun)."""
    return f"{day} {BULAN[lang][month - 1]} {tahun(year, lang)}"


def shio(year: int, lang: Lang = "id") -> str:
    """Tahun China -> 'Kuda Api' (id) atau 'Fire Horse' (en)."""
    i = (year - 4) % 60
    hewan, unsur = SHIO[lang][i % 12], ELEMEN[lang][i % 10]
    return f"{hewan} {unsur}" if lang == "id" else f"{unsur} {hewan}"
