import type { Metadata, Viewport } from "next";
import { Archivo, Marcellus_SC, Public_Sans } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { TopBar } from "@/components/layout/TopBar";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

const marcellus = Marcellus_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

const defaultTitle = "Gray Heating and Air LLC | HVAC Services in New Albany, MS";
const defaultDescription =
  "Need heating or air conditioning service in New Albany, MS? Contact Gray Heating and Air LLC for professional HVAC repair, installation, and heating and cooling solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Gray Heating and Air LLC",
  },
  description: defaultDescription,
  applicationName: site.name,
  keywords: [
    "HVAC New Albany MS",
    "Heating and Air New Albany MS",
    "AC Repair New Albany Mississippi",
    "Air Conditioning Repair New Albany",
    "Furnace Repair New Albany MS",
    "HVAC Installation New Albany MS",
    "Heating Repair Near New Albany MS",
    "Residential HVAC Services New Albany",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  formatDetection: { telephone: true, address: true },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-US"
      className={`${archivo.variable} ${publicSans.variable} ${marcellus.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <JsonLd data={localBusinessSchema()} />
      </body>
    </html>
  );
}
