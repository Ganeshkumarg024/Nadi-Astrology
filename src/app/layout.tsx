import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import { FAQ_DATA, CLIENT_DATA } from "../data/translations";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";

export const metadata: Metadata = {
  metadataBase: new URL("https://vaitheeswarankoilnadijothidam.com"),
  title: "Sri Agathiya Maha Siva Nadi Jothida Nilayam | Vaitheeswarankoil Nadi Astrology",
  description:
    "Authentic Agathiya Maha Siva Nadi Jothidam in Vaitheeswarankoil by Chief Astrologer Sri Ganesh Raja. 3D ancient palm leaf (Olai Chuvadi) predictions, 12 Kandams, past karma remedies (Shanthi Kandam), and worldwide online reading via thumbprint. Call +91 96776 22205.",
  keywords: [
    "Vaitheeswarankoil Nadi Jothidam",
    "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
    "Sri Ganesh Raja Nadi Jothidar",
    "Authentic Nadi Astrology Vaitheeswarankoil",
    "North Madavilagam Vaitheeswarankoil",
    "12 Kandams Olai Chuvadi",
    "Shanthi Kandam Pariharam",
    "Best Nadi Astrologer in Vaitheeswarankoil",
    "Online Nadi Josiyam",
  ],
  authors: [{ name: "Sri Ganesh Raja (Chief Nadi Astrologer)" }],
  creator: "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  publisher: "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  openGraph: {
    title: "Sri Agathiya Maha Siva Nadi Jothida Nilayam - Vaitheeswarankoil",
    description:
      "Consult Chief Astrologer Sri Ganesh Raja at North Madavilagam, Vaitheeswarankoil. Genuine ancestral palm-leaf readings & online thumbprint consultations.",
    url: "https://vaitheeswarankoilnadijothidam.com",
    siteName: "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
    images: [
      {
        url: "/images/chief-astrologer-ganesh-raja.jpg",
        width: 1200,
        height: 630,
        alt: "Chief Astrologer Sri Ganesh Raja reading palm-leaf manuscripts at Vaitheeswarankoil",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaitheeswarankoil Nadi Jothidam - Sri Ganesh Raja",
    description: "Original Agathiya Maha Siva Nadi Jothidam in Vaitheeswarankoil.",
    images: ["/images/chief-astrologer-ganesh-raja.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AstrologicalService"],
    "name": CLIENT_DATA.centerNameEn,
    "alternateName": [
      "Sri Ganesh Raja Nadi Jothidar Vaitheeswarankoil",
      "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
      "ஸ்ரீ அகத்திய மகா சிவ நாடி ஜோதிட நிலையம்"
    ],
    "description":
      "Authentic and traditional Agathiya Maha Siva Nadi Jothidam center in Vaitheeswarankoil led by Chief Nadi Astrologer Sri Ganesh Raja. Ancestral palm-leaf manuscript readings, 12 Kandams, past karma remedies, and worldwide online consultations.",
    "url": "https://vaitheeswarankoilnadijothidam.com",
    "telephone": [CLIENT_DATA.primaryPhone, CLIENT_DATA.secondaryPhone],
    "email": CLIENT_DATA.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 18/26 A, North Madavilagam",
      "addressLocality": "Vaitheeswarankoil, Sirkazhi Tk",
      "addressRegion": "Tamil Nadu",
      "postalCode": "609117",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 11.2023,
      "longitude": 79.7126
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "07:00",
        "closes": "20:30"
      }
    ],
    "priceRange": "₹₹",
    "currenciesAccepted": "INR, USD, EUR, GBP, SGD, MYR, AED",
    "areaServed": ["India", "United States", "United Kingdom", "Singapore", "Malaysia", "UAE", "Canada", "Australia"]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_DATA.map((faq) => ({
      "@type": "Question",
      "name": faq.questionEn,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answerEn
      }
    }))
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@500;600;700;800;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="antialiased bg-warmIvory-100 text-teakCharcoal min-h-screen flex flex-col selection:bg-templeGold/30 selection:text-templeMaroon">
        <LanguageProvider>
          <Navbar />
          <div className="flex-grow">
            {children}
          </div>
          <Footer />
          <FloatingActions />
        </LanguageProvider>
      </body>
    </html>
  );
}
