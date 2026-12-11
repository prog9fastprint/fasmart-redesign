---
description: "Panduan wajib dan memori kerja untuk repositori fasmart-redesign (situs statis GitHub Pages B2B import/ekspor Fasmart)."
---

# AGENTS.md — fasmart-redesign

## Konteks Bisnis
- **Target audiens**: B2B **importir China** (pengadaan/pengiriman China → Indonesia) dan **eksportir Indonesia** (penghubung ke pembeli internasional).
- **Keunggulan inti**:
  - Jaringan gudang di **Guangzhou** + **6 cabang Indonesia**.
  - Unit bisnis **Fastprint Group** dengan rekam jejak **20 tahun**.

## Stack & Struktur Repositori
- **Stack**: Situs statis **GitHub Pages** (HTML, CSS, vanilla JS + `.nojekyll`). Tanpa bundler/build step berat kecuali ada keputusan eksplisit untuk migrasi.
- **Peta file & rute**:
  - `index.html` — halaman utama.
  - `import/index.html`, `export/index.html`, `import/portfolio/index.html` — halaman layanan & portofolio.
  - `import/preview/` — aset & halaman preview.
  - `assets/site.css` — stylesheet utama.
  - `assets/site.js` — logika interaktif & loader i18n (`en`, `id`, `zh`).
  - `i18n/en.json`, `i18n/id.json`, `i18n/zh.json` — kamus teks i18n terpisah per bahasa.
  - `assets/motion-init.js` — inisialisasi animasi/motion.

## Aturan Keras (Non-Negotiable)
1. **Lindungi atribut i18n**:
   - JANGAN hapus atau rusak `data-t`, `data-t-label`, `data-t-placeholder`, atau `data-t-alt` pada elemen HTML.
   - Setiap penambahan/perubahan key teks harus sinkron di `i18n/en.json`, `i18n/id.json`, dan `i18n/zh.json`.
2. **Pertahankan rute eksisting**:
   - JANGAN ubah, pindahkan, atau hapus rute `import/`, `export/`, dan `import/portfolio/`.
   - Pastikan seluruh tautan relatif antar-halaman dan path aset tetap valid untuk GitHub Pages.
3. **Jaga kompatibilitas statis**:
   - JANGAN menambah dependensi runtime, Node package, atau build step berat tanpa instruksi eksplisit.

## Verifikasi Sebelum Selesai
- Pastikan setiap key `data-t*` yang ditambah/diubah ada di `i18n/en.json`, `i18n/id.json`, dan `i18n/zh.json`.
- Pastikan tidak ada perubahan pada struktur URL `import/`, `export/`, `import/portfolio/` maupun path relatif ke `assets/`.
