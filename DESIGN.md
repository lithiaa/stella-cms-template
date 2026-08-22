# Sistem Desain Stella

## Arah visual

Stella memakai bahasa editorial ringan: permukaan putih hangat, garis tipis, tipografi rapat, dan aksen blush/lilac yang tertahan. Hierarki datang dari ukuran, ruang, serta kontras—bukan dekorasi berat.

## Tipografi

- **Arial**: navigasi, kontrol, data, dan heading utama.
- **Georgia italic**: aksen editorial terbatas pada teks display atau kutipan.
- **Monospace**: slug, URL, endpoint, dan metadata teknis.
- Nilai KPI memakai angka proporsional. Angka tabel memakai `tabular-nums` agar kolom mudah dipindai.

## Token

Token didefinisikan pada `:root` dalam `src/styles.css`.

| Kelompok | Token utama | Tujuan |
|---|---|---|
| Surface | `--page`, `--surface`, `--surface-subtle` | Latar aplikasi dan panel |
| Ink | `--ink`, `--muted`, `--faint` | Hierarki teks |
| Line | `--border`, `--border-strong` | Pemisahan ringan |
| Accent | `--accent`, `--accent-soft`, `--blush` | Fokus dan penekanan |
| Shape | `--radius-sm`, `--radius`, `--radius-lg` | Radius 4–8px |
| Layout | `--sidebar-width`, `--topbar-height` | Kerangka aplikasi |

## Prinsip komponen

1. Panel memakai batas 1px; bayangan hanya untuk elemen mengambang.
2. Tombol utama gelap, tombol sekunder putih, tombol berbahaya memakai merah sebagai status—bukan dekorasi.
3. Badge selalu memasangkan titik/ikon dengan label teks; warna tidak menjadi satu-satunya sinyal.
4. Tabel menaruh informasi utama di kiri dan metadata numerik di kanan.
5. Fokus keyboard memakai outline lilac yang terlihat jelas.
6. Target sentuh minimum 36px; kontrol kritis lebih besar.

## Visualisasi data

Grafik performa memakai satu sumbu dan dua seri tetap: biru untuk tayangan, oranye untuk dibaca tuntas. Warna mengikuti identitas seri, tidak berubah saat interaksi. Garis 2px, grid hairline, tooltip tersedia untuk hover dan fokus keyboard, serta tabel data menjadi pasangan aksesibel.

Palet seri divalidasi dengan alat `dataviz`:

```bash
node /tmp/claude-1000/bundled-skills/2.1.220/c82e86a2d49adf79597683b0c3abf28f/dataviz/scripts/validate_palette.js "#2a78d6,#eb6834" --mode light
```

## Responsif

- ≥1180px: sidebar penuh dan dashboard multi-kolom.
- 820–1179px: panel utama menyusun ulang; editor menyembunyikan pratinjau bila ruang sempit.
- <820px: sidebar menjadi drawer, toolbar membungkus, tabel dapat digulir horizontal.
- <560px: halaman memakai padding 16px dan kartu statistik dua kolom.

Animasi dinonaktifkan melalui `prefers-reduced-motion: reduce`. Mode `forced-colors` mempertahankan batas, fokus, dan identitas kontrol native.
