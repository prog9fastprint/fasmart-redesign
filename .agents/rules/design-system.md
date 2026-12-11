---
trigger: model_decision
description: "Aturan design system Fasmart: token warna, tipografi, layout Editorial Industrial, komponen UI, dan konvensi motion di assets/site.css & assets/motion-init.js."
---

# Design System — fasmart-redesign

Gunakan `assets/site.css` sebagai sumber kebenaran styling (tanpa Tailwind/framework CSS eksternal) dan `DESIGN.md` di root repositori sebagai referensi lengkap lintas halaman.

## 1. Arah Visual: Editorial Industrial / Freight Manifest
- **Karakter**: Grid asimetris berbingkai garis hairline (`1px solid`), kontras tinggi antara permukaan gelap obsidian dan warm off-white, tipografi display tegas, dan struktur tanpa kartu generik berulang.
- **Scope**: Pola `.hm-*` saat ini di-scope pada `body[data-page="home"]` agar halaman `import/`, `export/`, dan `import/portfolio/` tetap aman; saat memperbarui subpage, ikuti token dan pola di bawah agar konsisten di seluruh situs.

## 2. Token Warna (`assets/site.css`)
- **Surface Light**: `#FFFDF7` (latar utama `.fg`), `#F4EFE2` (ledger band `.hm-ledger-band`), `#FFFFFF` (input & form canvas).
- **Surface Dark**: `#0C0C0B` / `#0D0D0C` / `#0F0F0F` (hero, corridor monument, partner stories, footer `#0A0A09`), `#131312` / `#141412` (dispatch bar & schematic), `#0F1A28` (maritime navy untuk dossier Export).
- **Teks**: `#171717` (ink utama), `#3F4555` (body `.tx`), `#5E6575` / `#667085` (sekunder `.slate`), `#D8D3C9` / `#C4BFB6` (body di surface gelap), `#C5C9D2` (link footer).
- **Brand & Aksen**: `#F1C243` (gold utama), `#D99E16` (gold hover), `#7A5C14` (label tag light `.hm-tag`), `#172A46` (navy eyebrow `.eb`), `#FBE8A6` (badge `.note`).
- **Border & Hairline**: `#171717` (structural frame & section rule), `#D8D0BE` / `#D3CAB6` (hairline divider light), `#CFC8B8` (input border light), `rgba(255, 253, 247, 0.12–0.18)` (hairline divider dark).

## 3. Tipografi & Skala
- **Display & Heading (`h1`, `h2`, `h3` di `.fg`)**: `'Plus Jakarta Sans', 'Inter', sans-serif`, `letter-spacing: -0.03em` hingga `-0.04em`.
  - Hero `h1` (`.hm-hero-title`): `clamp(2.3rem, 4.15vw, 4.65rem)`, `line-height: 1.03`, `font-weight: 800`.
  - Section `h2` (`.hm-section-head h2`, `.hm-pillars-rail h2`, `.hm-contact-head .contact-heading`): `clamp(2.15rem, 3.6–4.1vw, 3.9rem)`.
- **Body**: `'Inter', Arial, sans-serif` (`17px`, `line-height: 1.7` pada `.tx`).
- **Technical / Index**: `ui-monospace, Menlo, monospace` dengan `font-variant-numeric: tabular-nums` dan `letter-spacing: 0.08em–0.16em` untuk kode rute (`CN · GZ`, `ID · 6 HUBS`) dan indeks (`01–10`).
- **Container**: `.w` (`max-width: 1920px`, horizontal padding `clamp(16px, 3vw, 56px)`).

## 4. Komponen & Pola Layout
- **Radius**: `4px` untuk tombol (`.bg`, `.bo`), input (`.hin`, `.qin`, `.fld input/textarea`), control chips (`.need-chip`), dan icon badge (`.hm-ledger-icon`, `.hm-pillar-icon`); `0` untuk structural container (`.hm-dispatch`, `.hm-dossier`, `.hm-schematic`, `.hm-contact-desk`, `.hm-quick-panel`).
- **Tag Section (`.hm-tag` / `.hm-tag--dark`)**: Label uppercase dengan aksen garis emas `1.5rem × 2px` di kiri (`::before`).
- **Section Masthead (`.hm-section-head`)**: Grid asimetris `1.35fr / 0.65fr` dengan border bawah `1px solid #171717` dan divider vertikal di sisi kanan.
- **Editorial Dossier (`.hm-dossier`, `.hm-dossier--reverse`)**: Split foto + panel teks penuh tanpa teks menimpa gambar.
- **Ruled Ledger (`.hm-ledger-grid`, `.hm-pillars-list`)**: Kolom/baris bersekat hairline tanpa kartu melayang, dengan garis aksen hover `scaleX(0→1)`.
- **Tombol**: `.bg` (CTA gold), `.bo` (outline light), `.bo-d` (outline dark).

## 5. Konvensi Motion (`assets/motion-init.js` & `assets/site.css`)
- **First-Paint Guarantee**: Elemen hero & above-the-fold langsung `opacity: 1` saat *first paint* (hindari reveal `opacity: 0` yang memicu efek *curtain* saat CDN dimuat).
- **Kurva & Durasi**: `easeOutExpo` `[0.16, 1, 0.3, 1]` (`200–360ms` untuk state/transisi, `450–550ms` untuk hover zoom foto).
- **Pola Wajib**:
  - Viewport-gated pulse (`IntersectionObserver` + `data-in-view`) pada koridor rute agar animasi berhenti saat offscreen.
  - Shared-element sliding rail (`.hm-tab-indicator`) untuk tab switch.
  - Scroll-linked parallax ringan pada media dossier (`y: ["-4.5%", "4.5%"]`), terpisah dari hover `scale` CSS agar tidak bentrok `transform`.
  - Hover tidak boleh menggeser hitbox elemen induk; gerakkan child (`.hm-channel-meta`, `.hm-channel-arrow`) atau pseudo-element (`::after`).
  - Wajib sediakan fallback `@media (prefers-reduced-motion: reduce)` yang mematikan animasi spasial/loop sambil mempertahankan feedback state/opacity (`150–160ms`).

## 6. Aturan Perubahan UI
- Utamakan reuse class yang sudah ada di `assets/site.css` sebelum membuat class baru.
- Jangan duplikasi aturan CSS yang sama; ekstrak ke token/class bersama jika dipakai berulang.
- Pertahankan atribut `data-t*`, rute eksisting (`import/`, `export/`, `import/portfolio/`), dan struktur responsif (`1080px`, `900px`, `640px`).
