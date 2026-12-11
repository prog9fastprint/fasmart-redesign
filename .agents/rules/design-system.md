---
trigger: model_decision
description: "Aturan design system Fasmart: token warna, tipografi, layout, dan konvensi komponen UI di assets/site.css saat mengedit tampilan HTML/CSS."
---

# Design System — fasmart-redesign

Gunakan `assets/site.css` sebagai sumber kebenaran styling (tanpa Tailwind/framework CSS eksternal kecuali ada migrasi eksplisit).

## 1. Token Warna Eksisting (`assets/site.css`)
- **Surface**: `#FFFDF7` (latar utama), `#FFFFFF` (input light), `#1B1B1B` (input dark).
- **Teks**: `#171717` (ink utama), `#3F4555` (body `.tx`), `#667085` (sekunder `.slate`), `#C5C9D2` (link footer).
- **Brand & Aksen**: `#F1C243` (gold utama), `#D99E16` (gold hover), `#172A46` (navy eyebrow `.eb`), `#FBE8A6` (badge `.note`).
- **Border**: `#D6D2C6` (input light), `#3A3D45` (input dark), `#2A2C31` (divider footer).

## 2. Tipografi & Layout
- **Heading (`h1`, `h2`, `h3` di `.fg`)**: `'Plus Jakarta Sans', 'Inter', sans-serif` dengan `letter-spacing: -0.03em`.
- **Body**: `'Inter', Arial, sans-serif` (`17px`, `line-height: 1.7` pada `.tx`).
- **Container**: `.w` (`max-width: 1920px`, horizontal padding `clamp(16px, 3vw, 56px)`).

## 3. Komponen Dasar
- **Tombol**: `.bg` (CTA gold), `.bo` (outline light), `.bo-d` (outline dark).
- **Input**: `.fld input/textarea`, `.qin` (light), `.hin` (dark) dengan fokus ring `#F1C243` / `#171717`.
- **Eyebrow**: `.eb` (light) dan `.eb-d` (dark).

## 4. Aturan Perubahan UI
- Utamakan reuse class yang sudah ada di `assets/site.css` sebelum membuat class baru.
- Jangan duplikasi aturan CSS yang sama; ekstrak ke token/class bersama jika dipakai berulang.
- Pastikan perubahan komponen tetap mempertahankan atribut `data-t*` dan struktur responsif (`@media (max-width: 980px)`, `780px`, `500px`).
