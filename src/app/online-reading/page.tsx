import type { Metadata } from "next";
import OnlineReadingContent from "./OnlineReadingContent";
import { BreadcrumbJsonLd } from "../../components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/online-reading/" },

  title: "Online Nadi Astrology Reading and Booking",
  description:
    "Arrange an online Agathiya Nadi Jothidam consultation with Sri Ganesh Raja. Contact the Vaitheeswaran Koil centre to discuss the reading process.",
  openGraph: {
    title: "Online Thumbprint Nadi Reading - Vaitheeswarankoil",
    description:
      "Submit thumbprint on WhatsApp to Chief Astrologer Sri Ganesh Raja for genuine palm-leaf consultation.",
  },
};

export default function OnlineReadingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Online Reading", path: "/online-reading" }]} />
      <OnlineReadingContent />
    </>
  );
}
