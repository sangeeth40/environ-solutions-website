import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Environ Solutions — Engineering water. Sustaining tomorrow.",
  description:
    "Water treatment, wastewater management, RO plants and pool systems engineered for industry and community. Pan-India service since 2010, headquartered in Kochi, Kerala.",
  metadataBase: new URL("https://www.environsolutions.in"),
  openGraph: {
    title: "Environ Solutions",
    description:
      "Engineering water. Sustaining tomorrow. Treatment, RO, ETP/STP, pool systems — Pan-India since 2010.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans bg-bone text-ink antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
