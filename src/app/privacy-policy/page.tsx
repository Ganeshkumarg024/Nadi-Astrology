import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy/" },
 title: "Privacy Policy | Sri Agathiya Maha Siva Nadi Jothida Nilayam", description: "How consultation details and thumbprint photos are handled on this website." };

export default function PrivacyPolicyPage() {
  return <LegalPage kind="privacy" />;
}
