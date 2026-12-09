# Panduan: Tryout PKPA di GitHub Pages

Hasil akhirnya adalah link `https://albirryad5-sudo.github.io/TRYOUTPKPA2026/` yang bisa dibuka siapa pun tanpa login.

## File yang diunggah ke GitHub
| File | Isi |
|---|---|
| `index.html` | Aplikasi tryout |
| `packs.json` | 503 soal tambahan + pembahasan |
| `config.js` | Alamat papan skor (diisi di Bagian B) |

File `Code.gs` **tidak** diunggah ke GitHub. File ini untuk Google Apps Script (Bagian B).

---

## A. Pasang aplikasi di GitHub Pages (± 3 menit)

### 1. Pastikan repo Public
GitHub Pages gratis hanya untuk repo **Public**. Cek di **Settings → General → Danger Zone → Change visibility**.

### 2. Unggah file
1. Buka https://github.com/albirryad5-sudo/TRYOUTPKPA2026
2. Klik **Add file → Upload files** (di repo kosong, klik tautan **uploading an existing file**).
3. Seret 3 file ini sekaligus: `index.html`, `packs.json`, `config.js`.
4. Di bawah, klik **Commit changes**.

### 3. Aktifkan Pages
1. Buka **Settings → Pages**.
2. Pada **Branch**, pilih **main** dan folder **/ (root)**, lalu klik **Save**.
3. Tunggu 1–2 menit, lalu muat ulang halaman. Di atas akan muncul:
   *"Your site is live at https://albirryad5-sudo.github.io/TRYOUTPKPA2026/"*

Aplikasi sudah bisa dipakai. Papan skor akan menampilkan pesan "belum diaktifkan" sampai Bagian B selesai.

---

## B. Aktifkan papan skor (Google Sheet, ± 5 menit)

### 1. Buat Sheet + Apps Script
1. Buka https://sheets.new dan beri nama **Tryout PKPA – Papan Skor**.
2. Klik **Extensions → Apps Script**.
3. Hapus isi `Code.gs`, lalu tempel seluruh isi file `Code.gs` dari paket ini. Klik **Simpan**.
   *(Jika sebelumnya Anda sudah memasang versi Apps Script, cukup ganti isi `Code.gs` dengan versi ini. File `Index` dan `Data` boleh tetap ada.)*

### 2. Jalankan setup
1. Pilih fungsi **setup**, lalu klik **Run**.
2. Beri izin: **Review permissions → pilih akun → Advanced → Go to … (unsafe) → Allow**.
   Ini normal untuk skrip buatan sendiri.

### 3. Deploy sebagai Web app
1. Klik **Deploy → New deployment → ⚙ → Web app**.
2. Isi **Execute as: Me** dan **Who has access: Anyone**.
3. Klik **Deploy**, lalu salin **Web app URL** (`https://script.google.com/macros/s/…/exec`).

   *Jika sudah pernah deploy sebelumnya:* pilih **Deploy → Manage deployments → ✏ Edit → Version: New version → Deploy**. URL-nya tetap sama.

### 4. Isi config.js di GitHub
1. Di repo GitHub, klik file `config.js`, lalu ikon pensil (**Edit**).
2. Ubah baris terakhir menjadi:
   ```js
   window.PKPA_API = "https://script.google.com/macros/s/ISI-URL-ANDA/exec";
   ```
3. Klik **Commit changes**. Setelah 1–2 menit papan skor aktif.

Cek cepat: buka `URL-ANDA?action=board` di browser. Jika muncul `{"rows":[]}`, API berjalan.

---

## Cara pakai untuk teman-teman
1. Buka `https://albirryad5-sudo.github.io/TRYOUTPKPA2026/`, tanpa login.
2. Di menu **Papan Skor**, isi nama + PIN 4–6 angka, lalu klik **Simpan & kirim skor**.
3. Skor terkirim otomatis setiap kali menyelesaikan tryout **mode ujian** (minimal 20 soal).

## Memperbarui aplikasi nanti
Unggah ulang `index.html` dan/atau `packs.json` lewat **Add file → Upload files** (file lama otomatis tertimpa), lalu klik **Commit changes**. Link tetap sama. Jangan menimpa `config.js` yang sudah Anda isi.

## Catatan
- Skor tersimpan di tab **Skor** pada Google Sheet Anda. Hapus baris untuk menghapus peserta, misalnya bila ada yang lupa PIN atau skornya mencurigakan.
- Riwayat dan catatan salah setiap orang tersimpan di browser masing-masing. Pindah perangkat: **Bank Soal → Salin cadangan**.
- Isi repo Public dapat dilihat siapa pun, termasuk soal dan kunci. Jangan unggah data pribadi.
- Kunci berlabel "kunci disusun Claude" / "kunci perlu dicek" sebaiknya dicocokkan dengan pengajar PKPA.
