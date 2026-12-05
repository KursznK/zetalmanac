"""Langkah hitung yang bisa ditampilkan ("Tunjukkan langkah"), dengan angka antara yang asli.

Setiap fungsi mengembalikan daftar langkah: {"judul": str, "baris": [str, ...]}.
Angka di sini dihitung dengan rumus yang sama dengan modul kalendernya, lalu dicocokkan
dengan hasil modul itu di tes, supaya penjelasan tidak pernah berbeda dari jawaban.
Kata-kata di setiap langkah tersedia dalam bahasa Indonesia ("id") dan Inggris ("en").
"""

from zetalmanac_core import gregorian, hijri_urfi, maya, teks
from zetalmanac_core.jd import JDN_OFFSET
from zetalmanac_core.teks import Lang

# Kata-kata langkah. Kunci sama untuk kedua bahasa; {…} diisi angka saat dipakai.
KATA: dict[str, dict[str, str]] = {
    # Gregorian -> RD
    "g_tahun": {
        "id": "Hari dari tahun-tahun yang sudah lewat",
        "en": "Days in the years already passed",
    },
    "g_kabisat": {"id": "kabisat", "en": "leap days"},
    "g_bulan": {
        "id": "Hari dari bulan-bulan yang sudah lewat (anggap Februari 30 hari)",
        "en": "Days in the months already passed (treating February as 30 days)",
    },
    "g_koreksi": {"id": "koreksi Februari", "en": "February correction"},
    "g_janfeb": {"id": "bulan Januari/Februari", "en": "January or February"},
    "g_kabisat_ya": {"id": "{tahun} tahun kabisat", "en": "{tahun} is a leap year"},
    "g_kabisat_tidak": {
        "id": "{tahun} bukan tahun kabisat",
        "en": "{tahun} is not a leap year",
    },
    "g_jumlah": {"id": "Jumlahkan dengan tanggal", "en": "Add the day of the month"},
    # RD -> Hijriah urfi
    "h_magrib": {"id": "Setelah magrib", "en": "After sunset"},
    "h_magrib_baris": {
        "id": "hari Hijriah sudah berganti: pakai RD {rd} + 1 = {rd1}",
        "en": "the Hijri day has already changed: use RD {rd} + 1 = {rd1}",
    },
    "h_epoch_sipil": {
        "id": "sipil, Jumat 16 Juli 622 J",
        "en": "civil, Friday 16 July 622 J",
    },
    "h_epoch_astro": {
        "id": "astronomis, Kamis 15 Juli 622 J",
        "en": "astronomical, Thursday 15 July 622 J",
    },
    "h_sejak": {
        "id": "Hari sejak 1 Muharam 1 H ({epoch})",
        "en": "Days since 1 Muharram 1 AH ({epoch})",
    },
    "h_siklus": {
        "id": "Siklus 30 tahun penuh (10.631 hari)",
        "en": "Complete 30-year cycles (10,631 days)",
    },
    "h_siklus_mulai": {
        "id": "siklus ke-{ke} dimulai tahun 30 × {siklus} + 1 = {tahun}",
        "en": "cycle {ke} starts in year 30 × {siklus} + 1 = {tahun}",
    },
    "h_kabisat": {"id": " (kabisat)", "en": " (leap)"},
    "h_skema": {
        "id": "skema {skema}, kabisat pada tahun ke-{tahun}",
        "en": "scheme {skema}, leap years at positions {tahun}",
    },
    "h_jumlah": {
        "id": "jumlah {total} hari → sisa p = {sisa} hari di tahun {tahun}",
        "en": "total {total} days → remaining p = {sisa} days into year {tahun}",
    },
    "h_sisa": {
        "id": "sisa p = {sisa} hari di tahun {tahun}",
        "en": "remaining p = {sisa} days into year {tahun}",
    },
    "h_telusuri": {
        "id": "Telusuri tahun di dalam siklus",
        "en": "Walk through the years in the cycle",
    },
    "h_bulan": {"id": "Bulan", "en": "Month"},
    "h_tanggal": {"id": "Tanggal", "en": "Day"},
    "h_sebelum": {
        "id": "hari sebelum bulan {bulan} = 29 × {b1} + ⌊{bulan}/2⌋ = {sebelum}",
        "en": "days before month {bulan} = 29 × {b1} + ⌊{bulan}/2⌋ = {sebelum}",
    },
    # RD -> Maya
    "m_sejak": {
        "id": "Hari sejak 0.0.0.0.0 (korelasi {korelasi})",
        "en": "Days since 0.0.0.0.0 (correlation {korelasi})",
    },
    "m_bagi": {"id": "Bagi berturut-turut", "en": "Divide step by step"},
    "m_angka": {"id": "angka", "en": "number"},
    "m_nama": {"id": "nama", "en": "name"},
    "m_haab": {
        "id": "(n + 348) mod 365 = {haab} → bulan ke-{bulan} ({nama}), tanggal {tanggal}",
        "en": "(n + 348) mod 365 = {haab} → month {bulan} ({nama}), day {tanggal}",
    },
    "m_malam": {"id": "Penguasa Malam", "en": "Lord of the Night"},
}


def _k(kunci: str, lang: Lang, **isi: object) -> str:
    return KATA[kunci][lang].format(**isi)


def _langkah(judul: str, *baris: str) -> dict:
    return {"judul": judul, "baris": list(baris)}


def gregorian_steps(year: int, month: int, day: int, lang: Lang = "id") -> list[dict]:
    """Gregorian -> RD."""
    lang = teks.cek(lang)
    y = year - 1
    bulan = (367 * month - 362) // 12
    if month <= 2:
        koreksi, alasan = 0, _k("g_janfeb", lang)
    elif gregorian.is_leap_year(year):
        koreksi, alasan = -1, _k("g_kabisat_ya", lang, tahun=year)
    else:
        koreksi, alasan = -2, _k("g_kabisat_tidak", lang, tahun=year)
    rd = 365 * y + y // 4 - y // 100 + y // 400 + bulan + koreksi + day
    assert rd == gregorian.to_rd(year, month, day)
    return [
        _langkah(
            _k("g_tahun", lang),
            f"365 × {y} = {365 * y}",
            f"{_k('g_kabisat', lang)}: ⌊{y}/4⌋ − ⌊{y}/100⌋ + ⌊{y}/400⌋"
            f" = {y // 4} − {y // 100} + {y // 400} = {y // 4 - y // 100 + y // 400}",
        ),
        _langkah(
            _k("g_bulan", lang),
            f"⌊(367 × {month} − 362) / 12⌋ = ⌊{367 * month - 362}/12⌋ = {bulan}",
            f"{_k('g_koreksi', lang)}: {koreksi} ({alasan})",
        ),
        _langkah(
            _k("g_jumlah", lang),
            f"RD = {365 * y} + {y // 4 - y // 100 + y // 400} + {bulan} + ({koreksi}) + {day} = {rd}",
        ),
    ]


def hijri_steps(
    rd: int,
    scheme: str = "II",
    epoch: str = "civil",
    after_sunset: bool = False,
    lang: Lang = "id",
) -> list[dict]:
    """RD -> Hijriah urfi."""
    lang = teks.cek(lang)
    bulan_hijri = teks.BULAN_HIJRI[lang]
    langkah = []
    if after_sunset:
        langkah.append(
            _langkah(
                _k("h_magrib", lang), _k("h_magrib_baris", lang, rd=rd, rd1=rd + 1)
            )
        )
        rd += 1
    awal = hijri_urfi.EPOCHS[epoch]
    nama_epoch = _k("h_epoch_sipil" if epoch == "civil" else "h_epoch_astro", lang)
    n = rd - awal
    siklus, sisa = divmod(n, hijri_urfi.CYCLE_DAYS)
    tahun = 30 * siklus + 1
    langkah.append(
        _langkah(_k("h_sejak", lang, epoch=nama_epoch), f"n = {rd} − {awal} = {n}")
    )
    langkah.append(
        _langkah(
            _k("h_siklus", lang),
            f"{n} = {siklus} × 10631 + {sisa}",
            _k("h_siklus_mulai", lang, ke=siklus + 1, siklus=siklus, tahun=tahun),
        )
    )
    rincian = []
    total = 0
    while True:
        panjang = 355 if hijri_urfi.is_leap_year(tahun, scheme) else 354
        if sisa < panjang:
            break
        rincian.append(
            f"{tahun}: {panjang}{_k('h_kabisat', lang) if panjang == 355 else ''}"
        )
        sisa -= panjang
        total += panjang
        tahun += 1
    baris = [
        _k(
            "h_skema",
            lang,
            skema=scheme,
            tahun=", ".join(map(str, hijri_urfi.LEAP_YEARS[scheme])),
        )
    ]
    if rincian:
        baris += rincian + [_k("h_jumlah", lang, total=total, sisa=sisa, tahun=tahun)]
    else:
        baris.append(_k("h_sisa", lang, sisa=sisa, tahun=tahun))
    langkah.append(_langkah(_k("h_telusuri", lang), *baris))
    bulan = (11 * sisa + 330) // 325
    sebelum = 29 * (bulan - 1) + bulan // 2
    tanggal = sisa - sebelum + 1
    langkah.append(
        _langkah(
            _k("h_bulan", lang),
            f"m = ⌊(11 × {sisa} + 330) / 325⌋ = ⌊{11 * sisa + 330}/325⌋ = {bulan} → {bulan_hijri[bulan - 1]}",
        )
    )
    langkah.append(
        _langkah(
            _k("h_tanggal", lang),
            _k("h_sebelum", lang, bulan=bulan, b1=bulan - 1, sebelum=sebelum),
            f"d = {sisa} − {sebelum} + 1 = {tanggal}",
        )
    )
    assert (tahun, bulan, tanggal) == hijri_urfi.from_rd(rd, scheme, epoch)
    return langkah


def maya_steps(rd: int, correlation: int = maya.GMT, lang: Lang = "id") -> list[dict]:
    """RD -> Hitungan Panjang, Tzolk'in, Haab', Penguasa Malam."""
    lang = teks.cek(lang)
    jdn = rd + JDN_OFFSET
    n = jdn - correlation
    baktun, r1 = divmod(n, 144000)
    katun, r2 = divmod(r1, 7200)
    tun, r3 = divmod(r2, 360)
    winal, kin = divmod(r3, 20)
    tz_angka = (n + 3) % 13 + 1
    tz_nama = (n + 19) % 20
    haab = (n + 348) % 365
    g = (n + 8) % 9 + 1
    assert (baktun, katun, tun, winal, kin) == maya.long_count_from_rd(rd, correlation)
    return [
        _langkah("Julian Day Number", f"JDN = {rd} + {JDN_OFFSET} = {jdn}"),
        _langkah(
            _k("m_sejak", lang, korelasi=correlation),
            f"n = {jdn} − {correlation} = {n}",
        ),
        _langkah(
            _k("m_bagi", lang),
            f"{n} = {baktun} × 144000 + {r1} → baktun {baktun}",
            f"{r1} = {katun} × 7200 + {r2} → katun {katun}",
            f"{r2} = {tun} × 360 + {r3} → tun {tun}",
            f"{r3} = {winal} × 20 + {kin} → winal {winal}, kin {kin}",
        ),
        _langkah(
            "Tzolk'in",
            f"{_k('m_angka', lang)} = ((n + 3) mod 13) + 1 = {tz_angka}",
            f"{_k('m_nama', lang)} = (n + 19) mod 20 = {tz_nama} → {maya.TZOLKIN_NAMES[tz_nama]}",
        ),
        _langkah(
            "Haab'",
            _k(
                "m_haab",
                lang,
                haab=haab,
                bulan=haab // 20 + 1,
                nama=maya.HAAB_MONTHS[haab // 20],
                tanggal=haab % 20,
            ),
        ),
        _langkah(_k("m_malam", lang), f"((n + 8) mod 9) + 1 = {g} → G{g}"),
    ]
