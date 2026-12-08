import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Jersey_25, Space_Grotesk } from "next/font/google";
import "./globals.css";

const body = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600", "700"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"] });
const pixel = Jersey_25({ variable: "--font-jersey", weight: "400", subsets: ["latin", "latin-ext"] });
const tag = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://amrah-aliyev.vercel.app"),
  title: "Amrah Aliyev — Backend Developer",
  description:
    "Laravel and Node.js developer in Baku. Stores, CRMs and sites for Avon, DTX Hospital, Kendimiz and AFN Rent a Car.",
  openGraph: {
    title: "Amrah Aliyev, backend developer",
    description: "Laravel, Node.js and TypeScript. APIs, stores, CRMs and chat assistants.",
    type: "website",
    images: ["/shots/avonpartner.az.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#FFF4C2" };

const BOOT = `document.documentElement.classList.add("js");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("js-anim")`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${mono.variable} ${pixel.variable} ${tag.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body className="is-booting" suppressHydrationWarning>{children}</body>
    </html>
  );
}
