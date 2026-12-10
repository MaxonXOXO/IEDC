import type { Metadata, Viewport } from "next";
import { Archivo, Azeret_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const azeret = Azeret_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-azeret",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iedcsaintgits.in"),
  title: "IEDC@SAINTGITS — Innovation and Entrepreneurship Development Centre",
  description:
    "The official home of IEDC@SAINTGITS at Saintgits College of Engineering, Kottayam. A Kerala Startup Mission initiative for student innovators: the Big Idea Portal, 3D printing, events, mentors and incubated startups.",
  keywords: [
    "IEDC",
    "Saintgits",
    "Kerala Startup Mission",
    "innovation",
    "entrepreneurship",
    "3D printing",
    "Kottayam",
    "student startups",
  ],
  openGraph: {
    title: "IEDC@SAINTGITS",
    description:
      "Innovation ignited, entrepreneurship empowered. The public record of student invention at Saintgits College of Engineering.",
    url: "https://iedcsaintgits.in",
    siteName: "IEDC@SAINTGITS",
    images: [{ url: "/images/record/1.webp", width: 2000, height: 1333 }],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2ecdf",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${azeret.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
