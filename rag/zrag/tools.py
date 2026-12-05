"""Tool yang boleh dipanggil LLM. Hitungan tanggal SELALU lewat zetalmanac_core, bukan oleh LLM.

Skema mengikuti format function calling yang dipakai Groq (gaya OpenAI):
{"type": "function", "function": {"name", "description", "parameters": <JSON Schema>}}.
"""

import json

from zetalmanac_core.convert import convert
from zetalmanac_core.galat import GalatInput

KALENDER = ("gregorian", "julian", "hijri", "china", "maya")

KONVERSI = {
    "type": "function",
    "function": {
        "name": "konversi_tanggal",
        "description": (
            "Ubah satu tanggal dari sebuah kalender ke semua kalender lain (Gregorian, Julian, "
            "Hijriah hisab urfi, China, Maya), plus nama hari dan Julian Day Number. "
            "Wajib dipakai untuk setiap konversi atau hitungan tanggal; jangan menghitung sendiri."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "kalender": {
                    "type": "string",
                    "enum": list(KALENDER),
                    "description": "Kalender asal tanggal yang diberikan.",
                },
                "tanggal": {
                    "type": "string",
                    "description": (
                        "gregorian/julian/hijri: YYYY-MM-DD dengan tahun astronomis "
                        "(1 SM = 0, 2 SM = -1). china: YYYY-MM-DD dengan YYYY = tahun Masehi saat "
                        "tahun Imlek itu dimulai, MM = nomor bulan Imlek 1-12, DD = 1-30. "
                        "maya: Hitungan Panjang baktun.katun.tun.winal.kin, mis. 13.0.0.0.0."
                    ),
                },
                "bulan_kabisat": {
                    "type": "boolean",
                    "description": "Hanya untuk china: true jika bulannya bulan kabisat (闰月).",
                },
            },
            "required": ["kalender", "tanggal"],
        },
    },
}

TOOLS = [KONVERSI]

# Kata-kata di hasil tool, dalam bahasa pertanyaan (label tanggal ikut dari zetalmanac_core).
KATA = {
    "id": {
        "catatan": (
            "Hijriah dihitung dengan hisab urfi (tabular, skema II, epoch sipil). Tanggal resmi "
            "yang ditetapkan lewat rukyat atau hisab hakiki bisa berbeda 1-2 hari."
        ),
        "tahun": "tahun",
        "kabisat": " - bulan kabisat",
        "luar_china": "di luar rentang data kalender China (1901-2100)",
    },
    "en": {
        "catatan": (
            "Hijri dates use the tabular calendar (hisab urfi, scheme II, civil epoch). Official "
            "dates set by moon sighting or astronomical criteria may differ by 1-2 days."
        ),
        "tahun": "year",
        "kabisat": " - leap month",
        "luar_china": "outside the Chinese calendar data range (1901-2100)",
    },
}
CATATAN_HIJRIAH = KATA["id"]["catatan"]


def konversi_tanggal(
    kalender: str, tanggal: str, bulan_kabisat: bool = False, lang: str = "id"
) -> dict:
    """Hasil ringkas untuk LLM (hemat token); galat dikembalikan sebagai data, bukan exception.

    lang ("id"/"en") bukan argumen dari LLM: dipilih sistem dari bahasa pertanyaan.
    """
    lang = lang if lang in KATA else "id"
    kata = KATA[lang]
    if kalender not in KALENDER:
        return {"galat": f"kalender harus salah satu dari {', '.join(KALENDER)}"}
    try:
        h = convert(kalender, tanggal, leap=bool(bulan_kabisat), lang=lang)
    except GalatInput as e:
        return {"galat": e.pesan(lang)}
    except ValueError as e:
        return {"galat": str(e)}
    cn = h["china"]
    return {
        "hari": h["hari"],
        "gregorian": h["gregorian"]["label"],
        "julian": h["julian"]["label"],
        "hijriah": h["hijri"]["label"],
        "china": (
            f"{cn['label']} {kata['tahun']} {cn['year_ganzhi']} ({cn['year_label']})"
            + (kata["kabisat"] if cn["leap"] else "")
            if cn
            else kata["luar_china"]
        ),
        "maya": (
            f"{h['maya']['long_count']}, {h['maya']['tzolkin']} {h['maya']['haab']}, "
            f"{h['maya']['lord_of_night']}"
        ),
        "jdn": h["jdn"],
        "catatan": kata["catatan"],
    }


FUNGSI = {"konversi_tanggal": konversi_tanggal}


def jalankan(nama: str, argumen_json: str, lang: str = "id") -> tuple[dict, dict]:
    """Jalankan satu panggilan tool dari LLM. Kembalikan (argumen, hasil).

    lang menentukan bahasa label hasil; argumen dari LLM tidak bisa mengubahnya.
    """
    try:
        argumen = json.loads(argumen_json or "{}")
    except json.JSONDecodeError:
        return {}, {"galat": "argumen bukan JSON yang sah"}
    if nama not in FUNGSI:
        return argumen, {"galat": f"tool {nama!r} tidak dikenal"}
    if not isinstance(argumen, dict):
        return {}, {"galat": "argumen harus objek JSON"}
    izin = KONVERSI["function"]["parameters"]["properties"]
    bersih = {k: v for k, v in argumen.items() if k in izin}
    try:
        return argumen, FUNGSI[nama](**bersih, lang=lang)
    except TypeError as e:
        return argumen, {"galat": f"argumen tidak lengkap: {e}"}
