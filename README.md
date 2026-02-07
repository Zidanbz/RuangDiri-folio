# RuangDiri Portfolio Template (Read-Only)

Template portofolio premium dengan animasi halus dan data dinamis dari Google Sheets (tanpa admin panel).

## Fitur
- Desain modern light theme, aksen emerald, rounded corner, shadow lembut
- Animasi halus: page transition, scroll reveal, hover effect
- Halaman lengkap: Beranda, Tentang Saya, Portofolio, Kontak
- Data tersimpan di Google Sheets (read-only, tanpa database tradisional)

## Cara Menjalankan
1. Install dependencies
   - `npm install`
2. Jalankan dev server
   - `npm run dev`

## Struktur Google Sheets
Buat Google Sheet dengan 4 tab (sheet) berikut:

### 1) `profile`
Header di baris 1:
`name | tagline | headline | ctaLabel | location | avatarUrl | shortBio`

### 2) `about`
Header di baris 1:
`title | story | focus | value1 | value2 | value3`

### 3) `projects`
Header di baris 1:
`id | title | summary | category | year | imageUrl | link`

### 4) `contact`
Header di baris 1:
`whatsapp | email | instagram | linkedin | behance | ctaTitle | ctaDescription`

Isi data mulai baris 2.

## Membuat Sheet Publik (Read-Only)
1. Buka Google Sheet Anda
2. Klik **Share** ? set **Anyone with the link** sebagai **Viewer**
3. (Opsional tapi disarankan) klik **File ? Publish to the web** agar akses stabil

## Konfigurasi Environment
Buat file `.env.local` berdasarkan `.env.example`:

```
NEXT_PUBLIC_SHEETS_ID=1LsFenJBxsGkFUbiI07X3SQXBaVYVUoEHP54UNN1SXw8
```

## Cara Update Konten
Karena read-only, Anda cukup mengedit data langsung di Google Sheets. Website akan otomatis membaca perubahan (cache ~60 detik).

## Deployment
Template ini siap di-deploy di Vercel atau platform lain. Pastikan environment variable `NEXT_PUBLIC_SHEETS_ID` sudah diisi.
