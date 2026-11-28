import type { Metadata } from "next";
import OnlineReadingContent from "./OnlineReadingContent";

export const metadata: Metadata = {
  title: "Online Nadi Reading & Thumbprint Booking | Sri Agathiya Maha Siva Nadi Jothida Nilayam",
  description:
    "Consult authentic Agathiya Nadi Astrology from anywhere in the world. Submit your thumb impression (Right for Men, Left for Women) on WhatsApp to +91 96776 22205 for instant leaf search.",
  openGraph: {
    title: "Online Thumbprint Nadi Reading - Vaitheeswarankoil",
    description:
      "Submit thumbprint on WhatsApp to Chief Astrologer Sri Ganesh Raja for genuine palm-leaf consultation.",
  },
};

export default function OnlineReadingPage() {
  return <OnlineReadingContent />;
}
