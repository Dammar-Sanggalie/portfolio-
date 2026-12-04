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
