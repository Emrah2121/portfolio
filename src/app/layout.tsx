import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Amrah Aliyev | Backend Developer — Laravel, Node.js & AI",
  description:
    "Backend developer in Baku building Laravel and Node.js back ends, REST APIs and production AI products like Vision Chat.",
  openGraph: {
    title: "Amrah Aliyev | Backend Developer",
    description: "Laravel · Node.js / TypeScript · AI. Reliable APIs and AI products, shipped to production.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
