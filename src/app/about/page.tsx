import type { Metadata } from "next";
import AboutContent from "./AboutContent";
import { BreadcrumbJsonLd } from "../../components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/about/" },

  title: "About the Vaitheeswaran Koil Centre",
  description:
    "Meet Nadi astrologer Sri Ganesh Raja and learn about the palm-leaf reading tradition at North Madavilagam, Vaitheeswaran Koil.",
  openGraph: {
    title: "About Us & Sacred Lineage - Vaitheeswarankoil Nadi Astrology",
    description:
      "Heritage of Sage Agathiyar and the two master astrologers of Sri Agathiya Maha Siva Nadi Jothida Nilayam.",
    images: ["/images/astrologers/sri-ganesh-raja-manuscript.png"],
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "About", path: "/about" }]} />
      <AboutContent />
    </>
  );
}
