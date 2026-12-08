import type { Metadata } from "next";
import { JetBrains_Mono, Jersey_25, Space_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin", "latin-ext"] });
const pixel = Jersey_25({ variable: "--font-pixel", weight: "400", subsets: ["latin", "latin-ext"] });
const mono = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://amrah-aliyev.vercel.app"),
  title: "Amrah Aliyev, backend developer in Baku",
  description:
    "Laravel and Node.js developer in Baku. Stores, CRMs and sites for Avon, DTX Hospital, Kendimiz and AFN Rent a Car.",
  openGraph: {
    title: "Amrah Aliyev, backend developer",
    description: "Laravel, Node.js and TypeScript. APIs, stores, CRMs and chat assistants.",
    type: "website",
    images: ["/shots/avonpartner.az.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${pixel.variable} ${mono.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
