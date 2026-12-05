// Kamus bahasa Indonesia: semua teks antarmuka di satu tempat.
// en.ts harus punya kunci yang sama persis (dicek TypeScript lewat tipe Kamus).
// Teks yang berupa fungsi menerima angka atau nama yang disisipkan ke kalimat.

export const id = {
  meta: {
    situs: "Zetalmanac",
    deskripsi: "Konverter tanggal Gregorian, Julian, Hijriah urfi, China, dan Maya",
    konversi: "Konversi",
    kalender: "Kalender",
    validasi: "Validasi",
    tanya: "Tanya",
  },
  nav: {
    label: "Navigasi utama",
    beranda: "Beranda",
    konversi: "Konversi",
    kalender: "Kalender",
    validasi: "Validasi",
    tanya: "Tanya",
  },
  bahasa: {
    // Tombol pindah bahasa menampilkan bahasa tujuan.
    tombol: "EN",
    label: "Baca dalam bahasa Inggris",
  },
  tema: {
    ganti: "Ganti tema",
    gantiKe: (tujuan: "terang" | "gelap") => `Ganti ke tema ${tujuan}`,
  },
  footer: {
    lisensi: "Zetalmanac | Berlisensi MIT",
    status: "Status validasi",
    tanya: "Tanya",
  },
  kalender: {
    gregorian: "Gregorian",
    julian: "Julian",
    hijri: "Hijriah (urfi)",
    china: "China",
    maya: "Maya (Hitungan Panjang)",
  },
  // Akhiran tahun Hijriah dan contoh tahun sebelum Masehi.
  tahunHijri: "H",
  sm: "SM",
  form: {
    tanggal: "Tanggal",
    dariKalender: "Dari kalender",
    pilihDariKalender: "Pilih dari kalender (Gregorian)",
    pilihTanggalGregorian: "Pilih tanggal Gregorian dari kalender",
    contohFormat: (kalender: string) => `Contoh format ${kalender}:`,
    konversi: "Konversi",
  },
  api: {
    tidakTerhubung: "API belum bisa dihubungi. Coba lagi sebentar lagi.",
    inputTidakValid: "Input tidak valid. Periksa format tanggal dan pilihan.",
  },
  salin: {
    label: (judul: string) => `Salin hasil ${judul}`,
    tersalin: "Tersalin ke papan klip",
  },
  hasil: {
    gregorian: "Gregorian",
    julian: "Julian",
    hijri: "Hijriah · Urfi",
    china: "China",
    maya: "Maya",
    hanyaChina: "Hanya tersedia untuk 1901–2100.",
  },
  beranda: {
    label: "Konverter Kalender",
    judul: "Konversi 5 Kalender Sekaligus",
    pengantar:
      "Ubah tanggal antara Kalender Gregorian, Kalender Julian, Kalender Hijriah (hisab urfi), Kalender China, dan Kalender Maya. Setiap hasil dapat ditunjukkan langkah-langkah perhitungannya, lengkap dengan varian dan sumbernya.",
    hariIni: "Hari ini",
    berikutnya: "Berikutnya",
    hariLagi: "hari lagi",
    catatanHijri: "Skema II. Epoch Sipil. Setelah magrib masuk ke tanggal berikutnya.",
    catatanChina: (ganzhiHari: string) => `Hari ${ganzhiHari} · Zona Waktu Beijing (UTC+8)`,
    catatanMaya: (tzolkin: string, haab: string, korelasi: number) =>
      `${tzolkin} · ${haab} · Korelasi GMT ${korelasi}`,
    perhatian: "Perhatian:",
    perhatianIsi:
      "Tanggal di Kalender Hijri Hisab Urfi bisa berbeda dengan penetapan resmi berdasarkan rukyat atau hisab lain.",
    mulaiHari: "Kapan sebuah hari dimulai?",
    mulaiHariIsi:
      "Gregorian, Julian, dan Maya berganti pada tengah malam waktu lokal. Hari di Kalender China berganti pada tengah malam waktu Beijing (UTC+8). Hari pada Kalender Hijriah dimulai saat matahari terbenam.",
    caraJudul: "Bagaimana cara kami menghitungnya?",
    cara: [
      [
        "Satu titik pusat",
        "Semua kalender diubah terlebih dulu ke hitungan hari tetap (Rata Die), lalu diubah ke kalender tujuan.",
      ],
      [
        "Diuji berlapis",
        "Berdasar dari literatur, berkas acuan ICU dan Hong Kong Observatory, dilakukan uji sifat, dan terdapat tinjauan manusia.",
      ],
      [
        "Varian ditampilkan",
        "Terdapat skema urfi I–IV, epoch sipil atau astronomis, dan tiga korelasi Maya. Kalau ada lebih dari satu jawaban yang sah, kamu dapat melihat semuanya.",
      ],
    ],
    lihatValidasi: "Lihat status validasi →",
  },
  konversi: {
    label: "Konversi",
    judul: "Konversi Tanggal",
    tahunSm: "Tahun SM ditulis negatif secara astronomis, contoh: 44 SM =",
    skema: "Skema kabisat urfi",
    epoch: "Epoch Hijriah",
    epochSipil: "Sipil (16 Juli 622 J)",
    epochAstronomis: "Astronomis (15 Juli 622 J)",
    korelasi: "Korelasi Maya",
    setelahMagrib: "Setelah magrib",
    bulanKabisat: "Bulan kabisat",
    hasil: "Hasil",
    asal: "Asal",
    hitunganHari: "Hitungan Hari",
    catatanHijri: (skema: string, sipil: boolean, magrib: boolean) =>
      `Skema ${skema}, Epoch ${sipil ? "Sipil" : "Astronomis"}${magrib ? ", setelah magrib" : ""}`,
    catatanChina: (shio: string, bulan: number, kabisat: boolean, hari: number, ganzhiHari: string) =>
      `Tahun ${shio} · bulan ${bulan}${kabisat ? " kabisat" : ""} hari ${hari} · hari ${ganzhiHari}`,
    catatanMaya: (tzolkin: string, haab: string, malam: string, korelasi: number) =>
      `${tzolkin} · ${haab} · ${malam} · Korelasi ${korelasi}`,
    rataDie: (rd: number) => `RD ${rd} · Rata Die`,
    tunjukkanLangkah: "Tunjukkan langkah",
    langkahGregorian: "Gregorian → RD",
    langkahHijri: (skema: string) => `RD → Hijriah urfi (skema ${skema})`,
    langkahMaya: (korelasi: number) => `RD → Maya (korelasi ${korelasi})`,
    rumusSebelum: "Rumus mengikuti Reingold & Dershowitz,",
    rumusBuku: "Calendrical Calculations",
    rumusSesudah: ". Setiap langkah dihitung ulang dan dicocokkan dengan jawaban di atas.",
  },
  bulanan: {
    label: "Kalender Bulanan",
    judulCadangan: "Kalender",
    pindahBulan: "Pindah bulan",
    sebelumnya: "← Sebelumnya",
    bulanIni: "Bulan ini",
    berikutnya: "Berikutnya →",
    namaHari: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
    tanggalDipilih: "Tanggal Dipilih",
    rincianChina: (bulan: number, kabisat: boolean, hari: number) =>
      `Bulan ${bulan}${kabisat ? " kabisat" : ""}, hari ${hari}`,
    bukaDiKonversi: "Buka di Konversi",
    hariIni: "Hari ini",
    keterangan:
      "Klik sebuah tanggal untuk melihat rinciannya. Baris kedua tiap sel adalah tanggal Hijriah urfi (skema II, epoch sipil), berlaku untuk siang hari, dan setelah magrib sudah masuk ke tanggal berikutnya. Baris ketiga adalah tanggal China (nama bulan muncul di awal bulan). Tanda ● menandai",
    zhongqi: "zhongqi",
  },
  validasi: {
    label: "Validasi",
    judul: "Seberapa bisa dipercaya?",
    pengantar:
      "Setiap kalender diuji berlapis. Halaman ini menampilkan statusnya apa adanya, termasuk yang belum punya pembanding independen. Status per 5 November 2026; total 169 tes.",
    statusJudul: "Status per kalender",
    kolom: ["Kalender", "Pembanding", "Tes", "Status"],
    terverifikasi: "✓ Terverifikasi",
    teruji: "○ Teruji",
    status: [
      [
        "Gregorian",
        "Modul datetime Python untuk setiap hari tahun 1–9999; jangkar JD 0, tahun 0 dan negatif",
        "42",
        "terverifikasi",
      ],
      [
        "Hijriah urfi · skema II",
        "ICU islamic-civil dan islamic-tbla: 54.937 titik (setiap pergantian bulan 1–2000 H, setiap hari 1440–1460 H)",
        "50",
        "terverifikasi",
      ],
      [
        "China",
        "Tabel Hong Kong Observatory 1901–2100: setiap hari (73.048) dan setiap zhongqi, dengan pengecualian terdokumentasi di bawah",
        "37",
        "terverifikasi",
      ],
      [
        "Hijriah urfi · skema I, III, IV",
        "Belum ada pembanding independen; sifat struktural (11 kabisat per 30 tahun, siklus 10.631 hari)",
        "bagian dari 47",
        "teruji",
      ],
      [
        "Julian",
        "Jangkar reformasi Oktober 1582, JD 0, abad ke-3; hari berurutan 4713 SM–2101 M",
        "17",
        "teruji",
      ],
      [
        "Maya",
        "Prasasti Palenque (Calendar Round cocok dengan Hitungan Panjang); 13.0.0.0.0 = 21 Des 2012 (GMT)",
        "18",
        "teruji",
      ],
    ] as [string, string, string, "terverifikasi" | "teruji"][],
    definisiTerverifikasi: "Terverifikasi",
    definisiTerverifikasiIsi: ": cocok dengan implementasi atau tabel independen.",
    definisiTeruji: "Teruji",
    definisiTerujiIsi:
      ": lolos jangkar dari literatur dan uji sifat, tetapi pembanding independen belum ada.",
    hkoJudul: "Selisih dengan HKO yang terdokumentasi",
    hko: [
      [
        "24 Apr 1906 (awal bulan), 21 Jan 1909, 23 Nov 1912, 24 Sep 1913 (zhongqi)",
        "HKO mencatat hari berikutnya walaupun menurut efemeris modern momennya 4–27 menit sebelum tengah malam waktu lokal Beijing. Dugaan: mengikuti kalender resmi masa itu. Belum dipastikan.",
      ],
      [
        "28 Sep 2057, 7 Agu 2097 (awal bulan), 19 Mar 2084 (zhongqi)",
        "Momen 0–2 menit setelah tengah malam; HKO sendiri menandai tanggal ini bisa meleset satu hari.",
      ],
      ["23 Des 1951, 21 Jan 1979 (zhongqi)", "Momen kurang dari 30 detik sebelum tengah malam."],
    ],
    hkoCatatan:
      "Satu baris (30 Desember 2069) tidak ada di file teks berbahasa Inggris HKO, tetapi ada di versi berbahasa China; tanggal itu tetap ikut diuji.",
    lapisJudul: "Lapis pengujian",
    lapis: [
      ["Jangkar", "Tanggal yang sudah pasti dari literatur."],
      ["Berkas acuan", "Ribuan tanggal dari sumber independen, dibekukan dan dicek di setiap commit."],
      ["Uji sifat", "Hari berurutan dan bolak-balik konversi untuk jutaan tanggal."],
      ["Pembanding", "Hasil dicocokkan dengan pustaka atau lembaga lain."],
      ["Tinjauan manusia", "Spesifikasi dibaca ulang terhadap sumber aslinya."],
    ],
    sumberJudul: "Sumber",
    sumberReingoldSebelum:
      "Dershowitz & Reingold (1990); Reingold, Dershowitz & Clamen (1993); kode CALENDRICA 4.0 (Apache-2.0) yang menyertai",
    sumberReingoldBuku: "Calendrical Calculations",
    sumberReingoldSesudah: "ed. ke-4 (2018).",
    sumberIcu: "ICU (International Components for Unicode), kalender islamic-civil dan islamic-tbla.",
    sumberSkyfield: "Skyfield dan efemeris JPL DE440s untuk momen bulan baru dan zhongqi.",
    sumberHkoSebelum:
      "Halaman ini memuat informasi yang disalin atau diekstrak dari data yang tersedia di situs Hong Kong Observatory (",
    sumberHkoTautan: "Gregorian-Lunar Calendar Conversion Table",
    sumberHkoSesudah:
      "), situs yang diterbitkan oleh Observatory. Penyediaan informasi ini bukan bentuk kerja sama atau afiliasi dengan Observatory, dan Observatory tidak menyetujui atau merekomendasikan Zetalmanac.",
  },
  tanya: {
    label: "Tanya",
    judul: "Tanya tentang kalender",
    pengantar:
      "Jawaban disusun oleh model AI hanya dari sumber Zetalmanac (spesifikasi kalender dan artikel Wikipedia berlisensi), dengan nomor sumber di setiap fakta. Tanggal dihitung oleh mesin konversi yang sama dengan halaman Konversi. Tanggal Hijriah memakai hisab urfi, jadi tanggal resmi bisa berbeda 1–2 hari.",
    privasi:
      "Jangan menulis data pribadi. Pertanyaan diproses oleh Groq dan Cloudflare tanpa disimpan untuk melatih model, dan tidak dicatat oleh Zetalmanac.",
    belumDikonfigurasi: "Fitur tanya-jawab belum dikonfigurasi.",
    labelPertanyaan: "Pertanyaanmu tentang kalender",
    contoh: [
      "Kapan tahun kabisat dalam hisab urfi?",
      "1 Ramadan 1448 H jatuh pada tanggal berapa Masehi?",
      "Bagaimana bulan kabisat ditentukan dalam kalender China?",
      "What is the Maya Calendar Round?",
    ],
    sisa: (n: number) => `${n} karakter tersisa`,
    mencari: "Mencari jawaban…",
    kirim: "Tanya",
    sumber: "Sumber",
    pembuka: "pembuka",
    olehMesin: "Tanggal dihitung oleh mesin konversi Zetalmanac, bukan oleh model AI.",
    olehModel: (model: string, detik: string) =>
      `Dijawab oleh model AI (${model}) dari sumber di atas dalam ${detik} detik. Periksa sumbernya untuk hal penting.`,
    terlaluBanyak: "Terlalu banyak pertanyaan dalam waktu singkat. Tunggu satu menit lalu coba lagi.",
    galat: "Terjadi galat. Coba lagi beberapa saat lagi.",
    tidakTerhubung: "Tidak bisa menghubungi server. Periksa koneksi internet.",
  },
};

export type Kamus = typeof id;
