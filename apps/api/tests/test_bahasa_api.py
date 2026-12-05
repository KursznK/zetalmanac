from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_konversi_inggris():
    r = client.get(
        "/v1/convert",
        params={
            "from": "gregorian",
            "date": "2026-11-05",
            "steps": "true",
            "lang": "en",
        },
    )
    assert r.status_code == 200
    body = r.json()
    assert body["hari"] == "Thursday"
    assert body["hijri"]["label"] == "24 Jumada al-Ula 1448 AH"
    assert body["china"]["year_label"] == "Fire Horse"
    assert body["steps"]["maya"][-1]["judul"] == "Lord of the Night"


def test_tanpa_lang_tetap_indonesia():
    r = client.get("/v1/convert", params={"from": "gregorian", "date": "2026-11-05"})
    assert r.json()["hari"] == "Kamis"


def test_bahasa_tidak_dikenal_422():
    r = client.get(
        "/v1/convert", params={"from": "gregorian", "date": "2026-11-05", "lang": "fr"}
    )
    assert r.status_code == 422


def test_pesan_galat_inggris():
    r = client.get(
        "/v1/convert", params={"from": "gregorian", "date": "2026-02-30", "lang": "en"}
    )
    assert r.status_code == 422
    assert (
        r.json()["detail"] == "Date 2026-02-30 does not exist (this month has 28 days)"
    )


def test_pesan_galat_indonesia_tidak_berubah():
    r = client.get("/v1/convert", params={"from": "gregorian", "date": "2026-02-30"})
    assert r.json()["detail"] == "Tanggal 2026-02-30 tidak ada (bulan ini 28 hari)"


def test_bulan_dan_acara_inggris():
    r = client.get("/v1/month", params={"year": 2026, "month": 11, "lang": "en"})
    assert r.status_code == 200
    assert r.json()["month_name"] == "November"

    r = client.get("/v1/upcoming", params={"date": "2026-11-05", "lang": "en"})
    assert r.status_code == 200
    assert r.json()[0]["nama"].startswith("Chinese New Year 2027")
