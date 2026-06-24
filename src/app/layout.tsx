import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import { AttributionProvider } from "@/components/providers/attribution-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: siteConfig.canonicalUrl,
    siteName: siteConfig.channelName,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.channelName} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: siteConfig.channelName,
      url: siteConfig.canonicalUrl,
      description: siteConfig.seo.description,
      inLanguage: "es",
    },
    {
      "@type": "Organization",
      name: siteConfig.channelName,
      url: siteConfig.canonicalUrl,
      description: siteConfig.tagline,
      email: siteConfig.contactEmail,
    },
    {
      "@type": "SoftwareApplication",
      name: siteConfig.productName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Solución online para cotizar y fabricar ventanas y puertas de PVC y aluminio.",
      offers: {
        "@type": "Offer",
        description:
          "Planes mensuales adaptados a las marcas y series utilizadas por la empresa.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <AttributionProvider>{children}</AttributionProvider>
      </body>
    </html>
  );
}
