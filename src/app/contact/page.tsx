import type { Metadata } from "next";
import ContactContent from "./ContactContent";
import { BreadcrumbJsonLd } from "../../components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/contact/" },

  title: "Contact and Directions to Vaitheeswaran Koil",
  description:
    "Find the address, phone numbers, and Google Maps directions for Sri Agathiya Maha Siva Nadi Jothida Nilayam at North Madavilagam, Vaitheeswaran Koil.",
  openGraph: {
    title: "Contact & Travel Guide - Vaitheeswarankoil Nadi Astrology",
    description:
      "Visit Chief Astrologer Sri Ganesh Raja at North Madavilagam, Vaitheeswarankoil. Click to call or navigate via Google Maps.",
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Contact", path: "/contact" }]} />
      <ContactContent />
    </>
  );
}
