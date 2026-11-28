import type { Metadata } from "next";
import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Sanctum & Palm-Leaf Gallery | Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  description:
    "Photo gallery of Sri Agathiya Maha Siva Nadi Jothida Nilayam: ancient Olai Chuvadi palm-leaf bundles, Chief Astrologers Sri Ganesh Raja & Senior Master, and Vaitheeswarankoil temple sanctum.",
  openGraph: {
    title: "Sanctum & Palm-Leaf Gallery - Vaitheeswarankoil",
    description:
      "Visual journey into our ancestral palm-leaf library and sanctum at North Madavilagam, Vaitheeswarankoil.",
    images: ["/images/astrologer-library.jpeg"],
  },
};

export default function GalleryPage() {
  return <GalleryContent />;
}
