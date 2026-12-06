import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import { FAQ_DATA, CLIENT_DATA } from "../data/translations";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";
import AstrologyAmbientBackgroundLoader from "../components/AstrologyAmbientBackgroundLoader";

const SITE_URL = "https://vaitheeswarankoilsivanadijothidam.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Sri Agathiya Maha Siva Nadi Jothida Nilayam | Vaitheeswarankoil Siva Nadi & Agasthya Astrology",
    template: "%s | Vaitheeswarankoil Siva Nadi Jothidam",
  },
  description:
    "Authentic Agathiya Maha Siva Nadi Jothidam in Vaitheeswarankoil by Chief Astrologer Sri Ganesh Raja. Ancient palm leaf (Olai Chuvadi) predictions, Agasthya Nadi astrology, 12 Kandams, past karma remedies (Shanthi Kandam), and worldwide online reading via thumbprint. Call +91 96776 22205.",
  keywords: [
    "Vaitheeswarankoil Nadi Jothidam",
    "Vaitheeswaran Koil Nadi Jodhidam",
    "Siva Nadi Jothidam",
    "Shiva Nadi Astrology",
    "Agasthya Astrology",
    "Agasthya Nadi Jothidam",
    "Agathiyar Nadi Astrology",
    "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
    "Sri Ganesh Raja Nadi Jothidar",
    "North Madavilagam Vaitheeswarankoil",
    "12 Kandams Olai Chuvadi",
    "Shanthi Kandam Pariharam",
    "Best Nadi Astrologer in Vaitheeswarankoil",
    "Online Nadi Josiyam",
  ],
  alternates: {
    canonical: "./",
  },
  authors: [{ name: "Sri Ganesh Raja (Chief Nadi Astrologer)" }],
  creator: "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  publisher: "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  openGraph: {
    title: "Sri Agathiya Maha Siva Nadi Jothida Nilayam - Vaitheeswarankoil",
    description:
      "Consult Chief Astrologer Sri Ganesh Raja at North Madavilagam, Vaitheeswarankoil. Genuine ancestral Siva Nadi & Agasthya palm-leaf readings & online thumbprint consultations.",
    url: SITE_URL,
    siteName: "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
    images: [
      {
        url: "/images/astrologers/sri-ganesh-raja-manuscript.png",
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
    title: "Vaitheeswarankoil Siva Nadi Jothidam - Sri Ganesh Raja",
    description: "Original Agathiya Maha Siva Nadi & Agasthya Astrology in Vaitheeswarankoil.",
    images: ["/images/astrologers/sri-ganesh-raja-manuscript.png"],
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
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${SITE_URL}/#business`,
    name: CLIENT_DATA.centerNameEn,
    alternateName: [
      "Sri Ganesh Raja Nadi Jothidar Vaitheeswarankoil",
      "Sri Agathiya Maha Siva Nadi Jothida Nilayam",
      "Vaitheeswarankoil Siva Nadi Jothidam",
      "Agasthya Nadi Astrology Vaitheeswarankoil",
      "ஸ்ரீ அகத்திய மகா சிவ நாடி ஜோதிட நிலையம்",
    ],
    description:
      "Authentic and traditional Agathiya Maha Siva Nadi Jothidam and Agasthya Nadi astrology center in Vaitheeswarankoil led by Chief Nadi Astrologer Sri Ganesh Raja. Ancestral palm-leaf manuscript readings, 12 Kandams, past karma remedies, and worldwide online consultations.",
    url: SITE_URL,
    image: `${SITE_URL}/images/astrologers/sri-ganesh-raja-manuscript.png`,
    telephone: [CLIENT_DATA.primaryPhone, CLIENT_DATA.secondaryPhone],
    email: CLIENT_DATA.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 18/26 A, North Madavilagam",
      addressLocality: "Vaitheeswarankoil, Sirkazhi Tk",
      addressRegion: "Tamil Nadu",
      postalCode: "609117",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.1978424,
      longitude: 79.7115679,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "20:30",
      },
    ],
    priceRange: "₹₹",
    currenciesAccepted: "INR, USD, EUR, GBP, SGD, MYR, AED",
    areaServed: [
      "India",
      "United States",
      "United Kingdom",
      "Singapore",
      "Malaysia",
      "UAE",
      "Canada",
      "Australia",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_DATA.map((faq) => ({
      "@type": "Question",
      name: faq.questionEn,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answerEn,
      },
    })),
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Noto+Sans+Malayalam:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@400;500;600;700;800&family=Noto+Sans+Telugu:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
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
      <body className="antialiased bg-[#FFF5E6] text-[#6B4535] font-body min-h-screen flex flex-col selection:bg-[#D99A32]/30 selection:text-[#4B101D]">
        <LanguageProvider>
          <AstrologyAmbientBackgroundLoader />
          <div className="relative z-10 flex flex-grow flex-col">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <FloatingActions />
        </LanguageProvider>
      </body>
    </html>
  );
}
