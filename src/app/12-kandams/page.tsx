import type { Metadata } from "next";
import KandamsContent from "./KandamsContent";

export const metadata: Metadata = {
  title: "The 12 Sacred Kandams & Shanthi Pariharam | Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  description:
    "Complete guide to the 12 Kandams of Agathiya Nadi Astrology plus Shanthi Kandam (past karma remedies), Deeksha Kandam, Aushadha, and Prasanna Kandam in Vaitheeswarankoil.",
  openGraph: {
    title: "The 12 Sacred Kandams & Shanthi Pariharam - Vaitheeswarankoil",
    description:
      "Explore Chapters 1-12 and karmic remedies deciphered by Chief Astrologer Sri Ganesh Raja.",
  },
};

export default function KandamsPage() {
  return <KandamsContent />;
}
