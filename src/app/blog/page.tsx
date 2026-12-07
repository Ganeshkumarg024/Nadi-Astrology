import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "Nadi Astrology Blog & Sacred Guides | Vaitheeswaran Koil",
  description:
    "Read authentic articles on Siva Nadi Jothidam, Agathiya palm-leaf manuscripts, thumbprint reading rules, 12 Kandams, and Vaitheeswaran Koil temple heritage.",
  keywords: [
    "Vaitheeswarankoil Nadi Jothidam Blog",
    "Siva Nadi Astrology Articles",
    "Agathiya Nadi Palm Leaf Guide",
    "12 Kandams Explained",
    "Thumbprint Nadi Reading",
  ],
};

export default function BlogPage() {
  return <BlogContent />;
}
