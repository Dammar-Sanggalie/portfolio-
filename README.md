# Portfolio Website — Dammar Sanggalie

Website portofolio developer modern (*Playful Modern Editorial UI with Matte Color Blocking & Swiss Grid Layout*).

---

## Karakteristik Desain
- **Background Utama:** *Dark Olive Green* (`#1b2318`) dengan aksen dot-grid halus.
- **Color Blocking:**
  - **Chartreuse Lime** (`#cef06a`): Tombol aksi utama, sorotan sistem backend, dan badge status.
  - **Soft Lilac** (`#d3c4fa`): Blok pendidikan, metadata proyek, dan ringkasan peran.
  - **Warm Cream** (`#f4efe2`): Kartu kepemimpinan, catatan teknis, dan teks utama.
  - **Soft Sage Mint** (`#b8dfd8`): Aksen kategori & database/cloud.
- **Fitur Interaktif:**
  - **Hero Profile Overview:** Kartu profil dengan tab interaktif (`Profile`, `Academic`, `Focus`).
  - **Profile Explorer:** Pencarian & filter fokus peran untuk melihat ringkasan, bukti implementasi, dan stack terkait.
  - **Interactive Project Deep Dive:** Modal detail arsitektur, teknologi, dan fitur proyek.
  - **Supabase Contact Form:** Formulir pesan yang mendukung penyimpanan ke PostgreSQL Supabase dengan *local fallback*.

---

## Tech Stack
- **Frontend Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React + Custom SVG Brand Icons
- **Backend & Database:** Supabase (PostgreSQL)
- **Deployment Target:** Vercel

---

## Struktur Direktori
```text
├── app/
│   ├── globals.css          # Tema warna olive & color-blocking utilities
│   ├── layout.tsx           # SEO metadata Dammar Sanggalie
│   └── page.tsx             # Halaman utama
├── components/
│   ├── navbar.tsx           # Floating header navigation
│   ├── hero.tsx             # Editorial hero, interactive Profile Widget, stat blocks
│   ├── bento-overview.tsx   # Bento grid "Who I Am"
│   ├── profile-explorer.tsx # Eksplorasi ringkasan peran & kata kunci profil
│   ├── projects-section.tsx # Filterable project showcase (8 proyek)
│   ├── project-modal.tsx    # Modal detail arsitektur teknis proyek
│   ├── experience-section.tsx # Timeline Sagasitas, Diginesa, HIMA, & Hackathon ITB
│   ├── skills-section.tsx   # Matriks keahlian teknis & manajemen
│   ├── contact-section.tsx  # Formulir pesan & kontak (Email, LinkedIn, GitHub)
│   ├── footer.tsx           # Footer navigasi
│   └── icons.tsx            # SVG icons (GitHub, LinkedIn)
├── data/
│   └── portfolio-data.ts    # Master data profil & proyek Dammar Sanggalie
├── lib/
│   └── supabase.ts          # Supabase client & fallback handler
├── supabase/
│   └── schema.sql           # Skrip SQL tabel contact_messages & project_reactions
├── postcss.config.mjs
├── package.json
└── README.md
```

---

## Menjalankan Secara Lokal

```bash
npm run dev
```
Buka browser di [http://localhost:3000](http://localhost:3000).

---

## Setup Supabase (Form Kontak)

Form kontak menyimpan pesan ke tabel `contact_messages` di Supabase (PostgreSQL) dengan kebijakan RLS *insert-only* — pengunjung hanya bisa mengirim pesan, tidak bisa membaca pesan siapa pun.

1. Buat project gratis di https://supabase.com (pilih region terdekat, mis. Singapore).
2. Tunggu proses provisioning selesai (± 2 menit).
3. Buka **SQL Editor → New query**, tempel seluruh isi `supabase/schema.sql`, lalu klik **Run**. Skrip idempoten, aman dijalankan ulang.
4. Buka **Settings → API**, salin **Project URL** dan **anon public key** (pada dashboard baru bisa berlabel *Publishable key*).
5. Salin `.env.example` menjadi `.env.local`, lalu isi kedua nilai tersebut.
6. Restart `npm run dev` — variabel `NEXT_PUBLIC_*` dibaca saat server start.
7. Uji form di bagian **Contact**, lalu cek baris baru di **Table Editor → contact_messages**.

Tanpa `.env.local` (atau jika placeholder belum diganti), form tidak akan mengklaim berhasil: pengunjung melihat pesan eror jujur beserta tombol **Kirim via Aplikasi Email** yang sudah terisi otomatis dengan isi form.

Deploy ke Vercel: tambahkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di **Project Settings → Environment Variables**, lalu redeploy.

### Notifikasi Email Otomatis (Resend)

Setiap pesan yang masuk ke `contact_messages` juga dikirim ke email utama kamu melalui API route `app/api/notify-contact`.

1. Daftar gratis di https://resend.com memakai email utama kamu, lalu verifikasi email.
2. Buka **API Keys → Create API Key** (permission *Sending access*), salin key `re_...`.
3. Isi di `.env.local` (saat deploy: tambahkan juga di Vercel → Environment Variables):
   ```env
   RESEND_API_KEY=re_...
   CONTACT_NOTIFY_TO=dammarsanggalie@gmail.com
   CONTACT_NOTIFY_FROM=onboarding@resend.dev
   ```
4. Restart `npm run dev`, lalu submit form dan cek inbox (termasuk folder Spam pada percobaan pertama).
5. `onboarding@resend.dev` hanya boleh mengirim ke email pemilik akun Resend — cukup untuk notifikasi pribadi. Untuk mengirim dari domain sendiri, verifikasi domain di Resend lalu ganti `CONTACT_NOTIFY_FROM`.

Alur: pesan disimpan lebih dulu ke Supabase; email dikirim setelahnya. Kalau email gagal (mis. kuota harian habis), pesan tetap tersimpan dan hanya muncul peringatan di console server.
