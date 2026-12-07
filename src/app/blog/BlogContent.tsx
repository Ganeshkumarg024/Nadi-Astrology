"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Calendar, ArrowRight, X, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import PageHero from "../../components/PageHero";

interface BlogPost {
  id: string;
  titleEn: string;
  titleTa: string;
  categoryEn: string;
  categoryTa: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerptEn: string;
  excerptTa: string;
  contentEn: string[];
  contentTa: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "siva-nadi-jothidam-vaitheeswaran-koil",
    titleEn: "What is Siva Nadi Jothidam? The Sacred Palm-Leaf Tradition of Vaitheeswaran Koil",
    titleTa: "சிவ நாடி ஜோதிடம் என்றால் என்ன? வைத்தீஸ்வரன்கோயில் புனித ஓலைச்சுவடி மரபு",
    categoryEn: "Sacred Heritage",
    categoryTa: "புனித மரபு",
    date: "Dec 2026",
    readTime: "4 min read",
    image: "/images/backgrounds/02_palm_leaf_zodiac_hero_maroon.jpg",
    imageAlt: "Vaitheeswaran Koil Siva Nadi Jothidam Palm Leaf Manuscripts and Zodiac",
    excerptEn:
      "Discover how Sage Agathiyar and the Saptarishis inscribed human destinies onto ancient palmyra leaves thousands of years ago, preserved in Vaitheeswaran Koil.",
    excerptTa:
      "ஆயிரக்கணக்கான ஆண்டுகளுக்கு முன்பு அகத்திய மாமுனிவர் மற்றும் சித்தர்களால் பனை ஓலைகளில் எழுதப்பட்ட நாடி ஜோதிடத்தின் புனித வரலாறு.",
    contentEn: [
      "Siva Nadi Jothidam is one of the oldest and most revered spiritual sciences of Tamil Nadu, centered around the sacred town of Vaitheeswaran Koil. According to tradition, great Siddhars—foremost among them Sage Agathiyar—foresaw the lives of seekers who would come centuries later and inscribed their karmic journeys in poetic Tamil Grantha script on cured palmyra palm leaves (Olai Chuvadi).",
      "Unlike conventional horoscopes that rely solely on birth time calculations, Nadi Astrology begins with your thumb impression. Through a precise classification of thumbprint ridges, the Nadi astrologer locates the exact bundle of palm leaves corresponding to your soul's signature.",
      "Once your leaf is identified through yes/no verification of your parents' names, spouse, and key life events, the astrologer deciphers the 12 Kandams (chapters) covering career, marriage, health, past-life karma, and spiritual remedies."
    ],
    contentTa: [
      "சிவ நாடி ஜோதிடம் தமிழ்நாட்டின் மிகப் பழமையான மற்றும் புனிதமான ஆன்மீகக் கலையாகும். வைத்தீஸ்வரன்கோயில் திருத்தலத்தை மையமாகக் கொண்டு, அகத்திய மாமுனிவர் உள்ளிட்ட சித்தர்கள் எதிர்காலத்தில் தங்களை நாடி வரும் ஆன்மாக்களின் வாழ்க்கை வரலாற்றைப் பனை ஓலைச்சுவடிகளில் கிரந்த எழுத்துக்களில் எழுதி வைத்துள்ளனர்.",
      "சாதாரண ஜாதகக் கணிப்புகளைப் போலன்றி, நாடி ஜோதிடம் உங்கள் கட்டைவிரல் ரேகையை அடிப்படையாகக் கொண்டு தொடங்குகிறது. ரேகையின் அமைப்பைக் கொண்டு உரிய ஓலைச்சுவடிக் கட்டுகள் எடுக்கப்பட்டு, தாய், தந்தை பெயர் மற்றும் வாழ்க்கை நிகழ்வுகளைக் கொண்டு உங்கள் மூல ஓலை உறுதி செய்யப்படுகிறது.",
      "உங்கள் ஓலை உறுதி செய்யப்பட்ட பிறகு, 12 காண்டங்கள் மூலம் கல்வி, தொழில், திருமணம், ஆரோக்கியம், பூர்வ ஜென்ம கர்ம வினைகள் மற்றும் சாந்தி பரிகாரங்கள் தெளிவாக வாசிக்கப்படுகின்றன."
    ],
  },
  {
    id: "thumbprint-matching-rules",
    titleEn: "How Thumbprint Matching Works in Agathiya Nadi Astrology",
    titleTa: "அகத்திய நாடி ஜோதிடத்தில் கைரேகை பொருத்தம் எவ்வாறு பார்க்கப்படுகிறது?",
    categoryEn: "Consultation Guide",
    categoryTa: "வழிகாட்டி",
    date: "Dec 2026",
    readTime: "3 min read",
    image: "/images/backgrounds/06_palm_leaf_manuscript_diya.jpg",
    imageAlt: "Agathiya Nadi Palm Leaf Manuscript with Traditional Brass Diya",
    excerptEn:
      "Learn why men provide their right thumb impression and women provide their left thumb impression to locate their exact palm leaf.",
    excerptTa:
      "ஆண்களுக்கு வலது கட்டைவிரல் ரேகையும், பெண்களுக்கு இடது கட்டைவிரல் ரேகையும் ஏன் பெறப்படுகிறது என்பதை அறியுங்கள்.",
    contentEn: [
      "In authentic Nadi Jothidam, the thumb impression is the key that unlocks your palm leaf bundle. Following ancient Siddhar rules, male seekers provide their right thumb impression, while female seekers provide their left thumb impression.",
      "Every human thumbprint falls into one of 108 core ridge classifications (such as Sankha, Chakra, Padma, and Rekha patterns). The Nadi astrologer examines these micro-lines to narrow down the specific palm-leaf bundles stored in the sanctum library.",
      "For worldwide online consultations, a clear smartphone photo of your thumbprint taken in good lighting and sent via WhatsApp is sufficient for Sri Ganesh Raja to begin the leaf-search process."
    ],
    contentTa: [
      "உண்மையான நாடி ஜோதிடத்தில், உங்கள் ஓலைச்சுவடியைக் கண்டறியும் திறவுகோலாகக் கட்டைவிரல் ரேகை உள்ளது. சித்தர் மரபின்படி, ஆண்கள் வலது கட்டைவிரல் ரேகையையும், பெண்கள் இடது கட்டைவிரல் ரேகையையும் வழங்க வேண்டும்.",
      "ஒவ்வொரு மனிதரின் கட்டைவிரல் ரேகையும் சங்கு, சக்கரம், பத்மம் போன்ற 108 அடிப்படை வகைகளுக்குள் அடங்கும். இந்த நுண்ணிய ரேகைகளைக் கொண்டு உரிய ஓலைச்சுவடிக் கட்டுகள் தேர்வு செய்யப்படுகின்றன.",
      "வெளிநாடு மற்றும் வெளியூர் பக்தர்கள், நல்ல வெளிச்சத்தில் கட்டைவிரல் ரேகையைத் தெளிவாகப் புகைப்படம் எடுத்து வாட்ஸ்அப் மூலம் அனுப்பினாலே போதும்; தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜா உங்கள் ஓலையைத் தேடி வாசிப்பார்."
    ],
  },
  {
    id: "12-sacred-kandams-explained",
    titleEn: "Understanding the 12 Sacred Kandams & Shanthi Parihara Kandam",
    titleTa: "12 புனித காண்டங்கள் மற்றும் சாந்தி பரிகார காண்டம் முழு விளக்கம்",
    categoryEn: "12 Kandams",
    categoryTa: "12 காண்டங்கள்",
    date: "Dec 2026",
    readTime: "5 min read",
    image: "/images/backgrounds/13_temple_corridor_golden_light.jpg",
    imageAlt: "Vaitheeswaran Koil Temple Corridor Golden Light",
    excerptEn:
      "A complete overview of all 12 Kandams—from General Life and Marriage to Career, Foreign Travel, Past-Life Karma, and Spiritual Remedies.",
    excerptTa:
      "பொது காண்டம், குடும்பம், திருமணம், தொழில், வெளிநாட்டுப் பயணம் மற்றும் சாந்தி பரிகாரம் வரையிலான 12 காண்டங்களின் முழு விபரம்.",
    contentEn: [
      "A complete Nadi reading is organized into 12 primary chapters called Kandams. The 1st Kandam (General Kandam) gives an overview of your entire life, parents, siblings, and major planetary periods.",
      "Subsequent chapters focus on specific areas: 2nd (Wealth & Family), 4th (Mother, Home & Vehicles), 5th (Children), 7th (Marriage & Partner), 10th (Career & Business), and 12th (Foreign Travel & Moksha).",
      "In addition, the 13th chapter (Shanthi Kandam) reveals past-life karmic obstacles and prescribes peaceful temple remedies, charity, and prayers to harmonize your life path."
    ],
    contentTa: [
      "முழுமையான நாடி வாசிப்பு 12 முக்கிய காண்டங்களாகப் பிரிக்கப்பட்டுள்ளது. முதல் காண்டமான பொது காண்டத்தில் உங்கள் வாழ்க்கையின் பொதுவான பலன்கள், பெற்றோர், உடன்பிறப்பு மற்றும் தசா புக்தி விபரங்கள் கூறப்படும்.",
      "தொடர்ந்து 2-ம் காண்டம் (தனம், குடும்பம்), 4-ம் காண்டம் (தாயார், வீடு, வாகனம்), 5-ம் காண்டம் (புத்திர பாக்கியம்), 7-ம் காண்டம் (திருமணம்), 10-ம் காண்டம் (தொழில், உத்தியோகம்), 12-ம் காண்டம் (வெளிநாட்டுப் பயணம், மோட்சம்) ஆகியவை விளக்கப்படும்.",
      "மேலும் 13-வது காண்டமான சாந்தி காண்டத்தில் முற்பிறவி கர்ம வினைகளும், அவற்றிற்கான எளிய ஆலய வழிபாடு மற்றும் தான தர்ம பரிகாரங்களும் கூறப்படுகின்றன."
    ],
  },
  {
    id: "vaitheeswaran-koil-temple-heritage",
    titleEn: "Vaitheeswaran Koil Temple Heritage: Lord Vaidyanatha Swamy & Thaiyalnayaki Amman",
    titleTa: "வைத்தீஸ்வரன்கோயில் திருக்கோயில் வரலாறு: ஸ்ரீ வைத்தியநாத சுவாமி & தையல்நாயகி அம்மன்",
    categoryEn: "Temple Heritage",
    categoryTa: "திருக்கோயில்",
    date: "Dec 2026",
    readTime: "4 min read",
    image: "/images/backgrounds/01_temple_gopuram_warm_cream.jpg",
    imageAlt: "Vaitheeswaran Koil Temple Gopuram Illuminated at Sunset",
    excerptEn:
      "Explore the spiritual significance of Vaitheeswaran Koil—the sacred Navagraha Angarakan (Mars) temple and home of Nadi Astrology.",
    excerptTa:
      "நவக்கிரக செவ்வாய் தலமும், நாடி ஜோதிடத்தின் பிறப்பிடமுமான வைத்தீஸ்வரன்கோயில் திருக்கோயிலின் ஆன்மீக சிறப்புகள்.",
    contentEn: [
      "Located in Mayiladuthurai district, Tamil Nadu, Vaitheeswaran Koil is revered as one of the nine Navagraha temples—specifically dedicated to Angarakan (Mars). Lord Shiva is worshipped here as Sri Vaidyanatha Swamy, the Divine Healer, alongside Goddess Thaiyalnayaki Amman.",
      "For centuries, devotees from across India and around the world have visited North Madavilagam around the temple to seek both divine healing and their ancestral Nadi palm-leaf readings.",
      "Our center, Sri Agathiya Maha Siva Nadi Jothida Nilayam, is situated steps away from the temple at No. 18/26 A, North Madavilagam."
    ],
    contentTa: [
      "தமிழ்நாட்டின் மயிலாடுதுறை மாவட்டத்தில் அமைந்துள்ள வைத்தீஸ்வரன்கோயில், நவக்கிரகத் தலங்களில் செவ்வாய் (அங்காரகன்) தலமாகப் போற்றப்படுகிறது. இங்கு சிவபெருமான் ஸ்ரீ வைத்தியநாத சுவாமியாகவும், அம்பாள் தையல்நாயகி அம்மனாகவும் அருள்பாலிக்கின்றனர்.",
      "பல நூற்றாண்டுகளாக இந்தியாவிலிருந்தும் வெளிநாடுகளிலிருந்தும் வரும் பக்தர்கள், திருக்கோயில் தரிசனத்துடன் வடக்கு மடவிளாகத்தில் உள்ள பாரம்பரிய நாடி ஜோதிட நிலையங்களில் தங்கள் ஓலைச்சுவடிகளைப் பார்த்துச் செல்கின்றனர்.",
      "எங்கள் ஸ்ரீ அகத்திய மகா சிவ நாடி ஜோதிட நிலையம் திருக்கோயிலுக்கு மிக அருகில் எண் 18/26 A, வடக்கு மடவிளாகத்தில் அமைந்துள்ளது."
    ],
  },
  {
    id: "online-nadi-astrology-worldwide",
    titleEn: "Online Nadi Astrology Reading: Receive Your Authentic Reading Anywhere",
    titleTa: "உலகளாவிய ஆன்லைன் நாடி ஜோதிடம்: வீட்டிலிருந்தே துல்லியமான பலன்கள்",
    categoryEn: "Online Reading",
    categoryTa: "ஆன்லைன் சேவை",
    date: "Dec 2026",
    readTime: "3 min read",
    image: "/images/backgrounds/21_temple_sunrise_background.jpg",
    imageAlt: "Golden Temple Sunrise for Online Nadi Astrology Consultations",
    excerptEn:
      "Cannot travel to Vaitheeswaran Koil? Learn how our high-clarity WhatsApp, phone, and video Nadi consultations work.",
    excerptTa:
      "வைத்தீஸ்வரன்கோயிலுக்கு நேரில் வர முடியாதவர்கள் வாட்ஸ்அப் மற்றும் வீடியோ கால் மூலம் எவ்வாறு நாடி பலன் பெறலாம்?",
    contentEn: [
      "Seekers in the USA, UK, Singapore, Malaysia, UAE, Canada, Australia, and across India can receive the exact same authentic palm-leaf reading without traveling.",
      "Simply send your thumb impression via WhatsApp (+91 96776 22205) along with your preferred language (Tamil, English, or Hindi). Once your leaf is matched, we schedule a live phone or video session.",
      "During the session, Sri Ganesh Raja reads directly from your palm leaf and provides a complete audio recording for your future reference."
    ],
    contentTa: [
      "அமெரிக்கா, இங்கிலாந்து, சிங்கப்பூர், மலேசியா, துபாய், கனடா, ஆஸ்திரேலியா மற்றும் இந்தியாவின் அனைத்துப் பகுதிகளிலும் உள்ளவர்கள் நேரில் வராமலேயே துல்லியமான நாடி பலன்களைப் பெறலாம்.",
      "உங்கள் கட்டைவிரல் ரேகையை வாட்ஸ்அப் (+91 96776 22205) மூலம் அனுப்பி, தமிழ் அல்லது ஆங்கிலம் என உங்கள் விருப்ப மொழியைத் தெரிவித்தால் போதும்.",
      "உங்கள் ஓலை உறுதி செய்யப்பட்டவுடன், தொலைபேசி அல்லது வீடியோ கால் மூலம் ஸ்ரீ கணேஷ் ராஜா நேரடியாகப் பலன்களை வாசித்து, ஆடியோ பதிவையும் வழங்குவார்."
    ],
  },
  {
    id: "fourth-generation-nadi-lineage",
    titleEn: "4th-Generation Nadi Lineage: Meet Chief Astrologer Sri Ganesh Raja",
    titleTa: "4-ஆம் தலைமுறை நாடி மரபு: தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜா",
    categoryEn: "Our Gurus",
    categoryTa: "நமது குருமார்கள்",
    date: "Dec 2026",
    readTime: "4 min read",
    image: "/images/chief-astrologer-ganesh-raja.jpg",
    imageAlt: "Chief Nadi Astrologer Sri Ganesh Raja at Vaitheeswaran Koil",
    excerptEn:
      "Meet Sri Ganesh Raja and Sri S. G. Raja Swamy—4th-generation custodians of Sage Agathiyar's palm-leaf manuscripts in Vaitheeswaran Koil.",
    excerptTa:
      "வைத்தீஸ்வரன்கோயிலில் 4 தலைமுறைகளாக அகத்தியர் ஓலைச்சுவடிகளைப் பாதுகாத்து வரும் ஸ்ரீ கணேஷ் ராஜா மற்றும் ஸ்ரீ S. G. ராஜா சுவாமி.",
    contentEn: [
      "Deciphering archaic Tamil Grantha script on centuries-old palm leaves requires lifelong training passed down within traditional Nadi families. Sri Ganesh Raja represents the 4th generation of his family dedicated to this sacred service.",
      "With over 25 years of experience and more than 10,000 seekers guided worldwide, our center upholds strict authenticity, complete privacy, and compassionate spiritual counsel.",
      "Whether you are facing career crossroads, marriage delays, health concerns, or seeking spiritual clarity, our Gurus help you understand your karmic path with peace and confidence."
    ],
    contentTa: [
      "நூற்றாண்டுகள் பழமையான ஓலைச்சுவடிகளில் உள்ள கிரந்த எழுத்துக்களைப் பிழையின்றிப் படித்துப் பலன் சொல்வது பாரம்பரிய குடும்பப் பயிற்சியின் மூலமே சாத்தியமாகிறது. ஸ்ரீ கணேஷ் ராஜா 4-ஆம் தலைமுறை நாடி ஜோதிடர் ஆவார்.",
      "25 ஆண்டுகளுக்கும் மேலான அனுபவத்துடனும், உலகம் முழுவதும் 10,000-க்கும் மேற்பட்ட பக்தர்களின் நம்பிக்கையுடனும் எங்கள் நிலையம் செயல்பட்டு வருகிறது.",
      "தொழில், திருமணம், ஆரோக்கியம் மற்றும் ஆன்மீகத் தெளிவு ஆகியவற்றிற்கான உங்கள் கர்ம வினைப் பாதையை அமைதியுடனும் நம்பிக்கையுடனும் அறிந்துகொள்ள எங்கள் குருமார்கள் வழிகாட்டுகிறார்கள்."
    ],
  },
];

export default function BlogContent() {
  const { language } = useLanguage();
  const isEn = language !== "ta";
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      <PageHero
        bgImage="/images/backgrounds/06_palm_leaf_manuscript_diya.jpg"
        bgAlt="Vaitheeswaran Koil Nadi Astrology Blog"
        eyebrow={isEn ? "SACRED KNOWLEDGE & GUIDES" : "ஆன்மீகக் கட்டுரைகள் & வழிகாட்டி"}
        title={
          isEn ? (
            <>
              Nadi Astrology Blog & <br />
              <span className="text-[#D99A32]">Vaitheeswaran Koil Insights</span>
            </>
          ) : (
            <>
              நாடி ஜோதிடக் கட்டுரைகள் & <br />
              <span className="text-[#D99A32]">வைத்தீஸ்வரன்கோயில் தகவல்கள்</span>
            </>
          )
        }
        subtitle={
          isEn
            ? "Explore authentic guides on Siva Nadi Jothidam, Agathiya palm-leaf manuscripts, thumbprint matching, and the 12 Sacred Kandams."
            : "சிவ நாடி ஜோதிடம், அகத்தியர் ஓலைச்சுவடிகள், கைரேகை விதிகள் மற்றும் 12 காண்டங்கள் பற்றிய முழுமையான கட்டுரைகள்."
        }
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-[#D99A32]/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#4B101D]/90 text-[#FFF5E6] text-[11px] font-bold uppercase tracking-wider border border-[#D99A32]/50">
                  {isEn ? post.categoryEn : post.categoryTa}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-[#6B4535] mb-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D99A32]" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#D99A32]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-heading text-lg sm:text-xl font-bold text-[#4B101D] leading-snug mb-3">
                    {isEn ? post.titleEn : post.titleTa}
                  </h2>

                  <p className="text-sm text-[#6B4535] leading-relaxed mb-5">
                    {isEn ? post.excerptEn : post.excerptTa}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4B101D] hover:text-[#D99A32] transition-colors"
                >
                  <span>{isEn ? "Read Full Article" : "முழுமையாகப் படிக்க"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 bg-[#321019]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-[#FFF5E6] border-2 border-[#D99A32] rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 w-full">
              <Image
                src={selectedPost.image}
                alt={selectedPost.imageAlt}
                fill
                className="object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#321019]/90 text-[#FFF5E6] border border-[#D99A32] flex items-center justify-center hover:bg-[#4B101D]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D99A32] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isEn ? selectedPost.categoryEn : selectedPost.categoryTa}</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#4B101D] leading-tight mb-5">
                {isEn ? selectedPost.titleEn : selectedPost.titleTa}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#6B4535] leading-relaxed">
                {(isEn ? selectedPost.contentEn : selectedPost.contentTa).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#D99A32]/30 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/online-reading"
                  className="btn-primary-burgundy px-6 py-2.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <span>{isEn ? "Book Your Nadi Reading" : "நாடி முன்பதிவு செய்ய"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="text-xs font-bold uppercase tracking-wider text-[#6B4535] hover:text-[#4B101D]"
                >
                  {isEn ? "Close" : "மூடு"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
