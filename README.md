# QALAM — Belajar Kitabah & Khat Arab

Aplikasi web latihan menulis Arab untuk pemula, dibuat dengan React + Vite. Cocok untuk latihan mandiri di laptop, tablet, dan ponsel.

## Fitur
- Papan tulis digital dengan mouse, stylus, atau sentuhan.
- Panduan huruf Arab yang dapat dijiplak (trace).
- Pilihan huruf hijaiyah dan bentuk sambung.
- Latihan kosakata dan kalimat pendek.
- Pilihan gaya visual Naskh, Ruq'ah, dan Diwani sebagai pengenalan gaya khat.
- Mode bebas untuk latihan menulis.
- Kontrol ukuran pena, warna tinta, hapus, dan unduh hasil latihan sebagai PNG.
- Materi dan progres dasar tersimpan di browser (localStorage).

## Jalankan lokal
Memerlukan Node.js 18+.

```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy ke Vercel
1. Upload seluruh isi folder ini ke repository GitHub.
2. Di Vercel pilih **Add New → Project**, lalu import repository.
3. Framework: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Klik **Deploy**.

File `vercel.json` sudah disertakan untuk fallback route.

## Catatan pembelajaran
QALAM adalah media latihan dasar, bukan alat penilai kaligrafi otomatis. Panduan huruf membantu pengguna meniru bentuk dan arah visual, tetapi kualitas tulisan sebaiknya tetap diperiksa guru. Font Arab yang tersedia di perangkat dapat memengaruhi tampilan bentuk huruf. Untuk latihan khat tingkat lanjut, gunakan pena kaligrafi fisik dan contoh dari guru kaligrafi.


## Fitur koreksi dan pena khat
- Tombol **Koreksi** memeriksa apakah goresan terdeteksi, ukuran area tulisan, dan rasio lebar/tinggi secara sederhana.
- Panduan langkah menulis ditampilkan pada setiap huruf dan latihan kata.
- Mode pena **Qalam** menggambar goresan dengan mata pena miring untuk memberi variasi tebal-tipis; mode pena bulat tersedia sebagai pembanding.
- Hasil dapat disimpan sebagai PNG.

**Batasan:** koreksi otomatis ini belum mengenali identitas huruf, urutan goresan, makhraj, atau kaidah proporsi khat secara ahli. Efek Qalam adalah simulasi visual pada canvas, bukan pengganti pena bambu/qalam asli dan tinta kaligrafi. Penilaian bentuk yang akurat memerlukan model pengenalan tulisan Arab terlatih atau pemeriksaan guru khat.
