import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://amrah-aliyev.vercel.app"),
  title: "Amrah Aliyev, backend developer in Baku",
  description:
    "Laravel and Node.js developer in Baku. Built Vision Chat, an AI assistant for Instagram and WhatsApp DMs, plus stores, CRMs and sites for Avon, DTX Hospital and others.",
  openGraph: {
    title: "Amrah Aliyev, backend developer",
    description: "Laravel, Node.js and TypeScript. Builder of Vision Chat.",
    type: "website",
    images: ["/shots/visionchat.online.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
