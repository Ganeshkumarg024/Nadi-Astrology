import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Services & Consultation Modes | Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  description:
    "Explore our authentic Nadi Astrology services: Worldwide Online Audio/Video Consultations, Direct In-Person Visits at Vaitheeswarankoil, Marriage Matching, Career Nadi, and Temple Pariharams.",
  openGraph: {
    title: "Services & Consultation Modes - Vaitheeswarankoil Nadi Astrology",
    description:
      "Consult Chief Astrologer Sri Ganesh Raja in-person at North Madavilagam or worldwide online.",
  },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
