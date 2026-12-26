import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/terms-and-conditions/" },
 title: "Terms & Conditions | Sri Agathiya Maha Siva Nadi Jothida Nilayam", description: "Terms for requesting a Nadi consultation and arranging appointments." };

export default function TermsAndConditionsPage() {
  return <LegalPage kind="terms" />;
}
