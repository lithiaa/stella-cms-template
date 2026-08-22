import type { Activity, Author, CalendarItem, Category, Comment, ContentItem, MediaItem, PerformancePoint, Tag } from '../types'

export const authors: Author[] = [
  { id: 'a1', name: 'Maya Pradana', initials: 'MP', role: 'Administrator', email: 'maya@stella.id', status: 'Aktif', lastActive: 'Baru saja' },
  { id: 'a2', name: 'Raka Wijaya', initials: 'RW', role: 'Editor', email: 'raka@stella.id', status: 'Aktif', lastActive: '12 menit lalu' },
  { id: 'a3', name: 'Nadia Putri', initials: 'NP', role: 'Penulis', email: 'nadia@stella.id', status: 'Aktif', lastActive: '1 jam lalu' },
  { id: 'a4', name: 'Bima Arta', initials: 'BA', role: 'Kontributor', email: 'bima@stella.id', status: 'Diundang', lastActive: 'Belum bergabung' },
]

export const contents: ContentItem[] = [
  { id: 'c1', title: 'Kota yang Belajar Bernapas Lagi', slug: 'kota-yang-belajar-bernapas-lagi', excerpt: 'Menelusuri ruang hijau baru dan orang-orang yang merawatnya.', body: 'Pagi datang pelan di antara gedung-gedung. Di sebuah lahan yang dulu kosong, warga menanam kemungkinan baru.\n\nTaman ini bukan sekadar ruang hijau. Ia menjadi meja pertemuan, ruang belajar, dan tempat kota mengingat cara bernapas.', status: 'Terbit', type: 'Esai', authorId: 'a2', category: 'Kota', updatedAt: '22 Agu 2026', publishedAt: '22 Agu 2026', views: 18420, readTime: 7 },
  { id: 'c2', title: 'Masa Depan Pangan Ada di Pekarangan', slug: 'masa-depan-pangan-di-pekarangan', excerpt: 'Kebun kecil mengubah hubungan keluarga dengan makanan.', body: 'Di banyak rumah, perubahan besar tumbuh dari petak yang kecil.', status: 'Dalam tinjauan', type: 'Artikel', authorId: 'a3', category: 'Lingkungan', updatedAt: '22 Agu 2026', views: 0, readTime: 5 },
  { id: 'c3', title: 'Arsip Suara dari Pesisir Utara', slug: 'arsip-suara-pesisir-utara', excerpt: 'Cerita nelayan, cuaca, dan garis pantai yang terus bergerak.', body: 'Suara mesin perahu bertemu angin pagi di ujung dermaga.', status: 'Terjadwal', type: 'Esai', authorId: 'a1', category: 'Budaya', updatedAt: '21 Agu 2026', publishedAt: '25 Agu 2026', views: 0, readTime: 9 },
  { id: 'c4', title: 'Panduan Menulis Profil yang Hidup', slug: 'panduan-menulis-profil-yang-hidup', excerpt: 'Menyusun observasi, wawancara, dan detail menjadi narasi.', body: 'Profil terbaik dimulai dari perhatian pada detail kecil.', status: 'Draf', type: 'Panduan', authorId: 'a2', category: 'Ruang Redaksi', updatedAt: '20 Agu 2026', views: 0, readTime: 6 },
  { id: 'c5', title: 'Studio Keramik di Ujung Gang', slug: 'studio-keramik-di-ujung-gang', excerpt: 'Kriya, tanah, dan ritme kerja yang menolak tergesa.', body: 'Tangan-tangan bekerja mengikuti waktu tanah.', status: 'Terbit', type: 'Artikel', authorId: 'a3', category: 'Budaya', updatedAt: '19 Agu 2026', publishedAt: '19 Agu 2026', views: 12340, readTime: 4 },
  { id: 'c6', title: 'Lima Catatan dari Festival Buku', slug: 'lima-catatan-festival-buku', excerpt: 'Percakapan penting yang tertinggal setelah panggung ditutup.', body: 'Festival berakhir, tetapi percakapan baru dimulai.', status: 'Terbit', type: 'Berita', authorId: 'a1', category: 'Buku', updatedAt: '18 Agu 2026', publishedAt: '18 Agu 2026', views: 9280, readTime: 3 },
  { id: 'c7', title: 'Sekolah yang Membuka Perpustakaan untuk Kota', slug: 'sekolah-membuka-perpustakaan', excerpt: 'Sebuah ruang baca tumbuh melampaui pagar sekolah.', body: 'Setiap sore, pintu perpustakaan tetap terbuka.', status: 'Draf', type: 'Artikel', authorId: 'a4', category: 'Pendidikan', updatedAt: '17 Agu 2026', views: 0, readTime: 5 },
  { id: 'c8', title: 'Bahasa Visual untuk Laporan Tahunan', slug: 'bahasa-visual-laporan-tahunan', excerpt: 'Prinsip membuat data organisasi terasa jernih dan manusiawi.', body: 'Laporan yang baik membantu angka menemukan maknanya.', status: 'Dalam tinjauan', type: 'Panduan', authorId: 'a2', category: 'Ruang Redaksi', updatedAt: '16 Agu 2026', views: 0, readTime: 8 },
]

export const media: MediaItem[] = [
  { id: 'm1', name: 'taman-kota-pagi.jpg', type: 'Gambar', size: '2,4 MB', dimensions: '2400 × 1600', uploadedAt: '22 Agu 2026', uploadedBy: 'Raka Wijaya', usedIn: 2, palette: 'linear-gradient(135deg,#dbe8dc,#829b86)' },
  { id: 'm2', name: 'pesisir-utara.jpg', type: 'Gambar', size: '3,1 MB', dimensions: '2800 × 1867', uploadedAt: '21 Agu 2026', uploadedBy: 'Maya Pradana', usedIn: 1, palette: 'linear-gradient(145deg,#d6e3ea,#839aa7)' },
  { id: 'm3', name: 'studio-keramik.jpg', type: 'Gambar', size: '1,8 MB', dimensions: '2200 × 1467', uploadedAt: '19 Agu 2026', uploadedBy: 'Nadia Putri', usedIn: 3, palette: 'linear-gradient(145deg,#eed8ca,#a66f56)' },
  { id: 'm4', name: 'festival-buku.mp4', type: 'Video', size: '48 MB', dimensions: '1920 × 1080', uploadedAt: '18 Agu 2026', uploadedBy: 'Maya Pradana', usedIn: 1, palette: 'linear-gradient(135deg,#d8d3e7,#776c94)' },
  { id: 'm5', name: 'panduan-redaksi.pdf', type: 'Dokumen', size: '860 KB', uploadedAt: '16 Agu 2026', uploadedBy: 'Raka Wijaya', usedIn: 0, palette: 'linear-gradient(135deg,#ececec,#b7b7b7)' },
  { id: 'm6', name: 'perpustakaan-kota.jpg', type: 'Gambar', size: '2,1 MB', dimensions: '2400 × 1600', uploadedAt: '15 Agu 2026', uploadedBy: 'Bima Arta', usedIn: 0, palette: 'linear-gradient(135deg,#e9ddbd,#8d7a55)' },
]

export const categories: Category[] = [
  { id: 'k1', name: 'Budaya', slug: 'budaya', description: 'Seni, tradisi, buku, dan kehidupan kreatif.', count: 18 },
  { id: 'k2', name: 'Kota', slug: 'kota', description: 'Ruang, warga, arsitektur, dan perubahan urban.', count: 14 },
  { id: 'k3', name: 'Lingkungan', slug: 'lingkungan', description: 'Iklim, pangan, energi, dan praktik berkelanjutan.', count: 12 },
  { id: 'k4', name: 'Pendidikan', slug: 'pendidikan', description: 'Belajar, sekolah, dan pengetahuan terbuka.', count: 9 },
  { id: 'k5', name: 'Ruang Redaksi', slug: 'ruang-redaksi', description: 'Metode, proses, dan kabar dari tim editorial.', count: 7 },
]

export const tags: Tag[] = [
  { id: 't1', name: 'Ruang publik', count: 12 }, { id: 't2', name: 'Profil', count: 10 },
  { id: 't3', name: 'Kriya', count: 8 }, { id: 't4', name: 'Iklim', count: 7 },
  { id: 't5', name: 'Wawancara', count: 6 }, { id: 't6', name: 'Data', count: 4 },
]

export const comments: Comment[] = [
  { id: 'cm1', author: 'Sari Anindita', email: 'sari@email.id', content: 'Tulisan ini membuat saya melihat taman kota dengan cara berbeda. Apakah ada rencana melanjutkan liputan ke kota lain?', article: 'Kota yang Belajar Bernapas Lagi', createdAt: 'Hari ini, 09.42', status: 'Menunggu' },
  { id: 'cm2', author: 'Dion Mahesa', email: 'dion@email.id', content: 'Bagian tentang komunitas warga terasa sangat dekat. Terima kasih sudah merekam kerja yang sering tidak terlihat.', article: 'Kota yang Belajar Bernapas Lagi', createdAt: 'Hari ini, 08.15', status: 'Menunggu' },
  { id: 'cm3', author: 'Laras Sekar', email: 'laras@email.id', content: 'Adakah tautan menuju arsip audio lengkap yang disebutkan dalam tulisan?', article: 'Arsip Suara dari Pesisir Utara', createdAt: 'Kemarin, 19.30', status: 'Menunggu' },
  { id: 'cm4', author: 'Hendra P.', email: 'hendra@email.id', content: 'Panduan ringkas dan mudah dipakai untuk sesi editorial kami.', article: 'Panduan Menulis Profil yang Hidup', createdAt: 'Kemarin, 13.12', status: 'Disetujui' },
]

export const activities: Activity[] = [
  { id: 'ac1', actor: 'Raka', initials: 'RW', action: 'menerbitkan', subject: 'Kota yang Belajar Bernapas Lagi', time: '12 menit lalu' },
  { id: 'ac2', actor: 'Nadia', initials: 'NP', action: 'mengirim untuk ditinjau', subject: 'Masa Depan Pangan Ada di Pekarangan', time: '43 menit lalu' },
  { id: 'ac3', actor: 'Maya', initials: 'MP', action: 'menjadwalkan', subject: 'Arsip Suara dari Pesisir Utara', time: '2 jam lalu' },
  { id: 'ac4', actor: 'Bima', initials: 'BA', action: 'menambahkan draf', subject: 'Sekolah yang Membuka Perpustakaan untuk Kota', time: 'Kemarin' },
]

export const calendarItems: CalendarItem[] = [
  { id: 'e1', day: 24, title: 'Rapat editorial', type: 'Berita' },
  { id: 'e2', day: 25, title: 'Arsip Suara dari Pesisir Utara', type: 'Esai' },
  { id: 'e3', day: 27, title: 'Profil perajin bambu', type: 'Artikel' },
  { id: 'e4', day: 29, title: 'Buletin akhir bulan', type: 'Berita' },
]

export const performance: PerformancePoint[] = [
  { label: 'Sen', views: 12400, reads: 8200 }, { label: 'Sel', views: 14800, reads: 9400 },
  { label: 'Rab', views: 13700, reads: 9100 }, { label: 'Kam', views: 18200, reads: 11600 },
  { label: 'Jum', views: 16900, reads: 10800 }, { label: 'Sab', views: 21800, reads: 13900 },
  { label: 'Min', views: 24100, reads: 15400 },
]

export const dashboardStats = [
  { label: 'Total konten', value: '128', detail: '+12 bulan ini', icon: 'content', trend: 'up' },
  { label: 'Draf aktif', value: '16', detail: '4 perlu ditinjau', icon: 'draft', trend: 'neutral' },
  { label: 'Telah terbit', value: '92', detail: '+8 bulan ini', icon: 'published', trend: 'up' },
  { label: 'Tayangan', value: '96,8k', detail: '8,4% dari pekan lalu', icon: 'views', trend: 'up' },
] as const

export const siteSettings = {
  name: 'Stella Journal',
  description: 'Cerita tentang kota, budaya, dan orang-orang yang membentuk masa depan.',
  domain: 'stella.id',
  email: 'redaksi@stella.id',
  logoFile: 'stella-logo.svg',
  seoTitle: '%title% — Stella Journal',
  seoDescription: 'Stella Journal menyajikan cerita mendalam tentang kota, budaya, dan lingkungan.',
  apiEndpoint: 'https://api.stella.id/v1',
  apiKey: 'st_live_••••••••••••7f2a',
  webhookName: 'Deploy situs publik',
  webhookUrl: 'https://deploy.stella.id/hooks/content',
} as const
