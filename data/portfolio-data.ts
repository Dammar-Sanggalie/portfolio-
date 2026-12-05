export interface Project {
  id: string;
  title: string;
  category: "Backend" | "Mobile" | "Full-Stack" | "Machine Learning" | "Management" | "Web";
  subtitle: string;
  status: "Deployed" | "In Use" | "Completed" | "Prototype" | "Coursework";
  statusColor: "lime" | "lavender" | "cream" | "sky";
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  keyFeatures: string[];
  technicalHighlights: string[];
  metricsOrScope?: string;
  githubUrl?: string;
  liveUrl?: string;
  accentColor: "lime" | "lavender" | "cream" | "sky";
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "Professional" | "Leadership" | "Organization";
  accentColor: "lime" | "lavender" | "cream";
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  accent: "lime" | "lavender" | "cream" | "sky";
  skills: { name: string; context?: string }[];
}

export interface ProfileExplorerTopic {
  id: string;
  label: string;
  keywords: string[];
  summaryTitle: string;
  summaryText: string;
  proofNote: string;
  recommendedProjectId: string;
  recommendedProjectLabel: string;
  stackTags: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    firstName: "Dammar",
    fullName: "Dammar Sanggalie",
    handle: "@dammar-sanggalie",
    headline: "Full-Stack Developer | Web & Mobile Development | Backend Engineering | Cloud Computing",
    bio: "Mahasiswa Teknik Informatika UNESA (IPK 3,95) yang berfokus pada pengembangan aplikasi web dan mobile, arsitektur backend REST API, pengelolaan basis data, serta teknologi cloud. Berpengalaman sebagai Master Trainer di Yayasan Sagasitas Indonesia dan Project Manager di Diginesa.",
    location: "Surabaya, Indonesia",
    statusText: "Open for Full-Stack / Backend Internship & Projects",
    isOpenToWork: true,
    email: "dammarsanggalie@gmail.com",
    linkedin: "https://www.linkedin.com/in/dammar-sanggalie-67a452281/",
    github: "https://github.com/Dammar-Sanggalie",
    cvUrl: "/CV_Dammar_Sanggalie.pdf",
    stats: [
      { label: "IPK / GPA", value: "3.95", note: "Semester 5 · UNESA", accent: "lime" as const },
      { label: "Training Reach", value: "1000s", note: "AWS Cloud & GenAI", accent: "lavender" as const },
      { label: "Projects Built", value: "8", note: "Backend, Mobile & ML", accent: "cream" as const },
      { label: "Hackathon", value: "Semifinalist", note: "STACK 2026 · ITB", accent: "sky" as const },
    ],
  },

  education: {
    institution: "Universitas Negeri Surabaya (UNESA)",
    faculty: "Fakultas Teknik",
    major: "S1 Teknik Informatika",
    period: "2024 – Sekarang",
    gpa: "3.95 / 4.00",
    semester: "Semester 5",
    description:
      "Fokus pada Rekayasa Perangkat Lunak, Arsitektur Sistem Basis Data, Cloud Computing, dan Analisis Data.",
  },

  projects: [
    {
      id: "event-konser-backend",
      title: "Event Konser Backend API",
      category: "Backend",
      subtitle: "Ticketing REST API & Midtrans Payment Integration",
      status: "Deployed",
      statusColor: "lime",
      featured: true,
      accentColor: "lime",
      shortDescription:
        "Sistem backend RESTful untuk pengelolaan event konser menggunakan Java 21 Spring Boot dan MySQL dengan integrasi Midtrans sandbox serta deployment VPS Ubuntu.",
      fullDescription:
        "Arsitektur backend yang dibangun menggunakan Java 21 dan Spring Boot 3.5.6 dengan database MySQL (db_event_konser). Sistem menangani pengelolaan data admin, artis, event, dan wishlist, serta integrasi pembayaran Midtrans sandbox lengkap dengan pengujian callback via ngrok dan deployment ke VPS Ubuntu menggunakan Nginx.",
      technologies: ["Java 21", "Spring Boot 3.5.6", "MySQL", "Midtrans Sandbox", "Nginx", "VPS Ubuntu", "REST API", "ngrok"],
      keyFeatures: [
        "Pengelolaan data admin, artis, event, dan wishlist pengguna",
        "Integrasi pembayaran Midtrans sandbox untuk alur transaksi tiket",
        "Pengujian webhook callback pembayaran lokal menggunakan ngrok",
        "Deployment backend ke VPS Ubuntu dengan konfigurasi Nginx",
      ],
      technicalHighlights: [
        "Database MySQL bernama db_event_konser dengan struktur relasional terpisah",
        "Runtime Java 21 dengan Spring Boot 3.5.6 REST API",
        "Konfigurasi Nginx reverse proxy pada server VPS Ubuntu",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie",
      metricsOrScope: "Deployed · VPS Ubuntu + Nginx",
    },
    {
      id: "o-days-app",
      title: "O-Days Mobile Social App",
      category: "Mobile",
      subtitle: "Flutter Social Platform with Supabase & Realtime Chat",
      status: "In Use",
      statusColor: "lavender",
      featured: true,
      accentColor: "lavender",
      shortDescription:
        "Aplikasi mobile berbasis Flutter dan Dart dengan backend Supabase untuk autentikasi, posting konten, interaksi sosial, media storage, dan chat.",
      fullDescription:
        "Aplikasi mobile berbasis Flutter yang menggunakan Supabase (project odays-production) sebagai backend PostgreSQL dan penyimpanan media. Mencakup fitur autentikasi pengguna, sistem pertemanan, posting konten, reaksi, komentar, pesan antar pengguna, serta konfigurasi Row Level Security (RLS).",
      technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Supabase Storage", "Row Level Security (RLS)"],
      keyFeatures: [
        "Autentikasi dan registrasi pengguna via Supabase Auth",
        "Sistem pertemanan, posting konten, reaksi, dan komentar",
        "Fitur chat / pesan antar pengguna",
        "Penyimpanan media pada Supabase Storage bucket 'odays-media'",
      ],
      technicalHighlights: [
        "Supabase project: odays-production",
        "Skema tabel: users, posts, friendships, reactions, comments, chat_messages",
        "Konfigurasi Row Level Security (RLS) pada PostgreSQL Supabase",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie",
      metricsOrScope: "In Use · ~10 Active Users",
    },
    {
      id: "kost-finder",
      title: "Kost Finder Platform",
      category: "Management",
      subtitle: "Project Management & Delivery — Diginesa",
      status: "Completed",
      statusColor: "cream",
      featured: true,
      accentColor: "cream",
      shortDescription:
        "Memimpin tim beranggotakan 4–5 orang di Diginesa dalam membangun platform pencarian kost mulai dari koordinasi pengembangan hingga tahap deployment.",
      fullDescription:
        "Berperan sebagai Project Manager di Diginesa (Mei – November 2025) yang memimpin tim berisi 4–5 anggota untuk mengembangkan platform Kost Finder. Mengatur koordinasi progres, memeriksa repository dan hasil implementasi tim, memantau bug, serta mengawal proyek hingga berhasil di-deploy.",
      technologies: ["Project Management", "GitHub", "Team Leadership", "QA & Bug Tracking", "Deployment"],
      keyFeatures: [
        "Koordinasi pengembangan platform pencarian tempat tinggal / kamar kost",
        "Pemeriksaan repository GitHub dan review hasil implementasi anggota tim",
        "Pemantauan bug dan verifikasi kesesuaian fitur dengan kebutuhan proyek",
        "Pengawalan proses deployment hingga platform sempat berjalan online",
      ],
      technicalHighlights: [
        "Memimpin tim 4–5 orang dengan koordinasi harian via GitHub dan WhatsApp",
        "Audit kualitas implementasi dan kesesuaian spesifikasi sebelum rilis",
      ],
      metricsOrScope: "Diginesa · Team of 4–5",
    },
    {
      id: "baraka-sumber-plastik",
      title: "Baraka Sumber Plastik",
      category: "Web",
      subtitle: "Commercial Company Profile Website",
      status: "Completed",
      statusColor: "sky",
      featured: true,
      accentColor: "sky",
      shortDescription:
        "Website profil perusahaan untuk distributor produk plastik Baraka Sumber Plastik sebagai proyek kebutuhan bisnis nyata yang telah diselesaikan.",
      fullDescription:
        "Proyek website perusahaan komersial untuk distributor produk plastik Baraka Sumber Plastik. Dikembangkan untuk memenuhi kebutuhan kehadiran digital dan penyampaian informasi bisnis secara profesional.",
      technologies: ["Web Development", "Responsive UI", "Company Website"],
      keyFeatures: [
        "Penyajian profil perusahaan dan informasi produk distribusi plastik",
        "Antarmuka web yang rapi dan mudah diakses oleh calon mitra bisnis",
        "Proyek komersial nyata yang telah selesai dikerjakan",
      ],
      technicalHighlights: [
        "Deliverable proyek riil untuk kebutuhan perusahaan distributor produk plastik",
      ],
      metricsOrScope: "Completed · Client Project",
    },
    {
      id: "insurance-risk-ml",
      title: "Insurance Risk Segmentation & ML",
      category: "Machine Learning",
      subtitle: "Risk Classification & Model Interpretation with SHAP",
      status: "Completed",
      statusColor: "lavender",
      featured: false,
      accentColor: "lavender",
      shortDescription:
        "Eksplorasi analisis dan klasifikasi tingkat risiko asuransi (rendah, sedang, tinggi) serta interpretasi faktor risiko menggunakan SHAP.",
      fullDescription:
        "Proyek analisis data dan machine learning menggunakan parameter usia, jenis kelamin, BMI, status merokok, wilayah, dan biaya asuransi. Fokus pada klasifikasi tingkat risiko, analisis pricing, eksplorasi PCA & K-Means, serta interpretasi fitur model menggunakan SHAP.",
      technologies: ["Python", "Machine Learning", "SHAP", "PCA", "K-Means"],
      keyFeatures: [
        "Klasifikasi tingkat risiko asuransi: rendah, sedang, dan tinggi",
        "Interpretasi faktor pendorong risiko pada model menggunakan SHAP",
        "Eksplorasi segmentasi dengan PCA dan K-Means serta analisis pricing",
      ],
      technicalHighlights: [
        "Analisis multi-variabel demografi & kesehatan terhadap insurance charges",
      ],
      metricsOrScope: "Data Science · SHAP + ML",
    },
    {
      id: "online-retail-segmentation",
      title: "Online Retail Customer Segmentation",
      category: "Machine Learning",
      subtitle: "1M+ Row RFM Analysis & K-Means Clustering",
      status: "Completed",
      statusColor: "lime",
      featured: false,
      accentColor: "lime",
      shortDescription:
        "Pengelompokan perilaku pelanggan menggunakan dataset transaksi retail berukuran lebih dari satu juta baris dengan metode RFM dan K-Means.",
      fullDescription:
        "Proyek data mining untuk mengelompokkan pelanggan ke dalam segmen Sultan, Pemburu Promo, dan Customer Biasa menggunakan RFM Analysis dan K-Means Clustering guna menentukan strategi promosi yang lebih efektif.",
      technologies: ["Python", "RFM Analysis", "K-Means Clustering", "Data Mining"],
      keyFeatures: [
        "Analisis RFM (Recency, Frequency, Monetary) pada data transaksi besar",
        "Clustering pelanggan menjadi kategori Sultan, Pemburu Promo, dan Customer Biasa",
        "Perumusan insight untuk mengurangi biaya promosi yang tidak efektif",
      ],
      technicalHighlights: [
        "Pengolahan dataset transaksi Online Retail berukuran 1.000.000+ baris",
      ],
      metricsOrScope: "1M+ Rows · RFM + K-Means",
    },
    {
      id: "our-memories",
      title: "Our Memories / The Story of Us",
      category: "Web",
      subtitle: "Digital Photo & Story Timeline Web Application",
      status: "Completed",
      statusColor: "cream",
      featured: false,
      accentColor: "cream",
      shortDescription:
        "Aplikasi web berbasis Flutter dan Dart untuk menampilkan kumpulan cerita dan foto secara kronologis, dihosting pada Firebase Hosting.",
      fullDescription:
        "Aplikasi web timeline foto dan cerita digital yang dibangun dengan Flutter dan Dart, terhubung dengan layanan Firebase serta di-deploy melalui Firebase Hosting (setelah sebelumnya dieksplorasi pada GitHub Pages).",
      technologies: ["Flutter", "Dart", "Firebase Hosting", "Firebase"],
      keyFeatures: [
        "Tampilan timeline kronologis untuk cerita dan galeri foto",
        "Dibangun dengan Flutter Web dan Dart",
        "Deployment statis terkelola menggunakan Firebase Hosting",
      ],
      technicalHighlights: [
        "Single-codebase Flutter Web dengan integrasi Firebase",
      ],
      metricsOrScope: "Completed · Firebase Hosting",
    },
    {
      id: "tiket-konser-id",
      title: "TiketKonser ID",
      category: "Full-Stack",
      subtitle: "Academic Concert Ticket Management Application",
      status: "Coursework",
      statusColor: "sky",
      featured: false,
      accentColor: "sky",
      shortDescription:
        "Proyek perkuliahan aplikasi pengelolaan tiket konser dengan cakupan pengerjaan sistem secara menyeluruh.",
      fullDescription:
        "Aplikasi pengelolaan tiket konser yang dikembangkan sebagai proyek akademik dengan keterlibatan penuh dalam perancangan dan implementasi alur aplikasi.",
      technologies: ["Web Development", "Database Design", "Full-Stack"],
      keyFeatures: [
        "Pengelolaan katalog dan alur pemesanan tiket konser",
        "Keterlibatan penuh dalam keseluruhan pengerjaan proyek perkuliahan",
      ],
      technicalHighlights: [
        "Academic coursework project dengan fokus implementasi sistem end-to-end",
      ],
      metricsOrScope: "Coursework · End-to-End",
    },
  ] as Project[],

  experiences: [
    {
      id: "sagasitas",
      role: "Master Trainer",
      organization: "Yayasan Sagasitas Indonesia",
      period: "Agustus 2026 – Sekarang",
      location: "Jakarta, Bogor, Yogyakarta & Online",
      type: "Professional",
      accentColor: "lime",
      highlights: [
        "Menjadi Master Trainer dalam kegiatan pembelajaran teknologi secara online maupun offline di hadapan ratusan peserta.",
        "Menyampaikan materi AWS Cloud Computing Fundamentals menggunakan platform pembelajaran AWS Skill Builder.",
        "Mengenalkan Generative AI dan AWS PartyRock dalam sesi pelatihan kampus serta pelatihan guru.",
        "Terlibat dalam kegiatan pelatihan di Universitas Pancasila Jakarta, IPB, dan pelatihan guru di Yogyakarta bersama tim trainer serta pimpinan yayasan.",
      ],
    },
    {
      id: "diginesa",
      role: "Project Manager",
      organization: "Diginesa",
      period: "Mei 2025 – 25 November 2025",
      location: "Surabaya, Indonesia",
      type: "Leadership",
      accentColor: "cream",
      highlights: [
        "Memimpin tim beranggotakan 4–5 orang dalam pengerjaan platform pencarian hunian Kost Finder.",
        "Mengelola koordinasi kerja tim melalui GitHub dan komunikasi rutin serta memantau progres harian.",
        "Melakukan pemeriksaan repository, review hasil implementasi tim, serta pelacakan bug dan kesesuaian fitur.",
        "Mengawal pengembangan proyek secara menyeluruh hingga tahap deployment.",
      ],
    },
    {
      id: "hima-ti",
      role: "Staff Divisi Kominfo",
      organization: "HIMA Teknik Informatika UNESA",
      period: "2024 – 2025",
      location: "Surabaya, Indonesia",
      type: "Organization",
      accentColor: "lavender",
      highlights: [
        "Mengelola konten website resmi organisasi secara mandiri sebagai penanggung jawab konten.",
        "Mempublikasikan berita kegiatan himpunan serta mengunggah pengumuman akademik untuk mahasiswa.",
        "Mendokumentasikan dan mempublikasikan informasi kegiatan divisi Kominfo.",
      ],
    },
  ] as Experience[],

  achievements: [
    {
      title: "Semifinalist — STACK 2026 Hackathon",
      organizer: "GDG on Campus Institut Teknologi Bandung (ITB)",
      team: "Tim 4 Orang",
      year: "2026",
      summary:
        "Mengusung konsep platform pencarian rekan satu tim untuk kompetisi mahasiswa tingkat universitas berdasarkan kompetensi, kebutuhan lomba, dan latar belakang lintas jurusan.",
      problemSolved:
        "Menjawab kesulitan mahasiswa dalam menemukan rekan tim lintas jurusan yang sesuai untuk kebutuhan kompetisi.",
    },
    {
      title: "Master Trainer — AWS Cloud & GenAI Workshops",
      organizer: "Yayasan Sagasitas Indonesia",
      team: "Trainer Team",
      year: "2026",
      summary:
        "Menyampaikan pelatihan AWS Cloud Computing Fundamentals, AWS Skill Builder, dan pengenalan AWS PartyRock kepada ratusan peserta mahasiswa serta guru di berbagai kota.",
      problemSolved:
        "Membantu peserta memahami penggunaan platform cloud dan generative AI secara praktis di lingkungan kampus dan sekolah.",
    },
  ],

  skillCategories: [
    {
      title: "Programming Languages",
      accent: "lime",
      skills: [
        { name: "Dart", context: "Mobile" },
        { name: "Java", context: "Java 21" },
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Python", context: "Data & ML" },
        { name: "PHP" },
      ],
    },
    {
      title: "Frontend & Mobile",
      accent: "lavender",
      skills: [
        { name: "Flutter", context: "Cross-Platform" },
        { name: "HTML & CSS" },
        { name: "Next.js", context: "App Router" },
        { name: "React" },
        { name: "Tailwind CSS" },
      ],
    },
    {
      title: "Backend & APIs",
      accent: "cream",
      skills: [
        { name: "Spring Boot", context: "v3.5.6" },
        { name: "REST API" },
        { name: "Postman", context: "API Testing" },
        { name: "Midtrans Integration", context: "Sandbox" },
        { name: "Nginx", context: "Reverse Proxy" },
      ],
    },
    {
      title: "Database & BaaS",
      accent: "sky",
      skills: [
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "HeidiSQL", context: "DB Client" },
        { name: "Supabase", context: "Auth · RLS · Storage" },
        { name: "Firebase", context: "Hosting" },
        { name: "MongoDB / Firestore" },
      ],
    },
    {
      title: "Cloud, DevOps & Tools",
      accent: "lime",
      skills: [
        { name: "AWS", context: "Cloud Fundamentals" },
        { name: "Docker" },
        { name: "Git & GitHub" },
        { name: "Linux / Ubuntu", context: "VPS" },
        { name: "pgAdmin", context: "DB GUI" },
      ],
    },
    {
      title: "Data, Design & Management",
      accent: "lavender",
      skills: [
        { name: "Python Data Analysis & ML" },
        { name: "UI/UX Design" },
        { name: "Project Management", context: "Diginesa PM" },
        { name: "Public Speaking & Training", context: "Master Trainer" },
        { name: "Jira / Trello / ClickUp / Monday" },
      ],
    },
  ] as SkillCategory[],

  explorerTopics: [
    {
      id: "fullstack-backend",
      label: "Backend & Full-Stack",
      keywords: ["backend", "fullstack", "full-stack", "java", "spring", "spring boot", "api", "rest", "mysql", "midtrans", "nginx", "vps", "ubuntu", "ngrok", "konser", "tiket"],
      summaryTitle: "Backend & Full-Stack Engineering",
      summaryText:
        "Dammar Sanggalie terbiasa membangun sistem dari sisi frontend, backend REST API, hingga database. Pengalamannya mencakup Java 21 Spring Boot dengan MySQL, integrasi Midtrans sandbox, serta deployment ke VPS Ubuntu menggunakan Nginx.",
      proofNote:
        "Pada proyek Event Konser Backend, seluruh alur data admin, artis, event, wishlist, serta pengujian callback pembayaran via ngrok berhasil dijalankan hingga deployment VPS.",
      recommendedProjectId: "event-konser-backend",
      recommendedProjectLabel: "Event Konser Backend API",
      stackTags: ["Java 21", "Spring Boot 3.5.6", "MySQL", "Midtrans", "Nginx", "Next.js"],
    },
    {
      id: "mobile-supabase",
      label: "Mobile & BaaS",
      keywords: ["mobile", "flutter", "dart", "supabase", "rls", "postgresql", "postgres", "storage", "o-days", "odays", "chat", "firebase", "memories"],
      summaryTitle: "Mobile App & Supabase Architecture",
      summaryText:
        "Membangun aplikasi mobile lintas platform dengan Flutter dan Dart. Pada O-Days App, Dammar menghubungkan aplikasi ke Supabase untuk autentikasi, sistem pertemanan, posting, reaksi, komentar, chat, dan penyimpanan media.",
      proofNote:
        "Mengelola proyek Supabase odays-production dengan tabel relasional (users, posts, friendships, reactions, comments, chat_messages), storage bucket odays-media, dan Row Level Security (RLS).",
      recommendedProjectId: "o-days-app",
      recommendedProjectLabel: "O-Days Mobile Social App",
      stackTags: ["Flutter", "Dart", "Supabase", "PostgreSQL", "RLS", "Storage"],
    },
    {
      id: "leadership-pm",
      label: "Project Leadership",
      keywords: ["pm", "project manager", "manager", "lead", "leadership", "tim", "team", "diginesa", "kost", "kost finder", "github", "hima", "kominfo"],
      summaryTitle: "Project Management & Team Coordination",
      summaryText:
        "Sebagai Project Manager di Diginesa (Mei–November 2025), Dammar memimpin tim berisi 4–5 orang dalam pengembangan Kost Finder: mengoordinasikan progres, memeriksa repository, memantau bug, hingga mengawal deployment.",
      proofNote:
        "Juga berpengalaman mengelola konten website HIMA Teknik Informatika UNESA secara mandiri sebagai Staff Divisi Kominfo (2024–2025) serta familiar dengan GitHub, Jira, Trello, ClickUp, dan Monday.com.",
      recommendedProjectId: "kost-finder",
      recommendedProjectLabel: "Kost Finder Platform",
      stackTags: ["Team Lead (4–5)", "GitHub Review", "Bug Tracking", "Deployment"],
    },
    {
      id: "cloud-trainer",
      label: "Cloud & Trainer",
      keywords: ["aws", "cloud", "trainer", "master trainer", "sagasitas", "partyrock", "skill builder", "mengajar", "ajar", "hackathon", "stack", "itb", "unesa", "ipk"],
      summaryTitle: "Cloud Training & Technical Communication",
      summaryText:
        "Menjadi Master Trainer di Yayasan Sagasitas Indonesia untuk pelatihan online maupun offline di hadapan ratusan peserta — termasuk di Universitas Pancasila Jakarta, IPB, dan pelatihan guru di Yogyakarta.",
      proofNote:
        "Menyampaikan materi AWS Cloud Computing Fundamentals melalui AWS Skill Builder, mengenalkan Generative AI & AWS PartyRock, serta meraih Semifinalist STACK 2026 Hackathon (GDG on Campus ITB).",
      recommendedProjectId: "baraka-sumber-plastik",
      recommendedProjectLabel: "Baraka Sumber Plastik",
      stackTags: ["AWS Fundamentals", "AWS Skill Builder", "Docker", "Public Speaking"],
    },
    {
      id: "data-ml",
      label: "Data & Machine Learning",
      keywords: ["data", "ml", "machine learning", "python", "shap", "rfm", "k-means", "kmeans", "pca", "clustering", "insurance", "retail", "asuransi", "segmentasi"],
      summaryTitle: "Data Analysis & Machine Learning",
      summaryText:
        "Selain pengembangan perangkat lunak, Dammar mengeksplorasi data analysis, data mining, dan machine learning menggunakan Python — mulai dari segmentasi pelanggan retail hingga klasifikasi risiko asuransi.",
      proofNote:
        "Mengerjakan Insurance Risk Segmentation (klasifikasi risiko rendah/sedang/tinggi & interpretasi model dengan SHAP) serta Online Retail Customer Segmentation pada 1 juta+ baris data menggunakan RFM dan K-Means.",
      recommendedProjectId: "insurance-risk-ml",
      recommendedProjectLabel: "Insurance Risk & ML",
      stackTags: ["Python", "SHAP", "RFM Analysis", "K-Means", "PCA"],
    },
  ] as ProfileExplorerTopic[],
};
