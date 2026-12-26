import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { CLIENT_DATA } from "@/data/translations";
import { BreadcrumbJsonLd, JsonLd } from "@/components/JsonLd";

const title = "Siva Nadi Jothidam in Vaitheeswaran Koil | Sri Ganesh Raja";
const description =
  "Learn about Siva Nadi Jothidam consultations with Sri Ganesh Raja at North Madavilagam, Vaitheeswaran Koil. Find the address, contact numbers, online booking and 12 Kandams guide.";

export const metadata: Metadata = {
  alternates: { canonical: "/vaitheeswaran-koil-siva-nadi-jothidam/" },

  title: { absolute: title },
  description,
  openGraph: { title, description, url: "/vaitheeswaran-koil-siva-nadi-jothidam/", type: "article" },
};

export default function SivaNadiJothidamPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a Siva Nadi reading?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Nadi Jothidam is a traditional Tamil astrology practice associated with palm-leaf manuscripts. A consultation begins by discussing the reading process and identifying what service is appropriate for the visitor.",
        },
      },
      {
        "@type": "Question",
        name: "Where is the Vaitheeswaran Koil Nadi centre located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `The centre is located at ${CLIENT_DATA.addressEn}. Visitors can call ahead to confirm opening hours, reader availability, and online consultation arrangements.`,
        },
      },
    ],
  };

  return (
    <article className="bg-[#FFF5E6] text-[#4B101D]">
      <BreadcrumbJsonLd
        items={[
          {
            name: "Siva Nadi Jothidam",
            path: "/vaitheeswaran-koil-siva-nadi-jothidam",
          },
        ]}
      />
      <JsonLd data={faqSchema} />
      <header className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#9A5A00]">Vaitheeswaran Koil · Mayiladuthurai, Tamil Nadu</p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight sm:text-5xl">Siva Nadi Jothidam in Vaitheeswaran Koil</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#6B4535]">
            Sri Agathiya Maha Siva Nadi Jothida Nilayam welcomes visitors seeking information about traditional Nadi palm-leaf consultations. Speak with Sri Ganesh Raja to understand the process, language options and appointment availability before booking.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/online-reading" className="inline-flex items-center gap-2 rounded-full bg-[#4B101D] px-6 py-3 font-bold text-white shadow hover:bg-[#321019]">Ask about a consultation <ArrowRight size={17} /></Link>
            <a href={`tel:${CLIENT_DATA.primaryPhone.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-[#D99A32] px-5 py-3 font-bold"><Phone size={17} /> Call the centre</a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D99A32]/60 shadow-xl">
          <Image src="/images/astrologers/sri-ganesh-raja-manuscript.png" alt="Sri Ganesh Raja with palm-leaf manuscripts at the Vaitheeswaran Koil Nadi centre" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
      </header>

      <section className="border-y border-[#D99A32]/25 bg-white/70 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold">What is a Siva Nadi reading?</h2>
          <p className="mt-4 leading-8 text-[#6B4535]">
            Nadi Jothidam is a traditional Tamil astrology practice associated with palm-leaf manuscripts. A consultation begins by discussing the reading process and identifying what service is appropriate for the visitor. The centre can explain the available chapters, appointment format and fees directly; please confirm these details before travelling or sending personal information.
          </p>
          <h2 className="mt-10 font-heading text-3xl font-bold">Visiting the Vaitheeswaran Koil centre</h2>
          <p className="mt-4 leading-8 text-[#6B4535]">
            The centre is at {CLIENT_DATA.addressEn}. Call ahead to confirm opening hours and availability. Online consultation arrangements can also be discussed by phone.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a className="inline-flex items-center gap-2 font-bold text-[#7A351B] underline underline-offset-4" href="https://maps.app.goo.gl/L8YCCxekprd4AT7A8" target="_blank" rel="noreferrer"><MapPin size={18} /> Open location in Google Maps</a>
            <a className="inline-flex items-center gap-2 font-bold text-[#7A351B] underline underline-offset-4" href={`tel:${CLIENT_DATA.secondaryPhone.replace(/\D/g, "")}`}><Phone size={18} /> Alternate number: {CLIENT_DATA.secondaryPhone}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="font-heading text-3xl font-bold">Plan your visit or consultation</h2>
        <ul className="mt-5 space-y-3 leading-7 text-[#6B4535]">
          <li><strong className="text-[#4B101D]">Before visiting:</strong> call to confirm the day’s hours, reader availability, languages and current fees.</li>
          <li><strong className="text-[#4B101D]">For online appointments:</strong> contact the centre first for instructions. Do not send sensitive documents until you have confirmed the recipient and process.</li>
          <li><strong className="text-[#4B101D]">For chapter details:</strong> read the <Link className="font-bold underline" href="/12-kandams">12 Kandams guide</Link> and ask which chapters are available for your consultation.</li>
        </ul>
        <div className="mt-8 rounded-2xl border border-[#D99A32]/40 bg-[#FFF9EF] p-6">
          <h3 className="font-heading text-xl font-bold">Contact Sri Ganesh Raja</h3>
          <p className="mt-2 text-[#6B4535]">{CLIENT_DATA.primaryPhone} · {CLIENT_DATA.secondaryPhone}</p>
          <p className="mt-1 text-[#6B4535]">{CLIENT_DATA.email}</p>
          <Link href="/contact" className="mt-4 inline-flex items-center gap-2 font-bold text-[#7A351B] underline underline-offset-4">Contact and directions <ArrowRight size={16} /></Link>
        </div>
      </section>
    </article>
  );
}
