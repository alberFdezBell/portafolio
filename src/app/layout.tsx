import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#090d16",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alberto Fernández Bellido",
    template: "%s | Alberto Fernández Bellido",
  },
  description:
    "Portafolio de Alberto Fernández Bellido. Desarrollador web junior en formación (DAW) con base en sistemas, redes y despliegue (SMR).",
  keywords: [
    "Alberto Fernández Bellido",
    "Desarrollador Web Junior",
    "DAW",
    "SMR",
    "Next.js",
    "TypeScript",
    "Docker",
    "Sistemas y Redes",
    "Portafolio Desarrollador",
  ],
  authors: [{ name: "Alberto Fernández Bellido", url: siteUrl }],
  creator: "Alberto Fernández Bellido",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/afb-icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/afb-icon.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    title: "Alberto Fernández Bellido",
    description:
      "Desarrollador web junior en formación (DAW) con base en sistemas, redes y despliegue (SMR). Trayectoria, formación y proyectos.",
    siteName: "Alberto Fernández Bellido",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "AFB — Alberto Fernández Bellido",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alberto Fernández Bellido",
    description:
      "Desarrollador web junior en formación (DAW) con base en sistemas, redes y despliegue (SMR).",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <head>
        <link
          rel="preload"
          href="/fonts/TwemojiCountryFlags.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans bg-[#090d16] text-slate-100 antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-emerald-500 text-black font-mono text-xs rounded-lg"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
