import type { Metadata } from "next";
import { Inter, Oswald, Bebas_Neue, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import { AttributionProvider } from "@/components/providers/attribution-provider";
import { MotionProvider } from "@/components/providers/motion-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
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
  icons: {
    icon: siteConfig.logos.darkOnLight,
    apple: siteConfig.logos.darkOnLight,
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
      email: siteConfig.salesEmail,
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
      className={`${inter.variable} ${oswald.variable} ${bebas.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href={siteConfig.heroImage}
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <MotionProvider>
          <AttributionProvider>{children}</AttributionProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
