import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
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
  return <ServicesContent />;
}
