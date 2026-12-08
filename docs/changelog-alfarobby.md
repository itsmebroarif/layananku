# 📋 Changelog — Alfarobby

Rangkuman task yang telah dikerjakan selama setup awal project Layananku.

---

## 🗄️ Database & Backend

- **Analisa tech stack** — mengidentifikasi seluruh library dan tools yang digunakan project (Vue 3, Vuetify 3, Vue Router 4, Vuex 4, Axios, dll)
- **Desain skema database** — membuat tabel `profiles`, `app_settings`, `audit_logs` lengkap dengan constraint, index, dan trigger
- **Row Level Security (RLS)** — setup policies agar user hanya bisa akses data miliknya sendiri
- **Database triggers** — `handle_new_user` untuk otomatis buat profil saat user baru terdaftar, `update_updated_at` untuk timestamp otomatis
- **Migration runner** (`backend/scripts/migrate.js`) — script Node.js yang membaca `DATABASE_URL` dari `.env` dan menjalankan semua file SQL secara berurutan
- **Seeder Admin Utama** (`backend/scripts/seed-admin.js`) — membuat Auth user dan profil `super_admin` pertama kali secara otomatis
- **Migrasi berhasil dijalankan** — semua tabel live di Supabase
- **Seed berhasil dijalankan** — akun Admin Utama (`admin@layananku.com`) sudah aktif

---

## ⚡ Edge Functions (Supabase)

- **`admin-create-user`** — membuat user baru dengan validasi lengkap, rollback otomatis jika profil gagal dibuat, catat ke audit log
- **`admin-manage-user`** — ubah profil, suspend/aktifkan akun, perpanjang langganan, catat ke audit log
- **`admin-reset-password`** — generate password sementara, tandai `must_change_password`, catat ke audit log
- **`cloudinary-signature`** — generate signature upload gambar di server agar API secret tidak ter-expose ke frontend
- **Inline shared utils** — menggabungkan `_shared/utils.ts` ke tiap fungsi agar bisa di-deploy tanpa CLI interaktif
- **Deploy script otomatis** (`scripts/deploy-functions.js`) — satu command deploy semua fungsi sekaligus, auto-install Supabase CLI jika belum ada
- **Semua Edge Functions berhasil di-deploy** ke Supabase production

---

## 🖥️ Frontend

- **Instalasi dependencies** — `@supabase/supabase-js`, `axios`, `pg`, `dotenv`
- **Supabase client** (`frontend/src/services/supabaseClient.js`) — inisialisasi client dengan env vars
- **Auth service** (`authService.js`) — login, logout, change password, session management
- **Profile service** (`profileService.js`) — ambil dan update profil user
- **Admin user service** (`adminUserService.js`) — CRUD user, audit log, app settings via Edge Functions
- **Cloudinary service** (`cloudinaryService.js`) — upload avatar menggunakan Axios + signature dari Edge Function
- **Axios client** (`axiosClient.js`) — instance Axios dengan interceptor auth token otomatis
- **Vuex auth module** (`store/modules/auth.js`) — state management sesi, profil, polling revalidasi
- **Vue Router** (`router/index.js`) — route guards untuk auth, role, subscription, dan `must_change_password`
- **Login page** (`views/auth/LoginView.vue`) — form login profesional dengan validasi
- **Change password page** (`views/auth/ChangePasswordView.vue`) — wajib diisi saat `must_change_password = true`
- **Account status dialogs** (`components/auth/`) — popup untuk akun suspended, expired, belum mulai
- **Subscription expiry notice** — banner peringatan mendekati tanggal kedaluwarsa
- **Admin Dashboard** (`views/admin/AdminDashboardView.vue`) — 6 stat cards (total, aktif, hampir expired, expired, belum mulai, suspended)
- **User List** (`views/admin/UserListView.vue`) — tabel dengan filter status, search, export Excel
- **User Create & Edit** (`views/admin/UserCreate/EditView.vue`) — form lengkap dengan upload avatar
- **Subscription Settings** (`views/admin/SubscriptionSettingsView.vue`) — atur default masa aktif dan kontak support
- **Audit Log** (`views/admin/AuditLogView.vue`) — riwayat seluruh aksi admin
- **Admin components** — `UserForm`, `UserStatusChip`, `SubscriptionPeriodField`, `TemporaryPasswordDialog`
- **Utility functions** — `dateTime.js`, `validation.js`, `subscriptionStatus.js`, `exportUsers.js`
- **App.vue** — integrasi dialog status akun dan subscription notice
- **AppLayout** — tambah menu admin dan tombol logout
- **Build verified** — `npm run build` exit code 0

---

## 🗂️ Project Structure & DevOps

- **Reorganisasi struktur** — memisahkan `frontend/` dan `backend/` dengan tanggung jawab yang jelas
- **Root `package.json`** — setup `concurrently` dan scripts terpusat (`dev`, `build`, `migrate`, `seed`, `deploy:functions`, `install:all`)
- **Backend `package.json`** — dependencies `pg` dan `dotenv` khusus backend
- **Memindahkan scripts** dari `frontend/` ke `backend/scripts/` dan `scripts/` di root
- **`.env` setup** — mengisi semua credentials Supabase, Cloudinary, Database URL
- **`.env.example`** — template lengkap dengan keterangan tiap variable, siap diisi tim
- **`.gitignore`** — mencakup `node_modules`, `.env`, `dist`, `.supabase`, file OS/IDE
- **`README.md`** — dokumentasi lengkap untuk contributor baru (quick start, setup awal, scripts, workflow, deployment)
- **`docs/changelog-alfarobby.md`** — file ini

---

## ✅ Status Akhir

| Item | Status |
|------|--------|
| Skema database | ✅ Live |
| Admin Utama | ✅ Aktif |
| Edge Functions | ✅ Live di Supabase |
| Frontend build | ✅ Berhasil |
| Deploy script | ✅ Berjalan |
| Dokumentasi | ✅ Lengkap |

---

*Terakhir diperbarui: 08 Desember 2026*
