// Data tautan IGD. Kartu dengan Drive/Sheets/sistem eksternal dibuka langsung satu klik.
// Halaman tanpa externalUrl tetap memakai halaman GitHub lokal.
window.IGD_LINK_GROUPS = [
  {
    "id": "operasional",
    "urutan": ["operasional-kamar-ranap", "operasional-aviat-in-hospital", "operasional-aviat-out-hospital", "operasional-patient-registration", "operasional-patient-registration-homecare", "panduan-dokumentasi-klinis", "operasional-formulir-igd", "operasional-gdrive-ugd-file"],
    "title": "Beranda Operasional",
    "subtitle": "Tautan kerja harian setiap shift: register, formulir, AVIAT, dan folder IGD.",
    "icon": "⚡",
    "items": [
      {
        "title": "Kamar Rawat Inap",
        "desc": "Ketersediaan bed rawat inap terkini: kosong, terisi, dan rencana pulang per kelas. Cek sebelum terima rujukan.",
        "url": "kamar/",
        "type": "Halaman",
        "tag": "page",
        "slug": "operasional-kamar-ranap",
        "localPath": "kamar/",
        "externalUrl": "",
        "aksi": [
          {"label": "Lihat kamar", "url": "kamar/"},
          {"label": "Lihat Sheet", "url": "https://docs.google.com/spreadsheets/d/1-iyDvdyD8Z9b44PfM5zs2fOFC59rfodC-isTg9XjtOU/edit"}
        ]
      },
      {
        "title": "Panduan Dokumentasi Klinis",
        "desc": "Cek kelengkapan anamnesis, pemeriksaan & penunjang sebelum rekam medis final, supaya diagnosis & tindakan tidak dispute BPJS.",
        "url": "panduan-dokumentasi/",
        "type": "Halaman",
        "tag": "page",
        "slug": "panduan-dokumentasi-klinis",
        "localPath": "panduan-dokumentasi/",
        "externalUrl": ""
      },
      {
        "title": "Formulir IGD",
        "desc": "Folder Google Drive formulir UGD/IGD.",
        "url": "link/operasional-formulir-igd/",
        "type": "Drive",
        "tag": "drive",
        "slug": "operasional-formulir-igd",
        "localPath": "link/operasional-formulir-igd/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/1gDY3QqhHOh5GT_JRnwYLC69R5sRR11wZ"
      },
      {
        "title": "Registrasi Pasien",
        "desc": "REGISTER PASIEN IGD RS SGH.",
        "url": "link/operasional-patient-registration/",
        "type": "Sheets",
        "tag": "sheet",
        "sensitive": true,
        "slug": "operasional-patient-registration",
        "localPath": "link/operasional-patient-registration/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1nGQOl939xO-qo5IoXhhFSsfARX0m3d2e4A61on2F4d4/edit?gid=0"
      },
      {
        "title": "AVIAT (Jaringan RS)",
        "desc": "Akses sistem AVIAT dari jaringan internal rumah sakit.",
        "url": "link/operasional-aviat-in-hospital/",
        "type": "Sistem",
        "tag": "system",
        "sensitive": true,
        "slug": "operasional-aviat-in-hospital",
        "localPath": "link/operasional-aviat-in-hospital/",
        "externalUrl": "http://192.168.30.1/LIVE"
      },
      {
        "title": "AVIAT (Luar Jaringan RS)",
        "desc": "Akses sistem AVIAT dari luar jaringan rumah sakit.",
        "url": "link/operasional-aviat-out-hospital/",
        "type": "Sistem",
        "tag": "system",
        "sensitive": true,
        "slug": "operasional-aviat-out-hospital",
        "localPath": "link/operasional-aviat-out-hospital/",
        "externalUrl": "http://103.105.252.26:8090/LIVE4/Login/Login.aspx"
      },
      {
        "title": "Logbook Harian Perawat",
        "desc": "Log book kerja perawat RS Sedayu General Hospital.",
        "url": "link/operasional-nurse-daily-logbook/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "operasional-nurse-daily-logbook",
        "arsip": true,
        "localPath": "link/operasional-nurse-daily-logbook/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1Cwn8mRk92_I0IaQO1TpvqVAAwViry9Bc/edit?gid=537945572&pli=1"
      },
      {
        "title": "Registrasi Pasien Home Care",
        "desc": "Register pasien HomeCare.",
        "url": "link/operasional-patient-registration-homecare/",
        "type": "Sheets",
        "tag": "sheet",
        "sensitive": true,
        "slug": "operasional-patient-registration-homecare",
        "localPath": "link/operasional-patient-registration-homecare/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1dLFISy0AZ46HDScCAzUaQ54g9ifNcXn7UUvbtchnPBk/edit?gid=0"
      },
      {
        "title": "Folder Drive IGD",
        "desc": "Folder utama file UGD.",
        "url": "link/operasional-gdrive-ugd-file/",
        "type": "Drive",
        "tag": "drive",
        "slug": "operasional-gdrive-ugd-file",
        "localPath": "link/operasional-gdrive-ugd-file/",
        "externalUrl": "https://drive.google.com/drive/folders/1AOTRHYVs-whgqcu0orfASOT1FTyzoANH?usp=sharing"
      }
    ]
  },
  {
    "id": "laporan",
    "title": "Laporan",
    "subtitle": "Operan jaga, laporan kematian, dan cakupan layanan IGD. Akses Pimpinan juga melihat laporan harian, bulanan, keuangan, dan sarana.",
    "icon": "📊",
    "refs": [
      "operasional-operan-jaga",
      "laporan-harian-wa",
      "laporan-kematian-igd",
      "laporan-cakupan-igd",
      "laporan-harian-igd",
      "laporan-bulanan-igd",
      "operasional-billing-pasien",
      "operasional-claim-bpjs-tk",
      "operasional-inventaris-igd",
      "manajemen-berita-acara-serah-terima-barang",
      "manajemen-berita-acara-perbaikan-and-permintaan",
      "manajemen-input-suhu-ruangan",
      "manajemen-data-ambulance"
    ],
    "refsPimpinan": ["operasional-billing-pasien", "operasional-claim-bpjs-tk", "operasional-inventaris-igd", "manajemen-berita-acara-serah-terima-barang", "manajemen-berita-acara-perbaikan-and-permintaan", "manajemen-input-suhu-ruangan", "manajemen-data-ambulance"],
    "kelompok": [{"judul": "Laporan Pelayanan", "slugs": ["operasional-operan-jaga", "laporan-harian-wa", "laporan-kematian-igd", "laporan-cakupan-igd"]}, {"judul": "Laporan Harian & Bulanan", "slugs": ["laporan-harian-igd", "laporan-bulanan-igd"]}, {"judul": "Keuangan & Klaim", "slugs": ["operasional-billing-pasien", "operasional-claim-bpjs-tk"]}, {"judul": "Sarana, Alat & Logistik", "slugs": ["operasional-inventaris-igd", "manajemen-berita-acara-serah-terima-barang", "manajemen-berita-acara-perbaikan-and-permintaan", "manajemen-input-suhu-ruangan", "manajemen-data-ambulance"]}],
    "items": [
      {
        "title": "Laporan Harian IGD (WA)",
        "desc": "Laporan 24 jam per shift format WhatsApp, otomatis dari Register: pasien (inisial, diagnosis, triase, tindak lanjut), petugas jaga, dan rekap.",
        "url": "laporan-perawat/",
        "type": "Halaman",
        "tag": "page",
        "slug": "laporan-harian-wa",
        "localPath": "laporan-perawat/",
        "externalUrl": "",
        "aksi": [
          {"label": "Buat & salin laporan", "url": "laporan-perawat/"}
        ]
      },
      {
        "title": "Operan Jaga IGD",
        "desc": "Serah terima antar shift: pasien diambil dari Register, lengkapi SOAP & follow up. Setiap simpan, Word terkirim ke Telegram dan tersimpan di Drive per hari.",
        "url": "operan/",
        "type": "Halaman",
        "tag": "page",
        "slug": "operasional-operan-jaga",
        "localPath": "operan/",
        "externalUrl": "",
        "aksi": [
          {"label": "Buka operan", "url": "operan/"},
          {"label": "Folder bulan ini", "url": "laporan/folder/?f=operan"}
        ]
      },
      {
        "title": "Laporan Kematian IGD",
        "desc": "Isi laporan pasien DOA dan meninggal di IGD lewat web. Laporan tersimpan otomatis di folder Drive per tahun.",
        "url": "https://script.google.com/macros/s/AKfycbw4EHXVeYZGAvkXzxntfFEU9WBmxTXO0QvXi4nV9xVq3mhKgiQ98SgKMFfLqjQfwcrYuA/exec",
        "type": "Web App",
        "tag": "page",
        "slug": "laporan-kematian-igd",
        "localPath": "",
        "externalUrl": "https://script.google.com/macros/s/AKfycbw4EHXVeYZGAvkXzxntfFEU9WBmxTXO0QvXi4nV9xVq3mhKgiQ98SgKMFfLqjQfwcrYuA/exec",
        "aksi": [
          {"label": "Isi laporan", "url": "https://script.google.com/macros/s/AKfycbw4EHXVeYZGAvkXzxntfFEU9WBmxTXO0QvXi4nV9xVq3mhKgiQ98SgKMFfLqjQfwcrYuA/exec"},
          {"label": "Folder tahun ini", "url": "laporan/folder/?f=kematian"}
        ]
      },
      {
        "title": "Laporan Harian IGD (Word) & Konversi",
        "desc": "Arsip laporan harian otomatis tiap pagi (Word) per bulan, beserta spreadsheet Konversi IGD.",
        "url": "laporan/folder/?f=harian",
        "type": "Drive",
        "tag": "drive",
        "slug": "laporan-harian-igd-drive",
        "localPath": "laporan/folder/?f=harian",
        "externalUrl": "",
        "akses": "pimpinan",
        "arsip": true
      },
      {
        "title": "Arsip Laporan Bulanan & Cakupan IGD",
        "desc": "PDF laporan bulanan dan buku laporan cakupan (Total + sheet per bulan) yang dibuat otomatis tiap tanggal 1.",
        "url": "laporan/folder/?f=bulanan",
        "type": "Drive",
        "tag": "drive",
        "slug": "laporan-bulanan-igd-drive",
        "localPath": "laporan/folder/?f=bulanan",
        "externalUrl": "",
        "akses": "pimpinan",
        "arsip": true
      },
      {
        "title": "Laporan Harian IGD",
        "desc": "Laporan 24 jam (07.00–07.00) dari Register: buat, kirim ke Telegram, unduh Word/PDF, dan buka Konversi rawat inap.",
        "url": "laporan-harian/",
        "type": "Halaman",
        "tag": "page",
        "slug": "laporan-harian-igd",
        "localPath": "laporan-harian/",
        "externalUrl": "",
        "akses": "pimpinan",
        "aksi": [
          {"label": "Buka laporan", "url": "laporan-harian/"},
          {"label": "Folder bulan ini", "url": "laporan/folder/?f=harian"}
        ]
      },
      {
        "title": "Laporan Bulanan IGD",
        "desc": "Laporan bulanan dari Register: triase, disposisi, konversi rawat inap. Kirim ke Telegram atau unduh JPG/PDF.",
        "url": "laporan-bulanan/",
        "type": "Halaman",
        "tag": "page",
        "slug": "laporan-bulanan-igd",
        "localPath": "laporan-bulanan/",
        "externalUrl": "",
        "akses": "pimpinan",
        "aksi": [
          {"label": "Buka laporan", "url": "laporan-bulanan/"},
          {"label": "Arsip tahun ini", "url": "laporan/folder/?f=bulanan"}
        ]
      },
      {
        "title": "Laporan Kunjungan & Cakupan IGD",
        "desc": "Cakupan layanan per bulan dari Register: kunjungan, jaminan, kegawatan, ATS, tindak lanjut, serta 10 diagnosis & tindakan terbanyak.",
        "url": "cakupan/",
        "type": "Halaman",
        "tag": "page",
        "slug": "laporan-cakupan-igd",
        "localPath": "cakupan/",
        "externalUrl": "",
        "aksi": [
          {"label": "Buka cakupan", "url": "cakupan/"},
          {"label": "Buku cakupan", "url": "laporan/folder/?f=cakupan"}
        ]
      }
    ]
  },
  {
    "id": "jadwal",
    "title": "Jadwal Medis",
    "subtitle": "Jadwal dokter, perawat, dan konsulen DPJP IGD.",
    "icon": "📅",
    "items": [
      {
        "title": "Jadwal Jaga Medis",
        "desc": "Halaman jadwal tugas medis IGD.",
        "url": "link/operasional-medical-duty-schedule/",
        "type": "Halaman",
        "tag": "page",
        "slug": "operasional-medical-duty-schedule",
        "arsip": true,
        "localPath": "link/operasional-medical-duty-schedule/",
        "externalUrl": ""
      },
      {
        "title": "Jadwal Konsul DPJP",
        "desc": "File jadwal konsul DPJP SGH terbaru (Okt 2026).",
        "url": "link/jadwal-jadwal-on-call-dpjp-igd/",
        "type": "Drive",
        "tag": "drive",
        "slug": "jadwal-jadwal-on-call-dpjp-igd",
        "localPath": "link/jadwal-jadwal-on-call-dpjp-igd/",
        "externalUrl": "https://drive.google.com/file/d/1kkbCpCsebqDlnueyORO6UsW-2Ok48DGW/view?usp=drive_link"
      },
      {
        "title": "Jadwal Dokter Umum",
        "desc": "Spreadsheet jadwal dokter umum SGH.",
        "url": "link/jadwal-jadwal-dokter-umum/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "jadwal-jadwal-dokter-umum",
        "localPath": "link/jadwal-jadwal-dokter-umum/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1ZUctcT-ivLDZKItQV1MmFRKpGBymmS8_lRioD7qnARY/edit?gid=1779060015"
      },
      {
        "title": "Jadwal Perawat",
        "desc": "Spreadsheet jadwal perawat IGD RS SGH 2026.",
        "url": "link/jadwal-jadwal-perawat/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "jadwal-jadwal-perawat",
        "localPath": "link/jadwal-jadwal-perawat/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1RHwYk8x6YfzlgUieSNN6FhAk6Me1Ae25rqsqdT0nWzE/edit?usp=drive_link"
      }
    ]
  },
  {
    "id": "struktur",
    "title": "Struktur Organisasi",
    "subtitle": "Halaman struktur dan pembagian peran dalam unit emergensi.",
    "icon": "👥",
    "items": [
      {
        "title": "Bagan Struktur Organisasi",
        "desc": "Struktur organisasi dan daftar tim IGD.",
        "url": "link/struktur-organizational-structure/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-organizational-structure",
        "arsip": true,
        "localPath": "link/struktur-organizational-structure/",
        "externalUrl": ""
      },
      {
        "title": "Kepala Instalasi IGD",
        "desc": "Kepala Instalasi/Unit Emergensi.",
        "url": "link/struktur-head-of-emergency-department/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-head-of-emergency-department",
        "localPath": "link/struktur-head-of-emergency-department/",
        "externalUrl": "",
        "photo": "assets/staff/dr-nurul-khafidz-subekti.jpg?v=2",
        "personName": "dr. Nurul Khafidz Subekti, AIFO-K",
        "personRole": "Head of Emergency Department"
      },
      {
        "title": "Kepala Ruang IGD",
        "desc": "Manajer ruang IGD dan link manajemen.",
        "url": "link/struktur-emergency-room-manager/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-emergency-room-manager",
        "localPath": "link/struktur-emergency-room-manager/",
        "externalUrl": "",
        "photo": "assets/staff/linggar-dwi-cahyo.jpg?v=2",
        "personName": "Linggar Dwi Cahyo, S.Kep., Ners",
        "personRole": "Emergency Room Manager"
      },
      {
        "title": "Sekretaris",
        "desc": "Sekretaris IGD dan dokumen meeting.",
        "url": "link/struktur-secretary/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-secretary",
        "localPath": "link/struktur-secretary/",
        "externalUrl": "",
        "photo": "assets/staff/irma-nafiyati.jpg?v=2",
        "personName": "Irma Nafiyati, Amd.Kep",
        "personRole": "Sekretaris IGD"
      },
      {
        "title": "Penanggung Jawab Keuangan",
        "desc": "Manajer keuangan unit IGD.",
        "url": "link/struktur-finance-manager/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-finance-manager",
        "localPath": "link/struktur-finance-manager/",
        "externalUrl": "",
        "photo": "assets/staff/devi-rikah-anugraini.jpg?v=2",
        "personName": "Devi Rikah Anugraini, AMK",
        "personRole": "Keuangan IGD"
      },
      {
        "title": "Divisi EMR (Ambulans)",
        "desc": "Emergency Medical Response: ambulans, transfer, dan rujukan pasien.",
        "url": "link/struktur-emr-division/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-emr-division",
        "localPath": "link/struktur-emr-division/",
        "externalUrl": "",
        "photo": "assets/staff/farel-govind-alfayed-ariyanto.jpg?v=2",
        "personName": "Farel Govind Alfayed Ariyanto, S.Kep., Ners",
        "personRole": "EMR Division"
      },
      {
        "title": "Divisi Pendidikan dan Pelatihan",
        "desc": "Divisi pelatihan dan pengembangan.",
        "url": "link/struktur-training-and-development-division/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-training-and-development-division",
        "localPath": "link/struktur-training-and-development-division/",
        "externalUrl": "",
        "photo": "assets/staff/angelica-rendisa-putri-priyono.jpg?v=2",
        "personName": "Angelica Rendisa Putri Priyono, Amd.Kep",
        "personRole": "Training and Development Division"
      },
      {
        "title": "Divisi Inventaris",
        "desc": "Divisi inventaris unit IGD.",
        "url": "link/struktur-inventory-division/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-inventory-division",
        "localPath": "link/struktur-inventory-division/",
        "externalUrl": "",
        "photo": "assets/staff/rio-agil-nurhendratno.jpg?v=2",
        "personName": "Rio Agil Nurhendratno, Amd.Kep",
        "personRole": "Inventory Division"
      },
      {
        "title": "Divisi Pemeliharaan Alat",
        "desc": "Divisi pemeliharaan alat.",
        "url": "link/struktur-equipment-maintenance-division/",
        "type": "Halaman",
        "tag": "page",
        "slug": "struktur-equipment-maintenance-division",
        "localPath": "link/struktur-equipment-maintenance-division/",
        "externalUrl": "",
        "photo": "assets/staff/triosep-satrio-wijaya.jpg?v=2",
        "personName": "Triosep Satrio Wijaya, Amd.Kep",
        "personRole": "Equipment Maintenance Division"
      }
    ]
  },
  {
    "id": "manajemen",
    "title": "Manajemen Unit",
    "subtitle": "Laporan, rapat dan notulen, SDM dan pelatihan, inventaris dan stok, serta administrasi keuangan.",
    "icon": "🧭",
    "kelompok": [{"judul": "SDM & Kepegawaian", "slugs": ["manajemen-sip-perawat-and-bidan", "manajemen-spk-rkk", "operasional-in-house-training"]}, {"judul": "Keuangan & Klaim", "slugs": ["operasional-billing-pasien", "operasional-claim-bpjs-tk", "panduan-dokumentasi-klinis"]}, {"judul": "Sarana, Alat & Logistik", "slugs": ["operasional-inventaris-igd", "manajemen-berita-acara-serah-terima-barang", "manajemen-berita-acara-perbaikan-and-permintaan", "manajemen-input-suhu-ruangan", "manajemen-data-ambulance"]}],
    "items": [
      {
        "title": "Suhu Ruangan",
        "desc": "Monitoring suhu & kelembapan IGD tiap shift: isi langsung dari HP, tersimpan ke Google Sheet.",
        "url": "suhu/",
        "type": "Halaman",
        "tag": "page",
        "slug": "manajemen-input-suhu-ruangan",
        "localPath": "suhu/",
        "externalUrl": "",
        "aksi": [
          {"label": "Input suhu", "url": "suhu/"},
          {"label": "Lihat Sheet", "url": "https://docs.google.com/spreadsheets/d/1ZsYjDGx_zfm6hKRXqO7IiR7qO1vcbfWp-2cwR0QeGOY/edit"}
        ]
      },
      {
        "title": "Laporan Kunjungan IGD",
        "desc": "Laporan kunjungan/pelayanan IGD RS SGH.",
        "url": "link/manajemen-laporan-kunjungan-igd/",
        "type": "Sheets",
        "tag": "sheet",
        "sensitive": true,
        "slug": "manajemen-laporan-kunjungan-igd",
        "localPath": "link/manajemen-laporan-kunjungan-igd/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1Lzsf7r-Qgu0dQQ_QMq8tNiCASQX3-ocilMLSvErOP80/edit?gid=0&hl=id",
        "arsip": true
      },
      {
        "title": "SPK RKK",
        "desc": "Folder SPK dan RKK tenaga kesehatan RS SGH 2026.",
        "url": "link/manajemen-spk-rkk/",
        "type": "Drive",
        "tag": "drive",
        "slug": "manajemen-spk-rkk",
        "localPath": "link/manajemen-spk-rkk/",
        "externalUrl": "https://drive.google.com/drive/folders/1JAnpqMQb9Nag5YhhiKlBk8h1RhP2515j",
        "akses": "pimpinan"
      },
      {
        "title": "Data Ambulans",
        "desc": "Folder data ambulans.",
        "url": "link/manajemen-data-ambulance/",
        "type": "Drive",
        "tag": "drive",
        "slug": "manajemen-data-ambulance",
        "localPath": "link/manajemen-data-ambulance/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/18x-MZ-tksmhZd2FN7kjeUianIdFb4UfD"
      },
      {
        "title": "Notulen Rapat",
        "desc": "Folder meeting IGD.",
        "url": "link/manajemen-notulen-meeting/",
        "type": "Drive",
        "tag": "drive",
        "slug": "manajemen-notulen-meeting",
        "arsip": true,
        "localPath": "link/manajemen-notulen-meeting/",
        "externalUrl": "https://drive.google.com/drive/u/0/folders/1JFvOm19Rct65OqY9J9FG-bggsaHM2GYT"
      },
      {
        "title": "SIP Perawat & Bidan",
        "desc": "Spreadsheet SIP perawat dan bidan IGD SGH.",
        "url": "link/manajemen-sip-perawat-and-bidan/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "manajemen-sip-perawat-and-bidan",
        "localPath": "link/manajemen-sip-perawat-and-bidan/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1mILZ0LbHp8Fa7KmOy3KHCSGQznwJk4JZz2hgh_9Q7fw/edit?usp=drive_link",
        "akses": "pimpinan"
      },
      {
        "title": "Rekap Pelatihan Internal (IHT)",
        "desc": "Rencana dan bukti pelaksanaan pelatihan IHT.",
        "url": "link/manajemen-iht/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "manajemen-iht",
        "arsip": true,
        "localPath": "link/manajemen-iht/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1w6doKENmyzpjmF3WvqpFIOqqPKZKPBKn66OwHFiqG2s/edit?gid=1681802920"
      },
      {
        "title": "Jadwal Pemeliharaan Alat",
        "desc": "Jadwal pemeliharaan peralatan IGD.",
        "url": "link/manajemen-maintenance-schedule/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "manajemen-maintenance-schedule",
        "arsip": true,
        "localPath": "link/manajemen-maintenance-schedule/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1ir63D8GB5FQvTUrhXc2Zcxy0pzMqRVtemPWEY7pJtZA/edit?usp=sharing"
      },
      {
        "title": "Berita Acara Serah Terima Barang",
        "desc": "Folder berita acara serah terima barang.",
        "url": "link/manajemen-berita-acara-serah-terima-barang/",
        "type": "Drive",
        "tag": "drive",
        "slug": "manajemen-berita-acara-serah-terima-barang",
        "localPath": "link/manajemen-berita-acara-serah-terima-barang/",
        "externalUrl": "https://drive.google.com/drive/folders/1naefLJjpFaEwlOZcfWsew8l6YZ6pvVBJ?usp=drive_link"
      },
      {
        "title": "Berita Acara Perbaikan & Permintaan",
        "desc": "Folder BA perbaikan dan permintaan.",
        "url": "link/manajemen-berita-acara-perbaikan-and-permintaan/",
        "type": "Drive",
        "tag": "drive",
        "slug": "manajemen-berita-acara-perbaikan-and-permintaan",
        "localPath": "link/manajemen-berita-acara-perbaikan-and-permintaan/",
        "externalUrl": "https://drive.google.com/drive/folders/1YjwgSk9B-Y7XXslVKqcdxasmhBD2o9Lr?usp=drive_link"
      },
      {
        "title": "Notulen Laporan Pagi",
        "desc": "Spreadsheet notulen morning report.",
        "url": "link/manajemen-notulensi-morning-report/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "manajemen-notulensi-morning-report",
        "arsip": true,
        "localPath": "link/manajemen-notulensi-morning-report/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/18Ac9z5tJaeNu_GZhMGtop0rwHIvZFqqzg3UC_xcX4R8/edit?usp=sharing"
      },
      {
        "title": "Stok Obat",
        "desc": "Database farmasi/stok obat SGH.",
        "url": "link/manajemen-stok-obat/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "manajemen-stok-obat",
        "arsip": true,
        "localPath": "link/manajemen-stok-obat/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1wjbyoVb2a19boCgN4BTqGNI_xfvWa9ZNj3Y5cSbRkF0/edit?usp=drivesdk"
      },
      {
        "title": "Billing Pasien",
        "desc": "Nota tindakan/manual pasien IGD.",
        "url": "link/operasional-billing-pasien/",
        "type": "Sheets",
        "tag": "sheet",
        "sensitive": true,
        "slug": "operasional-billing-pasien",
        "localPath": "link/operasional-billing-pasien/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1-XNkQFoD4jiRzKBqbok7cCmAp2fXvedEDBBXa4y3ivY/edit?usp=drivesdk",
        "akses": "pimpinan"
      },
      {
        "title": "Rapat",
        "desc": "Folder notulen dan dokumen meeting IGD.",
        "url": "link/operasional-meeting/",
        "type": "Drive",
        "tag": "drive",
        "slug": "operasional-meeting",
        "arsip": true,
        "localPath": "link/operasional-meeting/",
        "externalUrl": "https://drive.google.com/drive/u/0/folders/1JFvOm19Rct65OqY9J9FG-bggsaHM2GYT"
      },
      {
        "title": "Pelatihan Internal (IHT)",
        "desc": "Pengajuan dan monitoring pelatihan IHT per unit.",
        "url": "link/operasional-in-house-training/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "operasional-in-house-training",
        "localPath": "link/operasional-in-house-training/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1w6doKENmyzpjmF3WvqpFIOqqPKZKPBKn66OwHFiqG2s/edit?gid=1681802920"
      },
      {
        "title": "Inventaris IGD",
        "desc": "Daftar inventaris dan alat medis IGD.",
        "url": "link/operasional-inventaris-igd/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "operasional-inventaris-igd",
        "localPath": "link/operasional-inventaris-igd/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1W5rmQ6pNs6GGLbU-kqOLeCXxm8tiUI8l3tgD1MIA5tw/edit?usp=sharing"
      },
      {
        "title": "Laporan Resmi",
        "desc": "Halaman berita acara dan laporan resmi.",
        "url": "link/operasional-official-report/",
        "type": "Halaman",
        "tag": "page",
        "slug": "operasional-official-report",
        "arsip": true,
        "localPath": "link/operasional-official-report/",
        "externalUrl": ""
      },
      {
        "title": "Laporan Pagi (Morning Report)",
        "desc": "Halaman morning report IGD.",
        "url": "link/operasional-morning-report/",
        "type": "Halaman",
        "tag": "page",
        "slug": "operasional-morning-report",
        "arsip": true,
        "localPath": "link/operasional-morning-report/",
        "externalUrl": ""
      },
      {
        "title": "Laporan Bulanan Pelayanan",
        "desc": "Spreadsheet laporan kunjungan/pelayanan IGD.",
        "url": "link/operasional-laporan-bulanan-pelayanan/",
        "type": "Sheets",
        "tag": "sheet",
        "sensitive": true,
        "slug": "operasional-laporan-bulanan-pelayanan",
        "arsip": true,
        "localPath": "link/operasional-laporan-bulanan-pelayanan/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1Lzsf7r-Qgu0dQQ_QMq8tNiCASQX3-ocilMLSvErOP80/edit?gid=0&hl=id"
      },
      {
        "title": "Klaim BPJS Ketenagakerjaan",
        "desc": "Folder foto kondisi pasien BPJS Ketenagakerjaan.",
        "url": "link/operasional-claim-bpjs-tk/",
        "type": "Drive",
        "tag": "drive",
        "sensitive": true,
        "slug": "operasional-claim-bpjs-tk",
        "localPath": "link/operasional-claim-bpjs-tk/",
        "externalUrl": "https://drive.google.com/drive/folders/1BqG8d_EixAMk_5tH0gDiHn-OYOxDaAkr?usp=drive_link"
      }
    ]
  },
  {
    "id": "kebijakan",
    "title": "Kebijakan & Regulasi",
    "subtitle": "Kumpulan regulasi nasional dan kebijakan terkait pelayanan kegawatdaruratan.",
    "icon": "📚",
    "urutan": ["kebijakan-pmk-no-129-tahun-2008", "kebijakan-permenkes-no-290-tahun-2009", "kebijakan-pmk-no-308-tahun-2017", "kebijakan-permenkes-nomor-4-tahun-2018", "kebijakan-pmk-47-tahun-2018", "kebijakan-permenkes-nomor-4-tahun-2019", "kebijakan-permenkes-nomor-24-tahun-2022", "kebijakan-undang-undang-nomor-17-tahun-2023", "kebijakan-pp-nomor-28-tahun-2024", "kebijakan-kmk-no-hk-01-07-menkes-1596-2024"],
    "items": [
      {
        "title": "Kebijakan Pelayanan IGD",
        "desc": "Halaman induk kebijakan IGD.",
        "url": "link/kebijakan-emergency-department-policies/",
        "type": "Halaman",
        "tag": "page",
        "slug": "kebijakan-emergency-department-policies",
        "arsip": true,
        "localPath": "link/kebijakan-emergency-department-policies/",
        "externalUrl": ""
      },
      {
        "title": "Kepmenkes No. 129 Tahun 2008",
        "desc": "Regulasi standar pelayanan minimal rumah sakit.",
        "url": "link/kebijakan-pmk-no-129-tahun-2008/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-pmk-no-129-tahun-2008",
        "localPath": "link/kebijakan-pmk-no-129-tahun-2008/",
        "externalUrl": "https://drive.google.com/file/d/1PL3mronK1LCDNUMxICEmV4osf7atY9mL/view?usp=drive_link"
      },
      {
        "title": "Permenkes No. 290 Tahun 2009",
        "desc": "Persetujuan tindakan kedokteran.",
        "url": "link/kebijakan-permenkes-no-290-tahun-2009/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-permenkes-no-290-tahun-2009",
        "localPath": "link/kebijakan-permenkes-no-290-tahun-2009/",
        "externalUrl": "https://drive.google.com/file/d/1txjX6x39CFFeyCQbZdU8_ZkPGWKpQMOl/view?usp=drive_link"
      },
      {
        "title": "Permenkes No. 308 Tahun 2017",
        "desc": "Keselamatan pasien.",
        "url": "link/kebijakan-pmk-no-308-tahun-2017/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-pmk-no-308-tahun-2017",
        "localPath": "link/kebijakan-pmk-no-308-tahun-2017/",
        "externalUrl": "https://drive.google.com/file/d/1VY0gkoCWP84uEdyJ7fVYJDHISVcHZHoe/view?usp=drive_link"
      },
      {
        "title": "Permenkes No. 47 Tahun 2018",
        "desc": "Pelayanan kegawatdaruratan.",
        "url": "link/kebijakan-pmk-47-tahun-2018/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-pmk-47-tahun-2018",
        "localPath": "link/kebijakan-pmk-47-tahun-2018/",
        "externalUrl": "https://drive.google.com/file/d/1H1OVIauld4Cxq96rbRL7uNKByMkM6OPG/view?usp=drive_link"
      },
      {
        "title": "Permenkes No. 4 Tahun 2018",
        "desc": "Regulasi rumah sakit.",
        "url": "link/kebijakan-permenkes-nomor-4-tahun-2018/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-permenkes-nomor-4-tahun-2018",
        "localPath": "link/kebijakan-permenkes-nomor-4-tahun-2018/",
        "externalUrl": "https://drive.google.com/file/d/1I9A2ezg7rbf1Hc6_2yP5jBjOwuoz7Oh_/view?usp=drive_link"
      },
      {
        "title": "Permenkes No. 4 Tahun 2019",
        "desc": "Regulasi standar teknis mutu pelayanan dasar.",
        "url": "link/kebijakan-permenkes-nomor-4-tahun-2019/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-permenkes-nomor-4-tahun-2019",
        "localPath": "link/kebijakan-permenkes-nomor-4-tahun-2019/",
        "externalUrl": "https://drive.google.com/file/d/1dVFGsyqIvcCgVz1BeSUKGhs7EeS7XFbL/view?usp=drive_link"
      },
      {
        "title": "Permenkes No. 24 Tahun 2022",
        "desc": "Rekam medis.",
        "url": "link/kebijakan-permenkes-nomor-24-tahun-2022/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-permenkes-nomor-24-tahun-2022",
        "localPath": "link/kebijakan-permenkes-nomor-24-tahun-2022/",
        "externalUrl": "https://drive.google.com/file/d/1t69qkdgGLoTfBJwy40PapwEqVi0ZN72s/view?usp=drive_link"
      },
      {
        "title": "UU No. 17 Tahun 2023",
        "desc": "Undang-undang kesehatan.",
        "url": "link/kebijakan-undang-undang-nomor-17-tahun-2023/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-undang-undang-nomor-17-tahun-2023",
        "localPath": "link/kebijakan-undang-undang-nomor-17-tahun-2023/",
        "externalUrl": "https://drive.google.com/file/d/1ggIxaWKHAyX-NBnpVwcvrUAIHofau69S/view?usp=drive_link"
      },
      {
        "title": "Kepmenkes No. HK.01.07/MENKES/1596/2024",
        "desc": "Keputusan Menteri Kesehatan.",
        "url": "link/kebijakan-kmk-no-hk-01-07-menkes-1596-2024/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-kmk-no-hk-01-07-menkes-1596-2024",
        "localPath": "link/kebijakan-kmk-no-hk-01-07-menkes-1596-2024/",
        "externalUrl": "https://drive.google.com/file/d/1x6ZFWX79aCrqzPlGtjk_rmuRD3f10-v0/view?usp=drive_link"
      },
      {
        "title": "PP No. 28 Tahun 2024",
        "desc": "Peraturan Pemerintah bidang kesehatan.",
        "url": "link/kebijakan-pp-nomor-28-tahun-2024/",
        "type": "Regulasi",
        "tag": "policy",
        "slug": "kebijakan-pp-nomor-28-tahun-2024",
        "localPath": "link/kebijakan-pp-nomor-28-tahun-2024/",
        "externalUrl": "https://drive.google.com/file/d/1HT8X2Z0dO_mLsUer6e13pwBeb5HohY62/view?usp=drive_link"
      }
    ]
  },
  {
    "id": "pedoman",
    "title": "Pedoman, SPO & Form",
    "subtitle": "Pedoman pelayanan, pengorganisasian, triage, SPO, formulir, dan employee file.",
    "icon": "📝",
    "kelompok": [{"judul": "Pedoman & Panduan", "slugs": ["pedoman-pedoman-pelayanan-igd", "pedoman-pedoman-pengorganisasian-igd", "pedoman-panduan-triage"]}, {"judul": "SPO", "slugs": ["pedoman-spo-igd", "pedoman-spo-ponex", "pedoman-spo-pemulasaran"]}, {"judul": "Pedoman Profesi", "slugs": ["pedoman-dokter", "pedoman-perawat", "pedoman-bidan", "pedoman-driver"]}, {"judul": "Formulir", "slugs": ["pedoman-form-igd"]}],
    "items": [
      {
        "title": "Panduan Pelayanan Gawat Darurat",
        "desc": "Halaman pedoman IGD.",
        "url": "link/pedoman-emergency-department-guidelines/",
        "type": "Halaman",
        "tag": "page",
        "slug": "pedoman-emergency-department-guidelines",
        "arsip": true,
        "localPath": "link/pedoman-emergency-department-guidelines/",
        "externalUrl": ""
      },
      {
        "title": "Pedoman Pelayanan IGD",
        "desc": "Pedoman pelayanan UGD RS SGH.",
        "url": "link/pedoman-pedoman-pelayanan-igd/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-pedoman-pelayanan-igd",
        "localPath": "link/pedoman-pedoman-pelayanan-igd/",
        "externalUrl": "https://drive.google.com/file/d/1q2UvC1CmIDcx5crCz_jrupnPeH5an_po/view?usp=drive_link"
      },
      {
        "title": "Pedoman Pengorganisasian IGD",
        "desc": "Pedoman pengorganisasian unit IGD.",
        "url": "link/pedoman-pedoman-pengorganisasian-igd/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-pedoman-pengorganisasian-igd",
        "localPath": "link/pedoman-pedoman-pengorganisasian-igd/",
        "externalUrl": "https://drive.google.com/file/d/1OEYocDn5a27mGt9Ryjx4CN_g5-yJpbHg/view?usp=drive_link"
      },
      {
        "title": "Panduan Triase",
        "desc": "Panduan triase IGD.",
        "url": "link/pedoman-panduan-triage/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-panduan-triage",
        "localPath": "link/pedoman-panduan-triage/",
        "externalUrl": "https://drive.google.com/file/d/1yho-rIrcwMwaU2Aq1AuXr9SXiTlgFDBz/view?usp=drive_link"
      },
      {
        "title": "Kumpulan SPO Gawat Darurat",
        "desc": "Halaman SPO IGD.",
        "url": "link/pedoman-emergency-department-sop/",
        "type": "Halaman",
        "tag": "page",
        "slug": "pedoman-emergency-department-sop",
        "arsip": true,
        "localPath": "link/pedoman-emergency-department-sop/",
        "externalUrl": ""
      },
      {
        "title": "SPO IGD",
        "desc": "Folder SPO Pelayanan IGD.",
        "url": "link/pedoman-spo-igd/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-spo-igd",
        "localPath": "link/pedoman-spo-igd/",
        "externalUrl": "https://drive.google.com/drive/folders/1nohEj1Nyxq_pMrglIyy_Otpk0L3vRi-p?usp=drive_link"
      },
      {
        "title": "SPO PONEX",
        "desc": "Folder SPO PONEX.",
        "url": "link/pedoman-spo-ponex/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-spo-ponex",
        "localPath": "link/pedoman-spo-ponex/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/1uzvl3Ho0ju8w2rS8RgYo3oF8FYw4o76Q"
      },
      {
        "title": "SPO Pemulasaran",
        "desc": "Folder SPO pemulasaran.",
        "url": "link/pedoman-spo-pemulasaran/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-spo-pemulasaran",
        "localPath": "link/pedoman-spo-pemulasaran/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/1cz6eqcV9RZgz4KNj95Q0ve4jY0UGmfSR"
      },
      {
        "title": "Formulir Asesmen",
        "desc": "Halaman assessment form.",
        "url": "link/pedoman-assessment-form/",
        "type": "Halaman",
        "tag": "page",
        "slug": "pedoman-assessment-form",
        "arsip": true,
        "localPath": "link/pedoman-assessment-form/",
        "externalUrl": ""
      },
      {
        "title": "Formulir IGD",
        "desc": "Folder formulir IGD/UGD.",
        "url": "link/pedoman-form-igd/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-form-igd",
        "localPath": "link/pedoman-form-igd/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/1gDY3QqhHOh5GT_JRnwYLC69R5sRR11wZ"
      },
      {
        "title": "Berkas Kepegawaian",
        "desc": "Halaman employee file.",
        "url": "link/pedoman-employee-file/",
        "type": "Halaman",
        "tag": "page",
        "slug": "pedoman-employee-file",
        "localPath": "link/pedoman-employee-file/",
        "externalUrl": "",
        "akses": "pimpinan"
      },
      {
        "title": "Pedoman Dokter",
        "desc": "Folder employee file dokter.",
        "url": "link/pedoman-dokter/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-dokter",
        "localPath": "link/pedoman-dokter/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/1r2hr3g-1NP6f00YG6yDrPLn4aSkOoqiM"
      },
      {
        "title": "Pedoman Perawat",
        "desc": "Folder employee file perawat.",
        "url": "link/pedoman-perawat/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-perawat",
        "localPath": "link/pedoman-perawat/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/16-mNpfXIiMrkP6yLGj4Pg5lfHxntRRAC"
      },
      {
        "title": "Pedoman Bidan",
        "desc": "Folder employee file bidan.",
        "url": "link/pedoman-bidan/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-bidan",
        "localPath": "link/pedoman-bidan/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/1VktmNNEwgDjZX-sMwCCMLVU5C5zQk4YJ"
      },
      {
        "title": "Pedoman Pengemudi Ambulans",
        "desc": "Folder employee file driver.",
        "url": "link/pedoman-driver/",
        "type": "Drive",
        "tag": "drive",
        "slug": "pedoman-driver",
        "localPath": "link/pedoman-driver/",
        "externalUrl": "https://drive.google.com/drive/u/1/folders/1il-5fH5raVCJ-QyYoZYtPSXXaL71_zjO"
      }
    ]
  },
  {
    "id": "akreditasi",
    "title": "Akreditasi",
    "subtitle": "Dashboard dokumen akreditasi, regulasi, jadwal, instrumen, dan PPS.",
    "icon": "🏥",
    "kelompok": [{"judul": "Standar & Instrumen", "slugs": ["akreditasi-standar-akreditasi-rumah-sakit", "akreditasi-instrumen-akreditasi-rs"]}, {"judul": "Tim & Persiapan Survei", "slugs": ["akreditasi-time-line-and-tim-akreditasi", "akreditasi-pic-per-elemen", "akreditasi-jadwal-karantina", "akreditasi-daftar-pertanyaan"]}, {"judul": "Regulasi & Dokumen", "slugs": ["akreditasi-daftar-regulasi", "akreditasi-daftar-nomor-regulasi", "akreditasi-form-rm", "akreditasi-akp-akreditasi", "akreditasi-gdrive-akreditasi"]}, {"judul": "Perencanaan Perbaikan Strategis (PPS)", "slugs": ["akreditasi-pps", "akreditasi-pemenuhan-pps"]}],
    "items": [
      {
        "title": "PIC Per Elemen",
        "desc": "Pembagian PIC per elemen akreditasi.",
        "url": "link/akreditasi-pic-per-elemen/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-pic-per-elemen",
        "localPath": "link/akreditasi-pic-per-elemen/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/17Ua28p-JfhNmndYfURVg_UlpFJowVOHjS4g_tsItV8M/edit?usp=sharing"
      },
      {
        "arsip": true,
        "title": "Situs Akreditasi",
        "desc": "Website akreditasi.",
        "url": "link/akreditasi-web-akreditasi/",
        "type": "Website",
        "tag": "website",
        "slug": "akreditasi-web-akreditasi",
        "localPath": "link/akreditasi-web-akreditasi/",
        "externalUrl": "https://www.akreditasi.rf.gd/"
      },
      {
        "title": "AKP Akreditasi",
        "desc": "Folder AKP Akreditasi SGH.",
        "url": "link/akreditasi-akp-akreditasi/",
        "type": "Drive",
        "tag": "drive",
        "slug": "akreditasi-akp-akreditasi",
        "localPath": "link/akreditasi-akp-akreditasi/",
        "externalUrl": "https://drive.google.com/drive/folders/1OnWWMqgkjTD74k0rObD6o6c62wG9D0de?usp=sharing"
      },
      {
        "title": "Daftar Regulasi",
        "desc": "Daftar regulasi SGH.",
        "url": "link/akreditasi-daftar-regulasi/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-daftar-regulasi",
        "localPath": "link/akreditasi-daftar-regulasi/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1d8GBfogitrZat-FSbKrkufnIpCrsEE3syNK0NH-TCsY/edit?usp=sharing"
      },
      {
        "title": "Linimasa & Tim Akreditasi",
        "desc": "Timeline dan tim persiapan akreditasi.",
        "url": "link/akreditasi-time-line-and-tim-akreditasi/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-time-line-and-tim-akreditasi",
        "localPath": "link/akreditasi-time-line-and-tim-akreditasi/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1lqYTxiTeDTukonoyZTdAyl5j9jeq3kKEZ9-Jb1RWjHw/edit?gid=1857104022"
      },
      {
        "title": "Folder Drive Akreditasi",
        "desc": "Folder akreditasi RS SGH 2025.",
        "url": "link/akreditasi-gdrive-akreditasi/",
        "type": "Drive",
        "tag": "drive",
        "slug": "akreditasi-gdrive-akreditasi",
        "localPath": "link/akreditasi-gdrive-akreditasi/",
        "externalUrl": "https://drive.google.com/drive/folders/1Ux9EJhwMV6p2lgBgKRSvDkukvXJlkvS9"
      },
      {
        "title": "Jadwal Karantina",
        "desc": "Spreadsheet jadwal karantina akreditasi.",
        "url": "link/akreditasi-jadwal-karantina/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-jadwal-karantina",
        "localPath": "link/akreditasi-jadwal-karantina/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1EusR9tOuizy26OvuqZ4oso6inkw4ZjRbpYlu-z-46nA/edit?usp=sharing"
      },
      {
        "title": "Daftar Pertanyaan",
        "desc": "Daftar pertanyaan akreditasi.",
        "url": "link/akreditasi-daftar-pertanyaan/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-daftar-pertanyaan",
        "localPath": "link/akreditasi-daftar-pertanyaan/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1ZvVzZddY1Ls8bFZkacPbQqBPyV7qq0Yh-jnb-MhBVjw/edit?usp=drivesdk"
      },
      {
        "title": "Instrumen Akreditasi RS",
        "desc": "PDF instrumen akreditasi rumah sakit.",
        "url": "link/akreditasi-instrumen-akreditasi-rs/",
        "type": "Drive",
        "tag": "drive",
        "slug": "akreditasi-instrumen-akreditasi-rs",
        "localPath": "link/akreditasi-instrumen-akreditasi-rs/",
        "externalUrl": "https://drive.google.com/file/d/16wNS5wQHn-lSBEo-_kVRgQM1mWX0-bhl/view?usp=drive_link"
      },
      {
        "title": "Standar Akreditasi Rumah Sakit",
        "desc": "PDF standar akreditasi rumah sakit.",
        "url": "link/akreditasi-standar-akreditasi-rumah-sakit/",
        "type": "Drive",
        "tag": "drive",
        "slug": "akreditasi-standar-akreditasi-rumah-sakit",
        "localPath": "link/akreditasi-standar-akreditasi-rumah-sakit/",
        "externalUrl": "https://drive.google.com/file/d/1wyC5KLYoZna1U3BmMA_Sp_IwM3JjLg_o/view?usp=drive_link"
      },
      {
        "title": "Formulir Rekam Medis",
        "desc": "Daftar formulir rekam medis SGH.",
        "url": "link/akreditasi-form-rm/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-form-rm",
        "localPath": "link/akreditasi-form-rm/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1uGAN3c5rSUDEJT3N_POTf-i09fxOrj_G8yZTDFrC-uQ/edit?gid=382917113"
      },
      {
        "title": "Daftar Nomor Regulasi",
        "desc": "Daftar penomoran RS SGH.",
        "url": "link/akreditasi-daftar-nomor-regulasi/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-daftar-nomor-regulasi",
        "localPath": "link/akreditasi-daftar-nomor-regulasi/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1X4cge_zt1birOYIrZiXf_r6F23sMXlK6JIRhVRvSe18/edit?gid=2062175656&pli=1"
      },
      {
        "title": "PPS",
        "desc": "Perencanaan Perbaikan Strategis RS SGH.",
        "url": "link/akreditasi-pps/",
        "type": "Sheets",
        "tag": "sheet",
        "slug": "akreditasi-pps",
        "localPath": "link/akreditasi-pps/",
        "externalUrl": "https://docs.google.com/spreadsheets/d/1zzD7n9zNwK9PK8rcNrvQwI2pfdu9vW0oUUOInS19CNw/edit?gid=1018308196"
      },
      {
        "title": "Pemenuhan PPS",
        "desc": "Folder pemenuhan PPS.",
        "url": "link/akreditasi-pemenuhan-pps/",
        "type": "Drive",
        "tag": "drive",
        "slug": "akreditasi-pemenuhan-pps",
        "localPath": "link/akreditasi-pemenuhan-pps/",
        "externalUrl": "https://drive.google.com/drive/folders/1BRf_7ei73SRtK1p34HSiFn-G7ZMSKsmf"
      }
    ]
  }
];

// Data foto tim IGD yang diambil dari Google Sites lama untuk ditampilkan pada GitHub Pages.
window.IGD_STAFF_PHOTOS = [
  {
    "name": "dr. Nurul Khafidz Subekti",
    "role": "Dokter Umum IGD",
    "team": "Tim Dokter Umum",
    "photo": "assets/staff/dr-nurul-khafidz-subekti.jpg?v=2"
  },
  {
    "name": "dr. Muhammad Adib Ridhani",
    "role": "Dokter Umum IGD",
    "team": "Tim Dokter Umum",
    "photo": "assets/staff/dr-muhammad-adib-ridhani.jpg?v=2"
  },
  {
    "name": "dr. Muhammad Nugraha Putra, MARS",
    "role": "Dokter Umum IGD",
    "team": "Tim Dokter Umum",
    "photo": "assets/staff/dr-muhammad-nugraha-putra-mars.jpg?v=2"
  },
  {
    "name": "dr. Dyah Chandra",
    "role": "Dokter Umum IGD",
    "team": "Tim Dokter Umum",
    "photo": "assets/staff/dr-dyah-chandra.jpg?v=2"
  },
  {
    "name": "dr. Rahma Arsyta Sulchaini",
    "role": "Dokter Umum IGD",
    "team": "Tim Dokter Umum",
    "photo": "assets/staff/dr-rahma-arsyta-sulchaini.jpg?v=2"
  },
  {
    "name": "dr. Wahyu Tri Atmojo",
    "role": "Dokter Umum IGD",
    "team": "Tim Dokter Umum",
    "photo": "assets/staff/dr-wahyu-tri-atmojo.jpg?v=2"
  },
  {
    "name": "Linggar Dwi Cahyo, S.Kep., Ners",
    "role": "Emergency Room Manager",
    "team": "Tim Perawat",
    "photo": "assets/staff/linggar-dwi-cahyo.jpg?v=2",
    "slug": "struktur-emergency-room-manager"
  },
  {
    "name": "Devi Rikah Anugraini, AMK",
    "role": "Keuangan IGD",
    "team": "Tim Perawat",
    "photo": "assets/staff/devi-rikah-anugraini.jpg?v=2",
    "slug": "struktur-finance-manager"
  },
  {
    "name": "Angelica Rendisa Putri Priyono, Amd.Kep",
    "role": "Training and Development Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/angelica-rendisa-putri-priyono.jpg?v=2",
    "slug": "struktur-training-and-development-division"
  },
  {
    "name": "Farel Govind Alfayed Ariyanto, S.Kep., Ners",
    "role": "EMR Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/farel-govind-alfayed-ariyanto.jpg?v=2",
    "slug": "struktur-emr-division"
  },
  {
    "name": "Rio Agil Nurhendratno, Amd.Kep",
    "role": "Inventory Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/rio-agil-nurhendratno.jpg?v=2",
    "slug": "struktur-inventory-division"
  },
  {
    "name": "Triosep Satrio Wijaya, Amd.Kep",
    "role": "Equipment Maintenance Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/triosep-satrio-wijaya.jpg?v=2",
    "slug": "struktur-equipment-maintenance-division"
  },
  {
    "name": "Vensensia Lindani, Amd.Kep",
    "role": "Perawat IGD",
    "team": "Tim Perawat",
    "photo": "assets/staff/vensensia-lindani.jpg?v=2"
  },
  {
    "name": "Nurilita Rizkiana, S.Kep., Ns",
    "role": "Perawat IGD",
    "team": "Tim Perawat",
    "photo": "assets/staff/nurilita-rizkiana.jpg?v=2"
  },
  {
    "name": "Joko Suseno, AMK",
    "role": "Perawat IGD",
    "team": "Tim Perawat",
    "photo": "assets/staff/joko-suseno.jpg?v=2"
  },
  {
    "name": "Irma Nafiyati, Amd.Kep",
    "role": "Sekretaris IGD",
    "team": "Tim Perawat",
    "photo": "assets/staff/irma-nafiyati.jpg?v=2",
    "slug": "struktur-secretary"
  },
  {
    "name": "Rusni",
    "role": "Bidan IGD",
    "team": "Tim Bidan",
    "photo": "assets/staff/rusni.jpg?v=2"
  },
  {
    "name": "Nuri Anang",
    "role": "Driver / Pendukung Operasional",
    "team": "Tim Driver",
    "photo": "assets/staff/nuri-anang.jpg?v=2"
  },
  {
    "name": "Arief Lailatul Khusuuf Iman",
    "role": "Driver / Pendukung Operasional",
    "team": "Tim Driver",
    "photo": "assets/staff/arief-lailatul-khusuuf-iman.jpg?v=2"
  },
  {
    "name": "Veri Agus Saputra",
    "role": "Driver / Pendukung Operasional",
    "team": "Tim Driver",
    "photo": "assets/staff/veri-agus-saputra.jpg?v=2"
  }
];
window.IGD_STAFF_BY_SLUG = {
  "struktur-head-of-emergency-department": {
    "name": "dr. Nurul Khafidz Subekti, AIFO-K",
    "role": "Kepala Instalasi IGD",
    "team": "Tim Dokter Umum",
    "photo": "assets/staff/dr-nurul-khafidz-subekti.jpg?v=2",
    "slug": "struktur-head-of-emergency-department"
  },
  "struktur-emergency-room-manager": {
    "name": "Linggar Dwi Cahyo, S.Kep., Ners",
    "role": "Emergency Room Manager",
    "team": "Tim Perawat",
    "photo": "assets/staff/linggar-dwi-cahyo.jpg?v=2",
    "slug": "struktur-emergency-room-manager"
  },
  "struktur-secretary": {
    "name": "Irma Nafiyati, Amd.Kep",
    "role": "Sekretaris IGD",
    "team": "Tim Perawat",
    "photo": "assets/staff/irma-nafiyati.jpg?v=2",
    "slug": "struktur-secretary"
  },
  "struktur-training-and-development-division": {
    "name": "Angelica Rendisa Putri Priyono, Amd.Kep",
    "role": "Training and Development Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/angelica-rendisa-putri-priyono.jpg?v=2",
    "slug": "struktur-training-and-development-division"
  },
  "struktur-emr-division": {
    "name": "Farel Govind Alfayed Ariyanto, S.Kep., Ners",
    "role": "EMR Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/farel-govind-alfayed-ariyanto.jpg?v=2",
    "slug": "struktur-emr-division"
  },
  "struktur-inventory-division": {
    "name": "Rio Agil Nurhendratno, Amd.Kep",
    "role": "Inventory Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/rio-agil-nurhendratno.jpg?v=2",
    "slug": "struktur-inventory-division"
  },
  "struktur-equipment-maintenance-division": {
    "name": "Triosep Satrio Wijaya, Amd.Kep",
    "role": "Equipment Maintenance Division",
    "team": "Tim Perawat",
    "photo": "assets/staff/triosep-satrio-wijaya.jpg?v=2",
    "slug": "struktur-equipment-maintenance-division"
  },
  "struktur-finance-manager": {
    "name": "Devi Rikah Anugraini, AMK",
    "role": "Keuangan IGD",
    "team": "Tim Perawat",
    "photo": "assets/staff/devi-rikah-anugraini.jpg?v=2",
    "slug": "struktur-finance-manager"
  }
};
