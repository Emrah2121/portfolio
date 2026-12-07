import type { Metadata } from "next";
import { JetBrains_Mono, Work_Sans } from "next/font/google";
import "./globals.css";

const work = Work_Sans({ variable: "--font-work", subsets: ["latin", "latin-ext"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

const THEME_SCRIPT = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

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
    <html lang="en" suppressHydrationWarning className={`${work.variable} ${mono.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
