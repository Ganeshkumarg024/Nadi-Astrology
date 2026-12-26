import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";
import { BreadcrumbJsonLd, JsonLd } from "../../components/JsonLd";

const SITE_URL = "https://vaitheeswarankoilsivanadijothidam.com";

export const metadata: Metadata = {
  alternates: { canonical: "/services/" },

  title: "Nadi Astrology Services in Vaitheeswaran Koil",
  description:
    "Explore Siva Nadi readings, 12 Kandam consultations, and online or in-person appointments with Sri Ganesh Raja in Vaitheeswaran Koil.",
  openGraph: {
    title: "Services & Consultation Modes - Vaitheeswarankoil Nadi Astrology",
    description:
      "Consult Chief Astrologer Sri Ganesh Raja in-person at North Madavilagam or worldwide online.",
  },
};

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Vaitheeswaran Koil Siva Nadi Jothidam Services",
    provider: {
      "@id": `${SITE_URL}/#business`,
    },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nadi Astrology Consultations",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "General Nadi Reading (1st Kandam)",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "12 Kandams Complete Palm-Leaf Reading",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Shanthi & Deeksha Kandam Pariharam Remedies",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Online Thumbprint Nadi Consultation",
          },
        },
      ],
    },
  };

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }]} />
      <JsonLd data={serviceSchema} />
      <ServicesContent />
    </>
  );
}
