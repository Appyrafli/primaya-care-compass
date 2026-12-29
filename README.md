# Primaya Connect

# Role & Context

Anda adalah seorang Senior Full-Stack Web Developer. Tugas Anda adalah membangun website modern, responsif, dan fungsional untuk "Primaya Hospital Makassar" berdasarkan data operasional dan ulasan pengguna terbaru.

# Website Brand Identity

- **Nama Institusi:** Primaya Hospital Makassar

- **Target Audiens:** Pasien keluarga, calon orang tua (IVF), dan pasien umum di wilayah Makassar.

- **Tone & Feel:** Profesional, bersih, terpercaya, dan ramah (mengacu pada feedback positif terkait pelayanan perawat).

# Arsitektur Informasi & Halaman

1.  **Homepage:**

    - Hero Section: Visual rumah sakit yang modern dengan CTA "Buat Janji Temu" dan "Cek Jadwal Dokter".

    - Ringkasan Layanan Unggulan.

    - Seksi Testimoni (Gunakan ulasan positif tentang Ruang Saphire/Lantai Anak).

2.  **Layanan Unggulan:**

    - Primaya IVF (Bayi Tabung) - Berlokasi di Lt. 9.

    - Fasilitas Rawat Inap (Tonjolkan kebersihan Kamar Inap dan Toilet sesuai ulasan).

    - Unit Anak (Ruang Saphire).

3.  **Direktori Fasilitas:**

    - Integrasi info ATM (Panin, Mega) dan area komersial (Restoran Seafood Buguri).

4.  **Kontak & Lokasi:**

    - Alamat lengkap di Makassar, nomor telepon, dan integrasi Google Maps.

    - Status operasional: Buka 24 Jam.

# Fitur Fungsional Wajib

- **Sistem Janji Temu (Booking System):** Bangun UI yang solid untuk pemilihan dokter. *Catatan Penting:* Pastikan ada fitur "Konfirmasi Otomatis" atau notifikasi sinkronisasi jadwal untuk mengatasi keluhan pengguna mengenai ketidaksinkronan aplikasi.

- **Navigasi Lantai (Indoor Directory):** Informasi spesifik seperti Lt. 7 (Saphire/Anak) dan Lt. 9 (IVF).

- **Portal Feedback:** Formulir pengaduan layanan dan saran (terutama terkait manajemen parkir dan barang tertinggal).

# Spesifikasi Teknis & Desain

- **Tech Stack:** React/Next.js dengan Tailwind CSS.

- **Desain UI:** - Gunakan palet warna biru medis dan putih bersih.

    - Mobile-first approach (kebanyakan pengguna mengecek via ponsel).

    - Tipografi yang mudah dibaca untuk segala usia.

- **Aset Visual:** Gunakan placeholder untuk foto selasar, ruang inap, dan gedung rumah sakit.

# Instruksi Khusus (Addressing User Pain Points)

Berdasarkan data ulasan, Anda harus menekankan solusi pada:

1.  **User Experience:** Navigasi masuk ke area RS yang jelas (mengatasi keluhan SOP jalan masuk).

2.  **Reliabilitas:** Pastikan alur reservasi dokter memiliki state "Confirmed" yang jelas untuk menghindari insiden dokter tidak di tempat.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://primaya-care-compass.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/45026860-bf0c-441a-8cbe-04280ece1edf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
