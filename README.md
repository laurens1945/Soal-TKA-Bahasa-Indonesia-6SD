# Worksheet Interaktif TKA Bahasa Indonesia SD Kelas 6 (25 Soal)

Website worksheet interaktif untuk latihan **Tes Kemampuan Akademik (TKA) Bahasa Indonesia Kelas 6 SD** yang disusun berdasarkan kerangka asesmen **Pusmendik Kemendikdasmen** dan materi inti **Kurikulum Merdeka Kelas 6**.

Worksheet ini dirancang khusus dengan **stimulus ringkas (1–3 kalimat)** agar siswa memahami **konsep materi Bahasa Indonesia terlebih dahulu** sebelum berhadapan dengan teks panjang. Seluruh **25 soal** menggunakan format objektif/interaktif asli TKA **tanpa essay maupun isian singkat**.

---

## Fitur Utama
- **5 Modul Materi Inti** dilengkapi kotak **"Pahami Dulu!"** dan ilustrasi edukatif ramah anak.
- **4 Format Soal Asli TKA (Auto-Graded, Skor Maksimal 100):**
  - **Pilihan Ganda (MCQ)** — 12 soal
  - **Pilihan Ganda Kompleks (MCMA — Pilih 2 Jawaban)** — 5 soal
  - **Benar / Salah & Kategori (Baku/Tidak Baku, Efektif/Tidak Efektif, Fakta/Opini, Sesuai/Tidak Sesuai)** — 4 soal
  - **Menjodohkan / Mencocokkan** — 4 soal
- **2 Mode Pengerjaan:**
  - **Mode Belajar:** Cek jawaban dan baca pembahasan langsung per soal.
  - **Mode Tryout:** Kerjakan seluruh 25 soal lalu hitung skor akhir & evaluasi per modul.
- **Penyimpanan Otomatis (`localStorage`):** Jawaban tidak hilang saat halaman di-refresh.
- **Siap Cetak / Simpan PDF** (`@media print` bersih) dan **100% Static Web** (tanpa backend, langsung jalan di **GitHub Pages**).

---

## Struktur Modul (25 Soal × 4 Poin = 100 Poin)
| Modul | Materi Inti Bahasa Indonesia | Nomor Soal | Bentuk Soal |
| :---: | :--- | :---: | :--- |
| **1** | Kosakata, Sinonim–Antonim & Kata Baku (KBBI) | No. 1–5 | MCQ, Menjodohkan, Baku/Tidak Baku, PGK |
| **2** | Ungkapan (Idiom), Peribahasa & Majas | No. 6–10 | MCQ, Menjodohkan, PGK |
| **3** | Kalimat Efektif, Imbuhan, Konjungsi & EYD V | No. 11–15 | MCQ, Efektif/Tidak Efektif, PGK |
| **4** | Ide Pokok, Kalimat Utama, Fakta–Opini & Sebab–Akibat | No. 16–20 | MCQ, Fakta/Opini, PGK |
| **5** | Unsur Intrinsik Cerita & Pemahaman Mini-Teks TKA | No. 21–25 | MCQ, Menjodohkan, Sesuai/Tidak Sesuai, PGK |

---

## Struktur Folder (Siap Push ke GitHub)
```text
tka-bahasa-indonesia-sd6-web/
├── index.html
├── styles.css
├── questions.js
├── app.js
├── README.md
├── .gitignore
└── assets/
    └── images/
        ├── modul-kosakata.jpg
        ├── modul-majas.jpg
        ├── modul-kalimat.jpg
        ├── modul-ide-pokok.jpg
        └── modul-cerita.jpg
```

---

## Cara Push ke GitHub & Aktifkan GitHub Pages

1. Buat repository baru di GitHub (misalnya: `tka-bahasa-indonesia-sd6`).
2. Buka terminal di dalam folder `tka-bahasa-indonesia-sd6-web/`, lalu jalankan:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Worksheet Interaktif TKA Bahasa Indonesia SD Kelas 6 (25 Soal)"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/tka-bahasa-indonesia-sd6.git
   git push -u origin main
   ```
3. Di halaman repository GitHub Anda, buka **Settings → Pages**.
4. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Dalam 1–2 menit, website worksheet siap diakses secara online melalui link `https://USERNAME_ANDA.github.io/tka-bahasa-indonesia-sd6/`!
