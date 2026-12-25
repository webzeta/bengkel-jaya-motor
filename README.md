# Website Bengkel Jaya Motor Kelistrikan

Website statis frontend-only untuk **Bengkel Jaya Motor Kelistrikan**, spesialis kelistrikan mobil di Jati Padang, Pasar Minggu, Jakarta Selatan.

## Isi proyek

- `index.html`: struktur semantik halaman dalam Bahasa Indonesia, termasuk hero papan nama, diagram kelistrikan SVG, pengecek gejala interaktif, daftar layanan, alur kerja, lokasi dan jam buka, serta form Surat Perintah Kerja (SPK) yang diarahkan ke WhatsApp.
- `styles.css`: tampilan bertema papan nama bengkel dan kertas kerja (asphalt `#171512`, kertas hangat `#F2ECDF`, beton `#DDD5C2`, kuning rambu `#F2B705`), responsif mulai lebar 390px, menghormati `prefers-reduced-motion`, tanpa gradien atau framework CSS.
- `app.js`: logika vanilla JavaScript untuk pengecek gejala mobil, tombol isi form otomatis dari gejala, pengingat konfirmasi hari Minggu, validasi form SPK, serta penyusun pesan WhatsApp.
- `favicon.svg`: ikon huruf `J` di atas latar kuning rambu `#F2B705`.
- `.gitignore`: mengabaikan file sampah OS dan file sementara editor.

## Cara menjalankan

Tidak perlu proses build, Node.js, atau `package.json`.

1. **Langsung buka file**: buka `index.html` menggunakan browser modern (Chrome, Firefox, Safari, Edge).
2. **Atau pakai server statis lokal**:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu kunjungi `http://localhost:8080`.

## Catatan deploy

Situs ini siap di-deploy sebagai static site di layanan seperti GitHub Pages, Cloudflare Pages, Netlify, atau Vercel dengan direktori root proyek ini tanpa perintah build.

## Catatan data

Data bengkel bersumber dari Google Maps. Estimasi harga (cek kelistrikan mulai Rp150 ribu; dinamo/alternator Rp500-800 ribu tergantung kerusakan) berasal dari sumber pihak ketiga dan dapat berubah setelah pengecekan langsung di bengkel. Jam operasional hari Minggu belum terkonfirmasi sehingga tertulis "Minggu: konfirmasi via WA". Website demo ini dibuat oleh Webzeta.
