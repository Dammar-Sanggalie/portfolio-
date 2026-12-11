import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dammar Sanggalie | Full-Stack & Mobile Developer",
  description:
    "Portfolio of Dammar Sanggalie — Full-Stack Developer, Mobile Developer, and AWS Master Trainer based in Surabaya, Indonesia. Specializing in Spring Boot, Flutter, Next.js, and Cloud Computing.",
  keywords: [
    "Dammar Sanggalie",
    "Full-Stack Developer",
    "Flutter Developer",
    "Spring Boot Developer",
    "Surabaya Developer",
    "UNESA",
    "Cloud Computing",
    "AWS Master Trainer",
  ],
  authors: [{ name: "Dammar Sanggalie" }],
  creator: "Dammar Sanggalie",
  openGraph: {
    title: "Dammar Sanggalie | Full-Stack & Mobile Developer",
    description:
      "Full-Stack Developer | Web & Mobile Development | Backend Engineering | Cloud Computing. Informatics Engineering at Universitas Negeri Surabaya (GPA 3.95).",
    url: "https://dammarsanggalie.dev",
    siteName: "Dammar Sanggalie Portfolio",
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-olive-900 text-party-cream antialiased selection:bg-party-lime selection:text-olive-950">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
