import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact & Vaitheeswarankoil Travel Guide | Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  description:
    "Official contact details, address at North Madavilagam, Vaitheeswarankoil, Google Map directions, and train/airport travel guide for Sri Agathiya Maha Siva Nadi Jothida Nilayam. Phone: +91 96776 22205.",
  openGraph: {
    title: "Contact & Travel Guide - Vaitheeswarankoil Nadi Astrology",
    description:
      "Visit Chief Astrologer Sri Ganesh Raja at North Madavilagam, Vaitheeswarankoil. Click to call or navigate via Google Maps.",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
