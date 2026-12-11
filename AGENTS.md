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
  - `assets/site.css` — stylesheet utama (sumber kebenaran styling; pola homepage `.hm-*` di-scope pada `body[data-page="home"]`).
  - `assets/site.js` — logika interaktif, Spotlight/Dispatch Index (`fasmart:story-change`), & loader i18n (`en`, `id`, `zh`).
  - `i18n/en.json`, `i18n/id.json`, `i18n/zh.json` — kamus teks i18n terpisah per bahasa.
  - `assets/motion-init.js` — koreografi motion `Precision Freight Dispatch` (`motion@12`).
  - `DESIGN.md` — dokumentasi design system Editorial Industrial / Freight Manifest lintas halaman.

## Aturan Keras (Non-Negotiable)
1. **Lindungi atribut i18n**:
   - JANGAN hapus atau rusak `data-t`, `data-t-label`, `data-t-placeholder`, atau `data-t-alt` pada elemen HTML.
   - Setiap penambahan/perubahan key teks harus sinkron di `i18n/en.json`, `i18n/id.json`, dan `i18n/zh.json`.
2. **Pertahankan rute eksisting**:
   - JANGAN ubah, pindahkan, atau hapus rute `import/`, `export/`, dan `import/portfolio/`.
   - Pastikan seluruh tautan relatif antar-halaman dan path aset tetap valid untuk GitHub Pages.
3. **Jaga kompatibilitas statis**:
   - JANGAN menambah dependensi runtime, Node package, atau build step berat tanpa instruksi eksplisit.
4. **Konsistensi Design System & Motion (`DESIGN.md`)**:
   - Ikuti arah visual **Editorial Industrial / Freight Manifest** (`DESIGN.md` & `.agents/rules/design-system.md`) saat merombak atau menambah UI di halaman mana pun: kontainer struktural `radius: 0` berbingkai hairline `1px`, kontrol interaktif `radius: 4px`, dan reuse class `.hm-tag`, `.hm-section-head`, `.hm-pillar-row`.
   - Pertahankan **first-paint visibility** (`opacity: 1` pada hero & above-the-fold), `IntersectionObserver` untuk loop koridor, dan fallback `@media (prefers-reduced-motion: reduce)` di `assets/site.css` & `assets/motion-init.js`.

## Verifikasi Sebelum Selesai
- Pastikan setiap key `data-t*` yang ditambah/diubah ada di `i18n/en.json`, `i18n/id.json`, dan `i18n/zh.json`.
- Pastikan tidak ada perubahan pada struktur URL `import/`, `export/`, `import/portfolio/` maupun path relatif ke `assets/`.
- Pastikan `overflowX: false` di desktop (`1440×900`) & mobile (`390×844`) untuk `en`, `id`, `zh`, serta `prefers-reduced-motion: reduce` dan `0` console error.
