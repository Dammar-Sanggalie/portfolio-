export interface Project {
  id: string;
  title: string;
  category: "Backend" | "Mobile" | "Full-Stack" | "Machine Learning" | "Management" | "Web" | "IoT" | "Publication";
  subtitle: string;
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
    bio: "Informatics Engineering student at UNESA (GPA 3.95) focused on web and mobile application development, REST API backend architecture, database management, and cloud technologies. Experienced as a Master Trainer at Yayasan Sagasitas Indonesia and Project Manager at Diginesa.",
    location: "Surabaya, Indonesia",
    statusText: "Full-Stack & Mobile Developer · Cloud Computing",
    email: "dammarsanggalie@gmail.com",
    linkedin: "https://www.linkedin.com/in/dammar-sanggalie-67a452281/",
    github: "https://github.com/Dammar-Sanggalie",
    cvUrl: "/CV_Dammar_Sanggalie.pdf",
    stats: [
      { label: "GPA", value: "3.95", note: "Semester 5 · UNESA", accent: "lime" as const },
      { label: "Training Reach", value: "1000s", note: "AWS Cloud & GenAI", accent: "lavender" as const },
      { label: "Projects Built", value: "11", note: "Backend, Mobile, IoT & ML", accent: "cream" as const },
      { label: "Hackathon", value: "Semifinalist", note: "STACK 2026 · ITB", accent: "sky" as const },
    ],
  },

  education: {
    institution: "Universitas Negeri Surabaya (UNESA)",
    faculty: "Faculty of Engineering",
    major: "B.Eng. in Informatics Engineering",
    period: "2024 – Present",
    gpa: "3.95 / 4.00",
    semester: "Semester 5",
    description:
      "Focused on Software Engineering, Database Systems Architecture, Cloud Computing, and Data Analysis.",
  },

  projects: [
    {
      id: "event-konser-backend",
      title: "Event Konser Project",
      category: "Backend",
      subtitle: "Ticketing REST API & Midtrans Payment Integration",
      featured: true,
      accentColor: "lime",
      shortDescription:
        "RESTful backend system for concert event management built with Java 21 Spring Boot and MySQL, featuring Midtrans sandbox integration and Ubuntu VPS deployment.",
      fullDescription:
        "Backend architecture built with Java 21 and Spring Boot 3.5.6 backed by a MySQL database (db_event_konser). Handles admin, artist, event, and wishlist data management, alongside Midtrans sandbox payment integration, local webhook callback testing via ngrok, and production deployment on an Ubuntu VPS behind Nginx.",
      technologies: ["Java 21", "Spring Boot 3.5.6", "MySQL", "Midtrans Sandbox", "Nginx", "VPS Ubuntu", "REST API", "ngrok"],
      keyFeatures: [
        "Admin, artist, event, and user wishlist data management",
        "Midtrans sandbox payment integration for ticket checkout flows",
        "Local payment webhook callback testing via ngrok tunneling",
        "Backend deployment on Ubuntu VPS configured with Nginx",
      ],
      technicalHighlights: [
        "Structured relational MySQL database (db_event_konser)",
        "Java 21 runtime with Spring Boot 3.5.6 REST API",
        "Nginx reverse proxy configuration on Ubuntu VPS",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/Event-Konser-Project",
      metricsOrScope: "Deployed · VPS Ubuntu + Nginx",
    },
    {
      id: "o-days-app",
      title: "O-Days Mobile Social App",
      category: "Mobile",
      subtitle: "Flutter Social Platform with Supabase & Realtime Chat",
      featured: true,
      accentColor: "lavender",
      shortDescription:
        "Cross-platform mobile application built with Flutter and Dart on top of Supabase for authentication, content posting, social interactions, media storage, and chat.",
      fullDescription:
        "Flutter mobile application powered by Supabase (odays-production) for PostgreSQL persistence and media storage. Includes user authentication, friendships, post publishing, reactions, comments, direct messaging, and Row Level Security (RLS) policies.",
      technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Supabase Storage", "Row Level Security (RLS)"],
      keyFeatures: [
        "User authentication and registration via Supabase Auth",
        "Friendships, content posting, reactions, and comments",
        "Direct chat messaging between users",
        "Media uploads stored in the 'odays-media' Supabase Storage bucket",
      ],
      technicalHighlights: [
        "Supabase project: odays-production",
        "Relational tables: users, posts, friendships, reactions, comments, chat_messages",
        "Granular Row Level Security (RLS) configuration in Supabase PostgreSQL",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/o-days-releases",
      metricsOrScope: "In Use · ~10 Active Users",
    },
    {
      id: "kost-finder",
      title: "Kost Finder Platform",
      category: "Management",
      subtitle: "Project Management & Delivery — Diginesa",
      featured: true,
      accentColor: "cream",
      shortDescription:
        "Led a 4–5 member team at Diginesa to build a Flutter-based boarding house search platform, overseeing development coordination through deployment.",
      fullDescription:
        "Served as Project Manager at Diginesa (May – November 2025), leading a 4–5 member team to develop the Kost Finder platform using Flutter and Dart. Managed sprint progress, reviewed repository commits and team implementations, tracked bugs, and oversaw final deployment.",
      technologies: ["Flutter", "Dart", "Project Management", "GitHub", "Team Leadership", "QA & Bug Tracking", "Deployment"],
      keyFeatures: [
        "Coordinated development of a Flutter-based boarding house search application",
        "Reviewed GitHub repositories and implementation quality across team members",
        "Tracked bugs and verified feature alignment with project requirements",
        "Guided the release pipeline through live deployment",
      ],
      technicalHighlights: [
        "Led a 4–5 person team with daily coordination via GitHub and WhatsApp",
        "Flutter/Dart mobile stack with pre-release implementation quality reviews",
      ],
      metricsOrScope: "Diginesa · Team of 4–5",
    },
    {
      id: "baraka-sumber-plastik",
      title: "Baraka Sumber Plastik",
      category: "Web",
      subtitle: "Commercial Company Profile Website",
      featured: false,
      accentColor: "sky",
      shortDescription:
        "Commercial company profile website built for plastic product distributor Baraka Sumber Plastik to support real business needs.",
      fullDescription:
        "Commercial website project delivered for plastic product distributor Baraka Sumber Plastik, designed to establish a professional digital presence and present core business information clearly.",
      technologies: ["Web Development", "Responsive UI", "Company Website"],
      keyFeatures: [
        "Company profile and plastic distribution product overview",
        "Clean, responsive web interface accessible to prospective business partners",
        "Completed real-world commercial client deliverable",
      ],
      technicalHighlights: [
        "Production deliverable tailored for a commercial plastic distribution business",
      ],
      metricsOrScope: "Completed · Client Project",
    },
    {
      id: "insurance-risk-ml",
      title: "Insurance Risk Segmentation & ML",
      category: "Machine Learning",
      subtitle: "Risk Classification & Model Interpretation with SHAP",
      featured: true,
      accentColor: "lavender",
      shortDescription:
        "Exploratory analysis and classification of insurance risk tiers (low, medium, high) paired with model interpretability using SHAP.",
      fullDescription:
        "Data analysis and machine learning project utilizing age, sex, BMI, smoking status, region, and insurance charges. Focused on risk tier classification, pricing analysis, PCA and K-Means exploration, and feature attribution with SHAP.",
      technologies: ["Python", "Machine Learning", "SHAP", "PCA", "K-Means"],
      keyFeatures: [
        "Insurance risk tier classification: low, medium, and high",
        "Feature importance and risk driver interpretation using SHAP",
        "Customer segmentation with PCA and K-Means alongside pricing insights",
      ],
      technicalHighlights: [
        "Multi-variable demographic and health correlation analysis against insurance charges",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/insurance-risk-segmentation",
      metricsOrScope: "Data Science · SHAP + ML",
    },
    {
      id: "online-retail-segmentation",
      title: "Online Retail Customer Segmentation",
      category: "Machine Learning",
      subtitle: "1M+ Row RFM Analysis & K-Means Clustering",
      featured: false,
      accentColor: "lime",
      shortDescription:
        "Customer behavior segmentation on a 1M+ row online retail transaction dataset using RFM analysis and K-Means clustering.",
      fullDescription:
        "Data mining project grouping customers into distinct behavioral segments (high-spenders, promo hunters, and regular buyers) using RFM Analysis and K-Means Clustering to inform more efficient promotional strategies.",
      technologies: ["Python", "RFM Analysis", "K-Means Clustering", "Data Mining"],
      keyFeatures: [
        "RFM (Recency, Frequency, Monetary) scoring on large-scale transaction data",
        "K-Means clustering to segment high-spenders, promo hunters, and regular customers",
        "Actionable insights aimed at reducing inefficient promotional spend",
      ],
      technicalHighlights: [
        "Processed an Online Retail transaction dataset exceeding 1,000,000 rows",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/online-retail-customer-segmentation",
      metricsOrScope: "1M+ Rows · RFM + K-Means",
    },
    {
      id: "smart-flood-system",
      title: "Smart Flood Detection System",
      category: "IoT",
      subtitle: "ESP32 Water-Level Monitoring with Realtime Web Dashboard",
      featured: true,
      accentColor: "sky",
      shortDescription:
        "Real-time ESP32 water-level monitoring system using an HC-SR04 ultrasonic sensor and an interactive web dashboard with 3D tank visualization and historical charts.",
      fullDescription:
        "Smart Flood Detection System measures water levels via an HC-SR04 ultrasonic sensor mounted above a tank, streaming readings through ESP32 → MQTT Broker → Go backend → Next.js frontend. The backend exposes REST endpoints and Server-Sent Events (SSE) for real-time updates, persists readings in SQLite, and computes tank volume and capacity metrics.",
      technologies: [
        "ESP32 DevKit-C V4",
        "HC-SR04",
        "MQTT",
        "Go 1.21",
        "SQLite",
        "Server-Sent Events",
        "Next.js 14",
        "React Three Fiber",
        "Recharts",
      ],
      keyFeatures: [
        "Water-level telemetry from HC-SR04 ultrasonic sensor via ESP32",
        "Continuous MQTT data pipeline from hardware device to Go backend",
        "Real-time browser dashboard powered by Server-Sent Events (SSE)",
        "3D tank visualization with React Three Fiber and historical charts via Recharts",
        "Stale-data indicator and live device connectivity status",
      ],
      technicalHighlights: [
        "Layered pipeline: ESP32 → MQTT → Go backend → Next.js frontend",
        "SQLite persistence with paginated historical telemetry endpoints",
        "Isolated volume and capacity calculation module covered by unit tests",
        "REST endpoints for health checks, status, tank configuration, and SSE streaming",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/smart-flood-system",
      metricsOrScope: "IoT · ESP32 + Go + Next.js",
    },
    {
      id: "unesa-marketplace",
      title: "Unesa Marketplace",
      category: "Mobile",
      subtitle: "Campus Marketplace App — Mini Hackathon Project",
      featured: true,
      accentColor: "lavender",
      shortDescription:
        "Cross-platform campus marketplace application built with Flutter and Supabase as a Mini Hackathon project.",
      fullDescription:
        "Campus marketplace application for the UNESA community built with Flutter and Supabase, enabling student-to-student buying and selling across Android, iOS, web, and desktop from a single codebase.",
      technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Multi-platform"],
      keyFeatures: [
        "Product catalog tailored for the campus community",
        "Supabase backend for product listings and user data",
        "Single Flutter codebase targeting Android, iOS, web, and desktop",
        "Built during a Mini Hackathon sprint",
      ],
      technicalHighlights: [
        "Flutter integration with managed Supabase backend services",
        "Multi-platform project structure (android, ios, web, windows, linux, macos)",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/Unesa-Marketplace",
      liveUrl: "https://dammar-sanggalie.github.io/Unesa-Marketplace/",
      metricsOrScope: "Mini Hackathon · Flutter + Supabase",
    },
    {
      id: "mi-libro",
      title: "Mi Libro",
      category: "Mobile",
      subtitle: "Digital Library App with BLoC & Big Book API",
      featured: false,
      accentColor: "cream",
      shortDescription:
        "Flutter digital library application consuming the Big Book API, structured with BLoC (Cubit) and the Repository Pattern.",
      fullDescription:
        "Mi Libro is a Flutter digital library app that fetches book catalog data from the Big Book API using Dio. Structured around BLoC (Cubit) and the Repository Pattern, featuring a SplashScreen → LoginScreen → HomeScreen flow and local persistence for favorites and ratings via SharedPreferences.",
      technologies: [
        "Flutter",
        "Dart",
        "BLoC / Cubit",
        "Repository Pattern",
        "Dio",
        "Big Book API",
        "SharedPreferences",
      ],
      keyFeatures: [
        "Book discovery powered by the Big Book API search-books endpoint",
        "BLoC (Cubit) state management with BookLibraryCubit and BookSearchCubit",
        "Local favorites and book rating persistence via SharedPreferences",
        "Authentication flow: SplashScreen → LoginScreen → HomeScreen",
      ],
      technicalHighlights: [
        "Clean separation of concerns across ApiBookRepository, Cubit, and UI layers",
        "REST API integration with Dio HTTP client",
        "Organized project layout including tests, web build output, and Firebase config",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/Mi_Libro",
      metricsOrScope: "Prototype · Flutter + Big Book API",
    },
    {
      id: "life-expectancy-analysis",
      title: "Life Expectancy Delta Analysis",
      category: "Machine Learning",
      subtitle: "Year-over-Year Health, Education & Economic Indicators",
      featured: false,
      accentColor: "lime",
      shortDescription:
        "End-to-end analysis of year-over-year life expectancy shifts using health, education, and economic indicators with a focus on interpretable modeling.",
      fullDescription:
        "End-to-end data analysis project measuring year-over-year changes in life expectancy across countries using health, education, and economic indicators, emphasizing interpretable modeling and policy-oriented insights.",
      technologies: [
        "Python",
        "Data Analysis",
        "Interpretable Modeling",
        "Feature Analysis",
        "Policy Insight",
      ],
      keyFeatures: [
        "Year-over-year life expectancy delta calculation across countries",
        "Correlation analysis across health, education, and economic metrics",
        "Interpretable modeling to surface key driving factors",
        "Policy insights derived from model findings",
      ],
      technicalHighlights: [
        "End-to-end analytical pipeline from data cleaning to model interpretation",
        "Interpretable modeling approach for transparent, verifiable findings",
      ],
      githubUrl: "https://github.com/Dammar-Sanggalie/life-expectancy-delta-analysis",
      metricsOrScope: "Data Science · Interpretable ML",
    },
    {
      id: "queue-structure-jasic",
      title: "Queue Structure Analysis in CPU Scheduling",
      category: "Publication",
      subtitle:
        "Peer-Reviewed Journal Article — JASIC Vol. 1 No. 01 (2025)",
      featured: false,
      accentColor: "lavender",
      shortDescription:
        "Peer-reviewed journal publication analyzing queue data structure performance (deque vs. list) in a Python FCFS CPU scheduling simulation.",
      fullDescription:
        "Peer-reviewed article published in the Journal of Advanced Systems Intelligence and Cybersecurity (JASIC) Vol. 1 No. 01 (2025), Universitas Negeri Surabaya. Simulates First-Come-First-Serve (FCFS) CPU scheduling to measure waiting time, completion time, CPU utilization, throughput, and convoy effects. Benchmarks across 1,000 iterations with 10 processes showed deque (O(1) append/popleft) performed 6.22x faster than list (O(n) pop(0)), implemented using modular OOP in Python.",
      technologies: [
        "Python",
        "Data Structures",
        "CPU Scheduling",
        "FCFS Algorithm",
        "Performance Analysis",
        "OOP",
      ],
      keyFeatures: [
        "Performance benchmark comparing deque vs. list in FCFS scheduling",
        "Measured waiting time, completion time, CPU utilization, and throughput",
        "Identified convoy effect limitations in FCFS scheduling",
        "Modular object-oriented simulation implemented in Python",
      ],
      technicalHighlights: [
        "Deque benchmarked 6.22x faster than list over 1,000 iterations / 10 processes",
        "Time complexity evaluation comparing O(1) vs. O(n) queue operations",
      ],
      liveUrl:
        "https://journal.unesa.ac.id/index.php/jasic/article/view/44455",
      metricsOrScope: "JASIC 2025 · Peer-Reviewed",
    },
  ] as Project[],

  experiences: [
    {
      id: "sagasitas",
      role: "Master Trainer",
      organization: "Yayasan Sagasitas Indonesia",
      period: "Aug 2026 – Present",
      location: "Surabaya, Jakarta, Bogor, Yogyakarta & Online",
      type: "Professional",
      accentColor: "lime",
      highlights: [
        "Delivered online and offline technology training sessions to hundreds of university students and school teachers.",
        "Taught AWS Cloud Computing Fundamentals via AWS Skill Builder, including campus sessions at UNESA and MNC University.",
        "Introduced Generative AI and AWS PartyRock during university workshops and educator training programs.",
        "Conducted training sessions in Surabaya, Universitas Pancasila Jakarta, IPB, and Yogyakarta alongside fellow trainers and foundation leadership.",
      ],
    },
    {
      id: "diginesa",
      role: "Project Manager",
      organization: "Diginesa",
      period: "May 2025 – Nov 25, 2025",
      location: "Surabaya, Indonesia",
      type: "Leadership",
      accentColor: "cream",
      highlights: [
        "Led a 4–5 member team in building the Kost Finder boarding house search platform.",
        "Managed team coordination through GitHub and regular check-ins while tracking daily progress.",
        "Reviewed repositories, verified team implementations, tracked bugs, and validated feature requirements.",
        "Oversaw end-to-end project delivery through production deployment.",
      ],
    },
    {
      id: "hima-ti",
      role: "Staff, Kominfo Division",
      organization: "HIMA Teknik Informatika UNESA",
      period: "2024 – 2025",
      location: "Surabaya, Indonesia",
      type: "Organization",
      accentColor: "lavender",
      highlights: [
        "Independently managed content updates for the official organization website.",
        "Published event news and posted academic announcements for Informatics Engineering students.",
        "Documented and published division activities and public information.",
      ],
    },
  ] as Experience[],

  achievements: [
    {
      title: "Semifinalist — STACK 2026 Hackathon",
      organizer: "GDG on Campus Institut Teknologi Bandung (ITB)",
      team: "Team of 4",
      year: "2026",
      summary:
        "Proposed a cross-disciplinary university competition teammate-matching platform based on technical skills, competition needs, and academic backgrounds.",
      problemSolved:
        "Addressing the challenge students face when looking for compatible cross-major teammates for competitions.",
    },
    {
      title: "Master Trainer — AWS Cloud & GenAI Workshops",
      organizer: "Yayasan Sagasitas Indonesia",
      team: "Trainer Team",
      year: "2026",
      summary:
        "Delivered AWS Cloud Computing Fundamentals, AWS Skill Builder, and AWS PartyRock workshops to hundreds of university students and teachers across multiple cities.",
      problemSolved:
        "Helping students and educators adopt cloud computing and generative AI tools in practical academic settings.",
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
      keywords: ["backend", "fullstack", "full-stack", "java", "spring", "spring boot", "api", "rest", "mysql", "midtrans", "nginx", "vps", "ubuntu", "ngrok", "konser", "tiket", "event konser", "next.js", "nextjs", "typescript", "javascript", "php", "frontend", "payment", "pembayaran"],
      summaryTitle: "Backend & Full-Stack Engineering",
      summaryText:
        "Membangun sistem dari frontend, REST API, hingga basis data relasional. Pengalaman mencakup Java 21 Spring Boot dengan MySQL, integrasi pembayaran Midtrans, serta deployment ke VPS Ubuntu di belakang Nginx.",
      proofNote:
        "Pada Event Konser Project, alur admin, artis, event, dan wishlist beserta pengujian callback pembayaran lewat ngrok dijalankan hingga deployment ke VPS Ubuntu.",
      recommendedProjectId: "event-konser-backend",
      recommendedProjectLabel: "Event Konser Project",
      stackTags: ["Java 21", "Spring Boot 3.5.6", "MySQL", "Midtrans", "Nginx", "Next.js"],
    },
    {
      id: "mobile-supabase",
      label: "Mobile & BaaS",
      keywords: ["mobile", "flutter", "dart", "supabase", "rls", "postgresql", "postgres", "storage", "o-days", "odays", "chat", "firebase", "uniapp", "marketplace", "unesa marketplace", "mi libro", "libro", "bloc", "cubit", "dio", "big book", "perpustakaan", "library", "sharedpreferences", "cross-platform", "multiplatform", "hackathon", "mini hackathon"],
      summaryTitle: "Mobile App & Backend-as-a-Service",
      summaryText:
        "Membangun aplikasi mobile lintas platform dengan Flutter dan Dart — mulai dari arsitektur BLoC/Cubit, repository pattern, konsumsi REST API, hingga integrasi Supabase sebagai backend terkelola.",
      proofNote:
        "Pada O-Days App, autentikasi, pertemanan, posting, reaksi, komentar, chat, dan penyimpanan media ditangani Supabase lengkap dengan Row Level Security. Unesa Marketplace (Mini Hackathon) memakai Flutter + Supabase untuk satu basis kode Android, iOS, web, dan desktop; Mi Libro memakai BLoC/Cubit, Dio, dan Big Book API.",
      recommendedProjectId: "o-days-app",
      recommendedProjectLabel: "O-Days Mobile Social App",
      stackTags: ["Flutter", "Dart", "Supabase", "BLoC/Cubit", "PostgreSQL", "RLS"],
    },
    {
      id: "leadership-pm",
      label: "Project Leadership",
      keywords: ["pm", "project manager", "manager", "lead", "leadership", "tim", "team", "diginesa", "kost", "kost finder", "github", "hima", "kominfo", "kepemimpinan", "koordinasi", "review", "bug", "deployment", "rilis"],
      summaryTitle: "Project Management & Team Coordination",
      summaryText:
        "Memimpin tim pengembangan produk: mengatur prioritas, meninjau repository, memverifikasi kesesuaian fitur, dan mengawal rilis hingga deployment.",
      proofNote:
        "Sebagai Project Manager di Diginesa (Mei–November 2025), memimpin tim 4–5 orang membangun Kost Finder berbasis Flutter — dari koordinasi progres harian hingga deployment. Sebelumnya mengelola konten website HIMA Teknik Informatika UNESA sebagai Staff Kominfo (2024–2025).",
      recommendedProjectId: "kost-finder",
      recommendedProjectLabel: "Kost Finder Platform",
      stackTags: ["Team Lead (4–5)", "Flutter", "GitHub Review", "Bug Tracking", "Deployment"],
    },
    {
      id: "cloud-trainer",
      label: "Cloud & Trainer",
      keywords: ["aws", "cloud", "trainer", "master trainer", "sagasitas", "partyrock", "skill builder", "mengajar", "ajar", "pelatihan", "training", "hackathon", "stack", "itb", "unesa", "ipk", "mnc", "mnc university", "pancasila", "ipb", "yogyakarta", "surabaya", "genai", "generative ai", "workshop", "public speaking"],
      summaryTitle: "Cloud Training & Technical Communication",
      summaryText:
        "Menjadi Master Trainer di Yayasan Sagasitas Indonesia: mengajar AWS Cloud Computing Fundamentals dan Generative AI secara online maupun offline kepada ratusan peserta mahasiswa dan guru.",
      proofNote:
        "Sesi pelatihan berlangsung di kampus UNESA dan MNC University, Universitas Pancasila Jakarta, IPB, serta pelatihan guru di Yogyakarta — memakai AWS Skill Builder dan AWS PartyRock. Meraih Semifinalist STACK 2026 Hackathon (GDG on Campus ITB).",
      recommendedProjectId: "baraka-sumber-plastik",
      recommendedProjectLabel: "Baraka Sumber Plastik",
      stackTags: ["AWS Fundamentals", "AWS Skill Builder", "PartyRock", "Public Speaking"],
    },
    {
      id: "data-ml",
      label: "Data & Machine Learning",
      keywords: ["data", "ml", "machine learning", "python", "shap", "rfm", "k-means", "kmeans", "pca", "clustering", "insurance", "retail", "asuransi", "segmentasi", "life expectancy", "harapan hidup", "analisis data", "data mining", "interpretable", "pandas", "jupyter"],
      summaryTitle: "Data Analysis & Machine Learning",
      summaryText:
        "Mengerjakan analisis data dan machine learning dengan Python — dari segmentasi pelanggan berskala jutaan baris hingga klasifikasi risiko dan pemodelan yang interpretatif.",
      proofNote:
        "Insurance Risk Segmentation (klasifikasi risiko rendah/sedang/tinggi dengan interpretasi SHAP), Online Retail Customer Segmentation pada 1 juta+ baris memakai RFM & K-Means, serta Life Expectancy Delta Analysis untuk indikator kesehatan, pendidikan, dan ekonomi.",
      recommendedProjectId: "insurance-risk-ml",
      recommendedProjectLabel: "Insurance Risk & ML",
      stackTags: ["Python", "SHAP", "RFM Analysis", "K-Means", "PCA"],
    },
    {
      id: "iot-embedded",
      label: "IoT & Embedded",
      keywords: ["iot", "esp32", "sensor", "hc-sr04", "mqtt", "embedded", "mikrokontroler", "microcontroller", "realtime", "real-time", "sse", "server-sent events", "sistem monitoring", "monitoring", "ketinggian air", "flood", "banjir", "dashboard", "three.js", "react three fiber", "r3f", "recharts", "golang", "go 1.21", "sqlite", "smart flood", "smart-flood"],
      summaryTitle: "IoT Monitoring & Embedded Systems",
      summaryText:
        "Membangun sistem monitoring end-to-end yang menghubungkan perangkat keras ke dashboard web: pembacaan sensor ESP32, transport data MQTT, backend Go, hingga visualisasi real-time di browser.",
      proofNote:
        "Pada Smart Flood Detection System, data ketinggian air dari sensor ultrasonik HC-SR04 dialirkan melalui ESP32 → MQTT Broker → backend Go 1.21 → Next.js 14, ditampilkan lewat Server-Sent Events dengan visualisasi tangki 3D dan grafik historis.",
      recommendedProjectId: "smart-flood-system",
      recommendedProjectLabel: "Smart Flood Detection System",
      stackTags: ["ESP32", "HC-SR04", "MQTT", "Go 1.21", "SQLite", "Next.js", "React Three Fiber"],
    },
    {
      id: "publication-research",
      label: "Publication & Research",
      keywords: ["jurnal", "journal", "publikasi", "publication", "riset", "research", "paper", "artikel", "jasic", "peer-reviewed", "peer review", "queue", "antrian", "cpu scheduling", "penjadwalan cpu", "fcfs", "fifo", "deque", "linked list", "struktur data", "data structure", "operating system", "sistem operasi", "algoritma", "kompleksitas", "o(1)", "o(n)", "throughput", "waiting time", "convoy effect", "oop", "object oriented"],
      summaryTitle: "Academic Publication & Research",
      summaryText:
        "Menulis dan menerbitkan riset terapan yang menghubungkan teori ilmu komputer dengan pengukuran performa nyata, menggunakan pendekatan eksperimental yang terukur dan tetap dapat direproduksi.",
      proofNote:
        "Artikel peer-review di Journal of Advanced Systems Intelligence and Cybersecurity (JASIC) Vol. 1 No. 01 (2025): analisis performa struktur data queue pada simulasi penjadwalan CPU FCFS dengan Python. Hasilnya deque 6,22× lebih cepat dibanding list pada 1000 iterasi dengan 10 proses.",
      recommendedProjectId: "queue-structure-jasic",
      recommendedProjectLabel: "Queue Structure Analysis (JASIC 2025)",
      stackTags: ["Python", "Data Structures", "CPU Scheduling", "FCFS", "Performance Analysis", "OOP"],
    },
  ] as ProfileExplorerTopic[],
};
