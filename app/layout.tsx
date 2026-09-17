import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig, services } from "@/data/siteData";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "جلي وتلميع الرخام والبلاط في الرياض | مؤسسة النهضة",
    template: "%s | مؤسسة النهضة",
  },
  description:
    "مؤسسة النهضة لجلي الرخام تقدم خدمات جلي وتلميع الرخام والبلاط والسيراميك والبورسلان والحجر والسلالم والأرضيات في الرياض – حي السويدي. تواصل معنا عبر واتساب.",
  keywords: [
    "جلي الرخام في الرياض",
    "تلميع الرخام في الرياض",
    "جلي وتلميع البلاط في الرياض",
    "جلي الرخام حي السويدي",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "ar-SA": "/",
      "en-SA": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: siteConfig.siteUrl,
    siteName: siteConfig.nameAr,
    title: "جلي وتلميع الرخام والبلاط في الرياض | مؤسسة النهضة",
    description:
      "خدمات جلي وتلميع الرخام والبلاط والسيراميك والحجر والسلالم والأرضيات في الرياض – حي السويدي.",
    images: [{ url: "/images/hero-marble.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "جلي وتلميع الرخام والبلاط في الرياض | مؤسسة النهضة",
    description:
      "خدمات جلي وتلميع الرخام والبلاط والسيراميك والحجر والسلالم والأرضيات في الرياض – حي السويدي.",
    images: ["/images/hero-marble.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.nameAr,
    alternateName: siteConfig.nameEn,
    telephone: siteConfig.phoneIntl,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}/images/hero-marble.webp`,
    logo: `${siteConfig.siteUrl}/images/logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.cityAr,
      addressRegion: siteConfig.districtAr,
      addressCountry: "SA",
    },
    areaServed: {
      "@type": "City",
      name: siteConfig.cityAr,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "الخدمات",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.titleAr,
        },
      })),
    },
  };

  return (
    <html lang="ar" dir="rtl" className={`${ibmPlexArabic.variable} ${manrope.variable}`}>
      <body className="font-arabic antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
