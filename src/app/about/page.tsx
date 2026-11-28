import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us & Lineage Masters | Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  description:
    "Discover the 4th generation lineage of Chief Nadi Astrologer Sri Ganesh Raja and Sri S. G. Raja Swamy. Preserving authentic Sage Agathiyar palm-leaf manuscripts at North Madavilagam, Vaitheeswarankoil.",
  openGraph: {
    title: "About Us & Sacred Lineage - Vaitheeswarankoil Nadi Astrology",
    description:
      "Heritage of Sage Agathiyar and the two master astrologers of Sri Agathiya Maha Siva Nadi Jothida Nilayam.",
    images: ["/images/chief-astrologer-ganesh-raja.jpg"],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
