# 🏛️ Dashboard Balai Sidang Unismuh Makassar

Sistem manajemen jadwal dan booking untuk Balai Sidang Universitas Muhammadiyah Makassar.

![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC?style=flat-square&logo=tailwind-css)

---

## 📋 Fitur

### 👥 Untuk Pengunjung (Tanpa Login)
- ✅ Landing page dengan informasi lengkap
- ✅ Melihat jadwal booking Balai Sidang
- ✅ Melihat fasilitas dan harga ruangan
- ✅ Informasi kontak dan lokasi

### 🔐 Untuk Admin (Perlu Login)
- ✅ Mengelola jadwal booking (CRUD)
- ✅ Konfirmasi / Batalkan booking
- ✅ Manajemen pengguna
- ✅ Dashboard dengan statistik
- ✅ Laporan dan analisis

---

## 🚀 Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
Salin file `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local` dan isi dengan nilai yang sesuai:
```env
# Authentication - Generate dengan: npx auth secret
AUTH_SECRET=your-super-secret-key-at-least-32-characters-long
AUTH_TRUST_HOST=true

# Database PostgreSQL
DATABASE_URL="postgresql://USERNAME:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

**Contoh koneksi database:**
```env
# Lokal
DATABASE_URL="postgresql://postgres:password@localhost:5432/balsid?schema=public"
```

Atau generate secret otomatis:
```bash
npx auth secret
```

### 3. Setup Database PostgreSQL

#### Opsi A: Membuat Database Baru (Lokal)
Jika belum ada database, buat terlebih dahulu:

**Via psql (command line):**
```bash
# Masuk ke PostgreSQL
psql -U postgres

# Buat database baru
CREATE DATABASE balsid;

# Keluar
\q
```

**Via pgAdmin atau DBeaver:**
1. Connect ke server PostgreSQL
2. Klik kanan pada "Databases" → "Create" → "Database"
3. Masukkan nama database: `balsid`
4. Klik "Save"

#### Opsi B: Menggunakan Database yang Sudah Ada
Pastikan kredensial database sudah benar di `.env.local`

#### Setup Prisma
```bash
# Generate Prisma Client
npx prisma generate

# Push schema ke database (akan membuat tabel-tabel otomatis)
npx prisma db push

# Isi data awal (seed) - opsional
npx prisma db seed

# Buka Prisma Studio untuk melihat data
npx prisma studio
```

> 💡 **Tips:** Jika ada error koneksi, pastikan:
> - PostgreSQL server sedang berjalan
> - Port tidak terblokir firewall
> - Kredensial database sudah benar

### 4. Jalankan Development Server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## 🔑 Akun Default

### Admin
| Field    | Value              |
|----------|-------------------|
| Email    | `admin@umm.ac.id` |
| Password | `admin123`        |
| Role     | ADMIN             |

### User (Opsional)
| Field    | Value             |
|----------|-------------------|
| Email    | `user@umm.ac.id`  |
| Password | `user123`         |
| Role     | USER              |

> ⚠️ **Penting:** Ganti password default setelah deployment ke production!

---

## 📁 Struktur Folder

```
admin-umm/
├── app/
│   ├── (admin)/admin/      # Halaman admin (perlu login)
│   │   ├── dashboard/      # Dashboard admin
│   │   ├── schedules/      # Kelola jadwal
│   │   ├── users/          # Manajemen user
│   │   └── settings/       # Pengaturan
│   ├── (auth)/             # Halaman auth
│   │   ├── login/          # Login page
│   │   └── register/       # Register page
│   ├── (public)/           # Halaman publik (tanpa login)
│   │   └── schedules/      # Lihat jadwal
│   ├── page.tsx            # Landing page
│   └── api/                # API routes
├── components/             # Komponen React
├── lib/                    # Utility functions
├── prisma/                 # Database schema & migrations
└── public/                 # Static files
```

---

## 🛣️ Routes

### Publik (Tanpa Login)
| Route        | Deskripsi                    |
|--------------|------------------------------|
| `/`          | Landing page lengkap         |
| `/schedules` | Daftar jadwal Balai Sidang   |
| `/login`     | Halaman login                |
| `/register`  | Halaman registrasi           |

### Admin (Perlu Login)
| Route              | Deskripsi                |
|--------------------|--------------------------|
| `/admin/dashboard` | Dashboard admin          |
| `/admin/schedules` | Kelola jadwal            |
| `/admin/users`     | Manajemen pengguna       |
| `/admin/settings`  | Pengaturan               |

---

## 🎨 Design System

- **Warna Utama:** Blue (#2563EB) & Cyan (#06B6D4)
- **Font:** System fonts (Inter fallback)
- **Style:** Modern, clean, dengan gradient dan shadows
- **Responsif:** Mobile-first design

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** Auth.js (NextAuth v5)
- **Styling:** TailwindCSS
- **Icons:** React Icons (Feather Icons)

---

## 📝 Scripts

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Database
npx prisma studio      # Buka Prisma Studio
npx prisma db push     # Push schema ke database
npx prisma db seed     # Seed database
npx prisma generate    # Generate Prisma Client
```

---

## 📄 License

© 2024 Balai Sidang Universitas Muhammadiyah Makassar. All rights reserved.
