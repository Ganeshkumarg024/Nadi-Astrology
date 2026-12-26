import type { Metadata } from "next";
import GalleryContent from "./GalleryContent";
import { BreadcrumbJsonLd } from "../../components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/gallery/" },

  title: "Palm-Leaf Manuscript and Temple Gallery",
  description:
    "View palm-leaf manuscripts, the reading centre, and temple photographs from Sri Agathiya Maha Siva Nadi Jothida Nilayam in Vaitheeswaran Koil.",
  openGraph: {
    title: "Sanctum & Palm-Leaf Gallery - Vaitheeswarankoil",
    description:
      "Visual journey into our ancestral palm-leaf library and sanctum at North Madavilagam, Vaitheeswarankoil.",
    images: ["/images/astrologer-library.jpeg"],
  },
};

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Gallery", path: "/gallery" }]} />
      <GalleryContent />
    </>
  );
}
