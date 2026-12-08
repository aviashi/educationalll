# Panduan Menghubungkan Kuis ke Google Spreadsheet (untuk GitHub Pages)

Karena aplikasi ini di-deploy sebagai situs statis di **GitHub Pages**, penyimpanan nilai ke Google Spreadsheet menggunakan **Google Apps Script (Web App)** sehingga tidak membutuhkan server terpisah dan tetap 100% gratis.

---

## Langkah 1: Buat Google Spreadsheet & Pasang Apps Script

1. Buka [Google Sheets](https://sheets.google.com) dan buat Spreadsheet baru (misalnya beri nama **Rekap Nilai Kuis Peralatan Listrik**).
2. Di menu atas, klik **Extensions (Ekstensi) → Apps Script**.
3. Hapus seluruh kode bawaan di editor Apps Script.
4. Buka file [google-apps-script/Code.gs](google-apps-script/Code.gs) di proyek ini, salin seluruh isinya, lalu tempel ke editor Apps Script.
5. Klik ikon **Save (Simpan)** atau tekan `Ctrl + S`.

---

## Langkah 2: Deploy Apps Script sebagai Web App

1. Di kanan atas editor Apps Script, klik **Deploy → New deployment**.
2. Pada bagian **Select type**, pilih **Web app**.
3. Isi pengaturan berikut dengan tepat:
   - **Description**: `Backend Kuis Peralatan Listrik`
   - **Execute as**: **Me** (akun Google Anda)
   - **Who has access**: **Anyone** (wajib *Anyone* agar siswa/mahasiswa yang membuka web GitHub Pages bisa mengirim skor tanpa login akun Google editor)
4. Klik **Deploy**.
5. Jika muncul jendela *Authorize access*:
   - Klik **Authorize access** → pilih akun Google Anda
   - Jika muncul peringatan *"Google hasn't verified this app"*, klik **Advanced** → **Go to ... (unsafe)** → **Allow**.
6. Salin **Web app URL** yang berakhiran `/exec` (contoh: `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Langkah 3: Hubungkan URL ke Proyek GitHub Pages Anda

Anda bisa memilih **salah satu** dari dua cara berikut:

### Cara A — Langsung lewat GitHub Repository Variables (Disarankan)
1. Buka repositori GitHub Anda → masuk ke **Settings → Secrets and variables → Actions**.
2. Buka tab **Variables** → klik **New repository variable**.
3. Isi:
   - **Name**: `VITE_GOOGLE_SCRIPT_URL`
   - **Value**: tempel URL `/exec` dari Langkah 2
4. Simpan. Setiap kali Anda `git push` ke branch `main`, workflow [.github/workflows/static.yml](.github/workflows/static.yml) otomatis menyematkan URL tersebut saat build.

### Cara B — Langsung di Kode (`src/config/quizConfig.ts`)
1. Buka `src/config/quizConfig.ts`.
2. Tempel URL `/exec` ke variabel `DEFAULT_GOOGLE_SCRIPT_URL`:
   ```ts
   const DEFAULT_GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/URL_ANDA/exec';
   ```
3. Commit dan `git push` ke GitHub seperti biasa.

---

## Struktur Kolom Otomatis di Sheet `Hasil Kuis`

Setiap kali peserta selesai mengerjakan kuis dan menekan **Kirim Jawaban & Lihat Skor**, baris baru otomatis tercatat di tab **`Hasil Kuis`** dengan kolom:

| Timestamp | Kode Sesi | Nama Lengkap | NIM / Nomor Absen | Kelas | Skor | Benar | Total Soal | Paket ID Soal Acak |
|---|---|---|---|---|---|---|---|---|
