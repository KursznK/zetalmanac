"""Label, langkah, acara, dan pesan galat dalam bahasa Inggris (lang="en")."""

import pytest

from zetalmanac_core import teks
from zetalmanac_core.convert import convert, month_table, to_rd, upcoming
from zetalmanac_core.galat import PESAN, GalatInput
from zetalmanac_core.steps import KATA, gregorian_steps, hijri_steps, maya_steps

RD_HARI_INI = 739925  # 5 Nov 2026


def test_label_inggris():
    hasil = convert("gregorian", "2026-11-05", lang="en")
    assert hasil["hari"] == "Thursday"
    assert hasil["gregorian"]["label"] == "5 November 2026"
    assert hasil["julian"]["label"] == "23 October 2026"
    assert hasil["hijri"]["label"] == "24 Jumada al-Ula 1448 AH"
    assert hasil["china"]["year_label"] == "Fire Horse"
    # Nama asli tidak diterjemahkan
    assert hasil["china"]["label"] == "九月廿七"
    assert hasil["maya"]["tzolkin"] == "1 Manik'"


def test_angka_sama_di_kedua_bahasa():
    for calendar, text in (("gregorian", "2026-11-05"), ("maya", "13.0.14.1.7")):
        id_, en = convert(calendar, text), convert(calendar, text, lang="en")
        assert id_["rd"] == en["rd"]
        assert id_["hijri"]["day"] == en["hijri"]["day"]
        assert id_["maya"] == en["maya"]


def test_tahun_sebelum_masehi_inggris():
    hasil = convert("gregorian", "-43-03-15", lang="en")
    assert hasil["gregorian"]["label"] == "15 March 44 BCE"


def test_bahasa_tidak_dikenal_ditolak():
    with pytest.raises(ValueError):
        convert("gregorian", "2026-11-05", lang="fr")


def test_tabel_bulan_inggris():
    tabel = month_table(2026, 11, lang="en")
    assert tabel["month_name"] == "November"
    assert tabel["days"][4]["hijri"]["month_name"] == "Jumada al-Ula"


def test_acara_inggris():
    acara = upcoming(RD_HARI_INI, lang="en")
    nama = [a["nama"] for a in acara]
    assert nama[0] == "Chinese New Year 2027 · 丁未 (Fire Goat)"
    assert "1 Ramadan 1448 AH (tabular)" in nama
    assert "1 Shawwal 1448 AH (tabular)" in nama
    assert "1 Muharram 1449 AH (tabular)" in nama
    assert acara[0]["label"] == "Saturday, 6 February 2027"
    # Hari dan urutan sama dengan versi Indonesia
    assert [a["rd"] for a in acara] == [a["rd"] for a in upcoming(RD_HARI_INI)]


def test_langkah_inggris():
    g = gregorian_steps(2026, 11, 5, lang="en")
    assert g[0]["judul"] == "Days in the years already passed"
    assert g[1]["baris"][-1] == "February correction: -2 (2026 is not a leap year)"
    assert g[-1]["baris"][-1] == "RD = 739125 + 491 + 306 + (-2) + 5 = 739925"

    h = hijri_steps(RD_HARI_INI, after_sunset=True, lang="en")
    assert h[0]["judul"] == "After sunset"
    semua = [baris for item in h for baris in item["baris"]]
    assert any(b.endswith("→ Jumada al-Ula") for b in semua)

    m = maya_steps(RD_HARI_INI, lang="en")
    assert m[-1]["judul"] == "Lord of the Night"


def test_langkah_angka_sama_di_kedua_bahasa():
    def angka(langkah):
        return [
            "".join(c for c in baris if c.isdigit())
            for item in langkah
            for baris in item["baris"]
        ]

    assert angka(maya_steps(RD_HARI_INI)) == angka(maya_steps(RD_HARI_INI, lang="en"))
    assert angka(gregorian_steps(2024, 3, 1)) == angka(
        gregorian_steps(2024, 3, 1, lang="en")
    )


@pytest.mark.parametrize(
    ("args", "pesan_en"),
    [
        (("gregorian", "kemarin"), "Date format must be YEAR-MONTH-DAY"),
        (("gregorian", "2026-02-30"), "Date 2026-02-30 does not exist"),
        (("julian", "2026-02-30"), "Julian date 2026-02-30 does not exist"),
        (("hijri", "1448-02-30"), "Hijri date 1448-02-30 does not exist"),
        (("maya", "13.0"), "Long Count format must be"),
        (("gregorian", "2026-13-01"), "Month must be 1–12"),
    ],
)
def test_galat_dua_bahasa(args, pesan_en):
    with pytest.raises(GalatInput) as info:
        to_rd(*args)
    assert info.value.pesan("en").startswith(pesan_en)
    # str() tetap bahasa Indonesia, sama seperti sebelumnya
    assert str(info.value) == info.value.pesan("id")


def test_galat_bulan_kabisat_china():
    with pytest.raises(GalatInput) as info:
        to_rd("china", "2026-03-01", leap=True)
    assert info.value.pesan("en") == "Year 2026 has no leap month 3"
    assert str(info.value) == "Tahun 2026 tidak punya bulan 3 kabisat"


def test_semua_teks_punya_dua_bahasa():
    for tabel in (PESAN, KATA):
        for kunci, isi in tabel.items():
            assert set(isi) == set(teks.LANGS), kunci
    for tabel in (teks.HARI, teks.BULAN, teks.BULAN_HIJRI, teks.SHIO, teks.ELEMEN):
        assert len(tabel["id"]) == len(tabel["en"])
