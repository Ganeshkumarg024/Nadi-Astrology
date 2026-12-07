import type { Metadata } from "next";
import KandamsContent from "./KandamsContent";

export const metadata: Metadata = {
  title: "12 Nadi Kandams and Shanthi Pariharam",
  description:
    "Learn what the 12 Kandams cover in Agathiya Nadi Jothidam, including Shanthi, Deeksha, and Aushadha readings at Vaitheeswaran Koil.",
  openGraph: {
    title: "The 12 Sacred Kandams & Shanthi Pariharam - Vaitheeswarankoil",
    description:
      "Explore Chapters 1-12 and karmic remedies deciphered by Chief Astrologer Sri Ganesh Raja.",
  },
};

export default function KandamsPage() {
  return <KandamsContent />;
}
