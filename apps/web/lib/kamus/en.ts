// English dictionary. Same keys as id.ts (checked by TypeScript through the Kamus type).

import type { Kamus } from "./id";

export const en: Kamus = {
  meta: {
    situs: "Zetalmanac",
    deskripsi: "Convert dates between the Gregorian, Julian, tabular Hijri, Chinese, and Maya calendars",
    konversi: "Convert",
    kalender: "Calendar",
    validasi: "Validation",
    tanya: "Ask",
  },
  nav: {
    label: "Main navigation",
    beranda: "Home",
    konversi: "Convert",
    kalender: "Calendar",
    validasi: "Validation",
    tanya: "Ask",
  },
  bahasa: {
    tombol: "ID",
    label: "Baca dalam bahasa Indonesia",
  },
  tema: {
    ganti: "Change theme",
    gantiKe: (tujuan) => `Switch to ${tujuan === "gelap" ? "dark" : "light"} theme`,
  },
  footer: {
    lisensi: "Zetalmanac | MIT License",
    status: "Validation status",
    tanya: "Ask",
  },
  kalender: {
    gregorian: "Gregorian",
    julian: "Julian",
    hijri: "Hijri (tabular)",
    china: "Chinese",
    maya: "Maya (Long Count)",
  },
  tahunHijri: "AH",
  sm: "BCE",
  form: {
    tanggal: "Date",
    dariKalender: "From calendar",
    pilihDariKalender: "Pick from a calendar (Gregorian)",
    pilihTanggalGregorian: "Pick a Gregorian date from a calendar",
    contohFormat: (kalender) => `${kalender} format example:`,
    konversi: "Convert",
  },
  api: {
    tidakTerhubung: "The API cannot be reached right now. Please try again shortly.",
    inputTidakValid: "Invalid input. Check the date format and options.",
  },
  salin: {
    label: (judul) => `Copy ${judul} result`,
    tersalin: "Copied to clipboard",
  },
  hasil: {
    gregorian: "Gregorian",
    julian: "Julian",
    hijri: "Hijri · Tabular",
    china: "Chinese",
    maya: "Maya",
    hanyaChina: "Only available for 1901–2100.",
  },
  beranda: {
    label: "Calendar Converter",
    judul: "Five Calendars, One Conversion",
    pengantar:
      "Convert dates between the Gregorian, Julian, tabular Hijri, Chinese, and Maya calendars. Every result can show its step-by-step calculation, along with its variants and sources.",
    hariIni: "Today",
    berikutnya: "Coming up",
    hariLagi: "days away",
    catatanHijri: "Scheme II, civil epoch. After sunset, the date moves to the next day.",
    catatanChina: (ganzhiHari) => `Day ${ganzhiHari} · Beijing time (UTC+8)`,
    catatanMaya: (tzolkin, haab, korelasi) => `${tzolkin} · ${haab} · GMT correlation ${korelasi}`,
    perhatian: "Note:",
    perhatianIsi:
      "Dates in the tabular Hijri calendar may differ from official dates set by moon sighting or other astronomical criteria.",
    mulaiHari: "When does a day begin?",
    mulaiHariIsi:
      "Gregorian, Julian, and Maya days change at local midnight. Chinese calendar days change at midnight Beijing time (UTC+8). Hijri days begin at sunset.",
    caraJudul: "How do we calculate it?",
    cara: [
      [
        "One common reference",
        "Every calendar is first converted to a fixed day count (Rata Die), then to the target calendar.",
      ],
      [
        "Tested in layers",
        "Anchored in the literature, checked against reference files from ICU and the Hong Kong Observatory, property-tested, and reviewed by a person.",
      ],
      [
        "Variants shown",
        "Tabular schemes I–IV, civil or astronomical epoch, and three Maya correlations. When more than one answer is valid, you can see all of them.",
      ],
    ],
    lihatValidasi: "See validation status →",
  },
  konversi: {
    label: "Convert",
    judul: "Convert a Date",
    tahunSm: "Write BCE years as negative astronomical years, for example 44 BCE =",
    skema: "Tabular leap scheme",
    epoch: "Hijri epoch",
    epochSipil: "Civil (16 July 622 J)",
    epochAstronomis: "Astronomical (15 July 622 J)",
    korelasi: "Maya correlation",
    setelahMagrib: "After sunset",
    bulanKabisat: "Leap month",
    hasil: "Results",
    asal: "Source",
    hitunganHari: "Day Count",
    catatanHijri: (skema, sipil, magrib) =>
      `Scheme ${skema}, ${sipil ? "civil" : "astronomical"} epoch${magrib ? ", after sunset" : ""}`,
    catatanChina: (shio, bulan, kabisat, hari, ganzhiHari) =>
      `${shio} year · ${kabisat ? "leap " : ""}month ${bulan}, day ${hari} · day ${ganzhiHari}`,
    catatanMaya: (tzolkin, haab, malam, korelasi) =>
      `${tzolkin} · ${haab} · ${malam} · correlation ${korelasi}`,
    rataDie: (rd) => `RD ${rd} · Rata Die`,
    tunjukkanLangkah: "Show the steps",
    langkahGregorian: "Gregorian → RD",
    langkahHijri: (skema) => `RD → tabular Hijri (scheme ${skema})`,
    langkahMaya: (korelasi) => `RD → Maya (correlation ${korelasi})`,
    rumusSebelum: "Formulas follow Reingold & Dershowitz,",
    rumusBuku: "Calendrical Calculations",
    rumusSesudah: ". Every step is recomputed and checked against the answer above.",
  },
  bulanan: {
    label: "Monthly Calendar",
    judulCadangan: "Calendar",
    pindahBulan: "Change month",
    sebelumnya: "← Previous",
    bulanIni: "This month",
    berikutnya: "Next →",
    namaHari: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    tanggalDipilih: "Selected Date",
    rincianChina: (bulan, kabisat, hari) => `${kabisat ? "Leap month" : "Month"} ${bulan}, day ${hari}`,
    bukaDiKonversi: "Open in Convert",
    hariIni: "Today",
    keterangan:
      "Click a date to see its details. The second line in each cell is the tabular Hijri date (scheme II, civil epoch). It applies during daytime, and after sunset the next date has already begun. The third line is the Chinese date (the month name appears on the first day of the month). The ● mark shows a",
    zhongqi: "zhongqi",
  },
  validasi: {
    label: "Validation",
    judul: "How far can you trust it?",
    pengantar:
      "Every calendar is tested in layers. This page shows the status as it is, including calendars that do not yet have an independent reference. Status as of 5 November 2026, 169 tests in total.",
    statusJudul: "Status by calendar",
    kolom: ["Calendar", "Compared against", "Tests", "Status"],
    terverifikasi: "✓ Verified",
    teruji: "○ Tested",
    status: [
      [
        "Gregorian",
        "Python's datetime module for every day of years 1–9999, plus anchors for JD 0, year 0, and negative years",
        "42",
        "terverifikasi",
      ],
      [
        "Tabular Hijri · scheme II",
        "ICU islamic-civil and islamic-tbla: 54,937 points (every month start in 1–2000 AH, every day in 1440–1460 AH)",
        "50",
        "terverifikasi",
      ],
      [
        "Chinese",
        "Hong Kong Observatory tables 1901–2100: every day (73,048) and every zhongqi, with the documented exceptions below",
        "37",
        "terverifikasi",
      ],
      [
        "Tabular Hijri · schemes I, III, IV",
        "No independent reference yet. Structural properties (11 leap years per 30 years, a 10,631-day cycle)",
        "part of 47",
        "teruji",
      ],
      [
        "Julian",
        "Anchors at the October 1582 reform, JD 0, and the 3rd century, plus consecutive days from 4713 BCE to 2101 CE",
        "17",
        "teruji",
      ],
      [
        "Maya",
        "Palenque inscriptions (Calendar Round matches the Long Count), and 13.0.0.0.0 = 21 Dec 2012 (GMT)",
        "18",
        "teruji",
      ],
    ],
    definisiTerverifikasi: "Verified",
    definisiTerverifikasiIsi: ": matches an independent implementation or table.",
    definisiTeruji: "Tested",
    definisiTerujiIsi:
      ": passes anchors from the literature and property tests, but has no independent reference yet.",
    hkoJudul: "Documented differences from HKO",
    hko: [
      [
        "24 Apr 1906 (month start), 21 Jan 1909, 23 Nov 1912, 24 Sep 1913 (zhongqi)",
        "HKO lists the following day, although modern ephemerides put the moment 4–27 minutes before midnight local Beijing time. Likely reason: HKO follows the official calendar of that period. Not yet confirmed.",
      ],
      [
        "28 Sep 2057, 7 Aug 2097 (month start), 19 Mar 2084 (zhongqi)",
        "The moment falls 0–2 minutes after midnight. HKO itself flags these dates as possibly off by one day.",
      ],
      ["23 Dec 1951, 21 Jan 1979 (zhongqi)", "The moment falls less than 30 seconds before midnight."],
    ],
    hkoCatatan:
      "One row (30 December 2069) is missing from HKO's English text file but present in the Chinese version. That date is still tested.",
    lapisJudul: "Testing layers",
    lapis: [
      ["Anchors", "Dates that are firmly established in the literature."],
      ["Reference files", "Thousands of dates from independent sources, frozen and checked on every commit."],
      ["Property tests", "Consecutive days and round-trip conversions for millions of dates."],
      ["Comparisons", "Results matched against other libraries or institutions."],
      ["Human review", "Specifications re-read against their original sources."],
    ],
    sumberJudul: "Sources",
    sumberReingoldSebelum:
      "Dershowitz & Reingold (1990), Reingold, Dershowitz & Clamen (1993), and the CALENDRICA 4.0 code (Apache-2.0) that accompanies",
    sumberReingoldBuku: "Calendrical Calculations",
    sumberReingoldSesudah: "4th ed. (2018).",
    sumberIcu: "ICU (International Components for Unicode), islamic-civil and islamic-tbla calendars.",
    sumberSkyfield: "Skyfield and the JPL DE440s ephemeris for new moon and zhongqi moments.",
    sumberHkoSebelum:
      "This page contains information copied or extracted from data available on the Hong Kong Observatory website (",
    sumberHkoTautan: "Gregorian-Lunar Calendar Conversion Table",
    sumberHkoSesudah:
      "), a website published by the Observatory. Providing this information does not imply any cooperation or affiliation with the Observatory, and the Observatory does not endorse or recommend Zetalmanac.",
  },
  tanya: {
    label: "Ask",
    judul: "Ask about calendars",
    pengantar:
      "Answers are written by an AI model using only Zetalmanac's sources (calendar specifications and licensed Wikipedia articles), with a source number for every fact. Dates are calculated by the same conversion engine as the Convert page. Hijri dates use the tabular calendar, so official dates may differ by 1–2 days.",
    privasi:
      "Do not include personal data. Questions are processed by Groq and Cloudflare without being used to train models, and Zetalmanac does not log them.",
    belumDikonfigurasi: "The question-and-answer feature is not configured yet.",
    labelPertanyaan: "Your question about calendars",
    contoh: [
      "When are the leap years in the tabular Hijri calendar?",
      "What Gregorian date is 1 Ramadan 1448 AH?",
      "How is the leap month determined in the Chinese calendar?",
      "Apa itu Calendar Round Maya?",
    ],
    sisa: (n) => `${n} characters left`,
    mencari: "Finding an answer…",
    kirim: "Ask",
    sumber: "Sources",
    pembuka: "introduction",
    olehMesin: "Dates were calculated by the Zetalmanac conversion engine, not by the AI model.",
    olehModel: (model, detik) =>
      `Answered by an AI model (${model}) from the sources above in ${detik} seconds. Check the sources for anything important.`,
    terlaluBanyak: "Too many questions in a short time. Wait a minute and try again.",
    galat: "Something went wrong. Please try again in a moment.",
    tidakTerhubung: "Cannot reach the server. Check your internet connection.",
  },
};
