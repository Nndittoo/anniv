# 14 Desember — Website 1st Anniversary Scrapbook

Website scrapbook interaktif, lucu, dan sangat ringan untuk merayakan 1 tahun perjalanan bersama pada tanggal **14 Desember**.

## Fitur Utama
- **Scroll-Linked Animations (60fps)**:
  - Progress benang & amplop di bar atas mengikuti posisi scroll.
  - Kolase polaroid & stiker Hero bergerak parallax saat di-scroll.
  - **Jejak Perjalanan 1 Tahun**: Section sticky yang menggeser kartu kenangan secara horizontal, menggambar benang waktu SVG, dan memekarkan bunga seiring scroll vertikal!
- **Galeri Foto Polaroid Interaktif**: Filter kategori, efek washi tape, tombol hati, dan **3D Flip Polaroid** untuk membaca catatan rahasia di balik foto.
- **Surat Terbuka Beranimasi**: Amplop dengan segel lilin `14•12` yang bisa dibuka & dilipat kembali.
- **Pertanyaan Kejujuran (Tombol Kabur Interaktif)**: Pertanyaan manis dengan tombol penolakan yang lari/mengelak saat didekati kursor dan pop-up teks lucu saat tombol persetujuan diklik.
- **Widget Kreatif**: Penghitung waktu bersama & countdown ke 14 Desember, *Toples Alasan Sayang*, *Kupon Spesial* (tersimpan di `localStorage`), *Kuis Mini Kita*, tombol *Peluk Virtual*, dan *Vinyl Music Box* ringan tanpa file audio besar.

## Cara Mengganti Nama, Foto, & Teks
1. Buka [`src/data/memories.js`](src/data/memories.js) — semua nama panggilan, tanggal, teks timeline, galeri, surat, kupon, dan kuis ada di file ini.
2. Masukkan foto asli ke folder `public/photos/` (misalnya `public/photos/foto1.jpg`), lalu isi `photoUrl: '/photos/foto1.jpg'` pada item yang diinginkan di `src/data/memories.js`.
3. (Opsional) Jika ingin lagu sendiri sebagai musik latar, taruh file MP3 di `public/music.mp3`.

## Menjalankan & Build untuk Deploy
```bash
npm install
npm run dev
npm run build
```
Hasil build di folder `dist/` berupa static site super ringan yang siap langsung di-deploy gratis ke **Vercel**, **Netlify**, atau **Cloudflare Pages**.
