import type { Metadata } from "next";
import BlogContent from "./BlogContent";
import { BreadcrumbJsonLd, JsonLd } from "../../components/JsonLd";

const SITE_URL = "https://vaitheeswarankoilsivanadijothidam.com";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/" },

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
  openGraph: {
    title: "Nadi Astrology Blog & Sacred Guides | Vaitheeswaran Koil",
    description:
      "Explore authentic guides on Siva Nadi Jothidam, Agathiya palm-leaf manuscripts, thumbprint classification, and 12 Kandams.",
    url: `${SITE_URL}/blog/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nadi Astrology Blog & Sacred Guides | Vaitheeswaran Koil",
    description:
      "Authentic guides on Siva Nadi Jothidam, Agathiya palm-leaf manuscripts, and 12 Kandams.",
  },
};

export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Nadi Astrology Blog & Sacred Guides",
    description:
      "Authentic articles on Siva Nadi Jothidam, Agathiya palm-leaf manuscripts, thumbprint reading rules, and 12 Kandams.",
    url: `${SITE_URL}/blog/`,
    publisher: {
      "@id": `${SITE_URL}/#business`,
    },
    inLanguage: ["en", "ta"],
  };

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }]} />
      <JsonLd data={blogSchema} />
      <BlogContent />
    </>
  );
}
