# 🚀 Layananku

**Layananku** adalah platform SaaS manajemen layanan berbasis web yang menyediakan fitur lengkap untuk mengelola pelanggan, tiket dukungan, project, mitra, staff, dan transaksi — dilengkapi sistem login profesional dengan manajemen user dan enforcement subscription.

---

## 📋 Tech Stack

### Frontend
- **Vue 3** — Progressive JavaScript framework
- **Vue CLI 5** — Build tooling
- **Vuetify 3** — Material Design component library
- **Vue Router 4** — Routing
- **Vuex 4** — State management
- **Axios** — HTTP client
- **Material Design Icons** — Icon library
- **XLSX (SheetJS)** — Export data ke Excel
- **Workbox** — Progressive Web App (PWA) support
- **Sass/SCSS** — CSS preprocessor

### Backend
- **Supabase** — Backend-as-a-Service (PostgreSQL + Auth + Edge Functions)
- **PostgreSQL** — Relational database dengan Row Level Security (RLS)
- **Deno** — Runtime untuk Edge Functions (TypeScript)

### DevOps
- **Vercel** — Deployment platform untuk frontend
- **Supabase CLI** — Deploy Edge Functions (otomatis via script)
- **Concurrently** — Jalankan multiple npm scripts

---

## 📁 Struktur Project

```
layananku/
├── frontend/               # Aplikasi Vue.js
│   ├── src/
│   │   ├── components/     # Komponen UI reusable
│   │   │   ├── auth/       # Dialog dan notice untuk autentikasi
│   │   │   └── admin/      # Komponen khusus admin
│   │   ├── layouts/        # Layout wrapper (AppLayout)
│   │   ├── services/       # Service layer untuk API calls
│   │   ├── store/          # Vuex store modules
│   │   │   └── modules/    # auth, ui, customers, tickets, dll
│   │   ├── utils/          # Helper functions & utilities
│   │   ├── views/          # Page components
│   │   │   ├── auth/       # Login, Change Password
│   │   │   └── admin/      # Admin dashboard, user management
│   │   ├── router/         # Vue Router config dengan guards
│   │   └── plugins/        # Vuetify config
│   ├── public/             # Static assets
│   ├── .env.example        # Template environment variables
│   └── .env                # Environment variables aktif (JANGAN commit!)
│
├── backend/                # Backend scripts & Edge Functions
│   ├── scripts/            # Migration & seeder
│   │   ├── migrate.js      # Database migration runner
│   │   └── seed-admin.js   # Seeder Admin Utama pertama
│   └── supabase/
│       ├── migrations/     # SQL schema migrations
│       └── functions/      # Supabase Edge Functions (TypeScript/Deno)
│           ├── admin-create-user/
│           ├── admin-manage-user/
│           ├── admin-reset-password/
│           └── cloudinary-signature/
│
├── scripts/
│   └── deploy-functions.js # Script deploy Edge Functions otomatis
│
├── docs/                   # Dokumentasi internal
├── package.json            # Root scripts (dev, migrate, seed, deploy)
└── README.md
```

---

## ⚡ Quick Start

> Untuk contributor baru, ikuti langkah berikut secara berurutan.

### 1. Clone & Install

```bash
git clone <repository-url>
cd layananku
npm run install:all
```

### 2. Setup Environment Variables

```bash
cp frontend/.env.example frontend/.env
```

Buka `frontend/.env`, isi semua value yang kosong. Keterangan tiap variable sudah ada di dalam file.

> **🔑 Butuh credentials?** Hubungi **Alfarobby**.

### 3. Jalankan Development Server

```bash
npm run dev
```

Aplikasi berjalan di **http://localhost:8080**

Login dengan credentials yang diberikan Alfarobby.

---

## 🛠️ Setup Awal (Hanya Sekali — Dilakukan Alfarobby)

Langkah-langkah ini hanya perlu dilakukan **satu kali** saat pertama kali setup project. Setelah selesai, contributor lain tidak perlu mengulanginya.

### 1. Migrasi Database

Membuat semua tabel, RLS policies, dan triggers di Supabase:

```bash
npm run migrate
```

### 2. Seed Admin Utama

Membuat akun Admin Utama pertama:

```bash
npm run seed
```

Setelah berhasil, hapus variabel `SEED_ADMIN_*` dari `frontend/.env`.

### 3. Deploy Edge Functions

Memastikan Supabase CLI terinstall, lalu deploy semua fungsi sekaligus:

```bash
npm run deploy:functions
```

Script otomatis install Supabase CLI jika belum ada. Jalankan ulang command ini setiap kali ada fungsi baru atau perubahan kode pada fungsi yang sudah ada.

---

## 📦 Daftar Scripts

| Command | Deskripsi | Siapa |
|---------|-----------|-------|
| `npm run dev` | Jalankan dev server frontend | Semua |
| `npm run build` | Build frontend untuk production | Semua |
| `npm run install:all` | Install semua dependencies | Semua |
| `npm run migrate` | Jalankan database migration | Alfarobby |
| `npm run seed` | Seed Admin Utama | Alfarobby |
| `npm run deploy:functions` | Deploy Edge Functions ke Supabase | Alfarobby |

---

## 🏗️ Workflow Contribution

### Branching Strategy

```
main          # Production-ready code
├── develop   # Development branch
├── feature/  # Fitur baru    → feature/nama-fitur
├── bugfix/   # Perbaikan bug → bugfix/nama-bug
└── hotfix/   # Fix mendesak  → hotfix/nama-fix
```

### Alur Kerja

```bash
git checkout develop
git pull origin develop
git checkout -b feature/nama-fitur

# kerjakan fitur...

git push origin feature/nama-fitur
# buat Pull Request ke develop
```

### Commit Message Convention

```
feat(scope): deskripsi singkat
fix(scope): deskripsi singkat
docs(scope): deskripsi singkat
refactor(scope): deskripsi singkat
chore(scope): deskripsi singkat
```

Contoh:
```bash
git commit -m "feat(admin): tambah export user ke Excel"
git commit -m "fix(auth): perbaiki redirect setelah login"
```

### PR Checklist

- ✅ Build tidak error — `npm run build`
- ✅ File `.env` tidak ikut ter-commit
- ✅ Commit message deskriptif
- ✅ Sertakan screenshot jika ada perubahan UI

---

## 🚀 Deployment

### Frontend → Vercel

1. Push ke branch `main`
2. Vercel otomatis build dan deploy
3. Set environment variables di Vercel Dashboard — hubungi **Alfarobby**

### Edge Functions → Supabase

```bash
npm run deploy:functions
```

Cukup satu command, semua fungsi ter-deploy sekaligus.

---

## 🛡️ Security

**Jangan commit:**
- `frontend/.env` — berisi credentials sensitif
- `node_modules/`
- `.supabase/`

**Best practices:**
- Rotate credentials jika ter-expose — hubungi Alfarobby
- Aktifkan 2FA di akun Supabase dan Vercel

---

## 👥 Kontak

| Peran | Nama |
|-------|------|
| Tech Lead & Pemegang Credentials | **Alfarobby** |

Butuh akses `.env`, deployment keys, atau ada pertanyaan teknis — hubungi Alfarobby.

---

## 📄 License

Private & Proprietary — Hak Cipta © 2026 Layananku.
