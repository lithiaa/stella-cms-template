# Stella CMS Template

Template frontend CMS editorial mandiri untuk tim backend. Dibangun dengan Vite, React, TypeScript, React Router, Lucide, dan CSS native. Seluruh interaksi memakai state lokal; tidak ada backend atau dependensi editor berat.

## Pratinjau

![Preview Stella CMS Dashboard](docs/screenshots/overview.png)

## Menjalankan proyek

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Build produksi:

```bash
pnpm build
pnpm preview
```

## Rute

| Rute | Fungsi |
|---|---|
| `/` | Dashboard editorial, statistik, performa, kalender, aktivitas |
| `/content` | Daftar/kartu konten, filter, seleksi massal, paginasi |
| `/content/new` | Editor konten baru |
| `/content/:id/edit` | Editor konten yang sudah ada |
| `/media` | Pustaka media, dropzone, filter, detail aset |
| `/categories` | Pengelolaan kategori dan tag |
| `/comments` | Antrean moderasi dan detail komentar |
| `/team` | Anggota dan peran |
| `/settings` | Umum, SEO, lokalisasi, API, webhook |

## Kontrak Content API

Base URL dibaca dari `VITE_API_BASE_URL`. Nilai kosong atau `mock` mengaktifkan fallback eksplisit ke `src/data/mock-data.ts`.

| Method | Endpoint | Request | Response |
|---|---|---|---|
| `GET` | `/content?search=&status=&type=&authorId=&page=&limit=` | Query opsional | `{ items: ContentItem[], total: number }` |
| `GET` | `/content/:id` | — | `ContentItem` |
| `POST` | `/content` | `ContentDraft` | `ContentItem` |
| `PUT` | `/content/:id` | `ContentDraft` | `ContentItem` |
| `DELETE` | `/content/:id` | — | `204 No Content` |
| `GET` | `/media` | — | `MediaItem[]` |
| `GET` | `/categories` | — | `Category[]` |
| `GET` | `/tags` | — | `Tag[]` |
| `GET` | `/comments` | — | `Comment[]` |
| `PATCH` | `/comments/:id` | `{ status }` | `Comment` |
| `GET` | `/team` | — | `Author[]` |

Model lengkap tersedia di `src/types/index.ts`.

## Mengganti mock dengan backend

1. Implementasikan endpoint sesuai kontrak di atas.
2. Isi `.env`:
   ```env
   VITE_API_BASE_URL=https://api.example.com/v1
   ```
3. Sesuaikan autentikasi/header di fungsi `request()` dalam `src/services/api.ts`.
4. Pertahankan bentuk hasil terketik, atau ubah mapper hanya di service tersebut. Komponen halaman tidak perlu mengetahui bentuk transport backend.
5. Ganti operasi state lokal tambahan—upload, pengaturan, undangan—dengan fungsi service saat endpoint tersedia.

Mock tidak dicampur ke komponen. Semua data contoh hanya berada di `src/data/mock-data.ts`.

## Kustomisasi tema

Token visual berada di awal `src/styles.css` sebagai CSS custom properties:

- warna: `--ink`, `--muted`, `--border`, `--surface`, `--accent`
- ukuran shell: `--sidebar-width`, `--topbar-height`
- radius: `--radius-sm`, `--radius`, `--radius-lg`
- bayangan: `--shadow`

Ubah token, bukan selector satu per satu. Placeholder media memakai gradien CSS dari data mock, jadi tidak membutuhkan gambar jaringan.

## Catatan integrasi

- Router memakai `BrowserRouter`; server produksi harus melakukan fallback semua rute ke `index.html`.
- Editor memakai `textarea` dan blok visual native. Ganti komponen internal bila backend menyimpan AST, tanpa mengubah shell halaman.
- Autosave sekarang simulasi lokal. Hubungkan ke `api.updateContent()` dengan debounce setelah sistem autentikasi dan konflik versi tersedia.
- Upload hanya UI. Gunakan signed URL atau multipart endpoint backend sesuai kebutuhan infrastruktur.
