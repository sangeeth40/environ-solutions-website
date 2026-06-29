import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Loader from "@/components/Loader";
import WhatsAppFab from "@/components/WhatsAppFab";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Environ Solutions — Engineering water. Sustaining tomorrow.",
  description:
    "Water treatment, wastewater management, RO plants, and pool systems. Engineered end-to-end for India's industries and communities.",
  metadataBase: new URL("https://www.environsolutions.in"),
  openGraph: {
    title: "Environ Solutions",
    description: "Engineering water. Sustaining tomorrow.",
    type: "website",
    locale: "en_IN",
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
};

// Inline init script: set [data-theme] before first paint to avoid FOUC.
const themeInit = `(function(){try{var s=localStorage.getItem('environ-theme');var t=s||(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="font-sans bg-abyss text-bone antialiased grain">
        <Loader />
        <Cursor />
        <SmoothScroll>
          <Nav />
          <main className="relative">{children}</main>
        </SmoothScroll>
        <WhatsAppFab />
      </body>
    </html>
  );
}
