"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/types";

type LegalKind = "privacy" | "terms";
type LegalCopy = { title: string; intro: string; sections: { title: string; body: string }[] };

const copy: Record<LegalKind, Record<Language, LegalCopy>> = {
  privacy: {
    en: { title: "Privacy Policy", intro: "Your consultation details stay in your browser until you choose to continue in WhatsApp.", sections: [
      { title: "Information you enter", body: "The consultation form can include your name, date of birth, phone number, preferred language, consultation mode, question, and a thumbprint photo. The site uses the photo only to show a local preview; it does not upload it to this website or automatically attach it to WhatsApp." },
      { title: "When you continue to WhatsApp", body: "If you choose Continue on WhatsApp, the site opens WhatsApp with the text you entered. You decide whether to send that message and must attach any thumbprint image yourself. WhatsApp then handles information you send under its own privacy terms." },
      { title: "Contact and your choices", body: "For questions about a consultation or information you sent directly to us, contact gaaneshraja100@gmail.com or call +91 96776 22205." },
    ] },
    ta: { title: "தனியுரிமைக் கொள்கை", intro: "வாட்ஸ்அப்பில் தொடர நீங்கள் தேர்வு செய்யும் வரை, ஆலோசனை விவரங்கள் உங்கள் உலாவியிலேயே இருக்கும்.", sections: [
      { title: "நீங்கள் உள்ளிடும் தகவல்கள்", body: "ஆலோசனைப் படிவத்தில் பெயர், பிறந்த தேதி, தொலைபேசி எண், விருப்ப மொழி, ஆலோசனை முறை, கேள்வி மற்றும் கைரேகைப் படம் இருக்கலாம். படம் உலாவியில் முன்னோட்டமாக மட்டும் காட்டப்படும்; இந்த இணையதளத்திற்கு பதிவேற்றப்படுவதில்லை, வாட்ஸ்அப்பிலும் தானாக இணைக்கப்படுவதில்லை." },
      { title: "வாட்ஸ்அப்பில் தொடரும்போது", body: "வாட்ஸ்அப்பில் தொடர என்பதைத் தேர்ந்தெடுத்தால், நீங்கள் உள்ளிட்ட உரையுடன் வாட்ஸ்அப் திறக்கும். செய்தியை அனுப்புவது உங்கள் விருப்பம்; கைரேகைப் படத்தை நீங்களே இணைக்க வேண்டும். அனுப்பிய தகவல்களை வாட்ஸ்அப் அதன் தனியுரிமை விதிகளின்படி கையாளும்." },
      { title: "தொடர்பு மற்றும் உங்கள் தேர்வுகள்", body: "இந்த நிலையான இணையதளத்தில் முன்பதிவு தரவுத்தளமோ படிவத் தரவு சேமிப்பகமோ இல்லை. ஆலோசனை அல்லது நீங்கள் நேரடியாக அனுப்பிய தகவல்கள் குறித்து gaaneshraja100@gmail.com என்ற மின்னஞ்சல் அல்லது +91 96776 22205 என்ற எண்ணில் தொடர்புகொள்ளவும்." },
    ] },
    hi: { title: "गोपनीयता नीति", intro: "WhatsApp पर आगे बढ़ने का विकल्प चुनने तक आपकी परामर्श जानकारी आपके ब्राउज़र में रहती है।", sections: [
      { title: "आपके द्वारा दर्ज जानकारी", body: "परामर्श फ़ॉर्म में नाम, जन्मतिथि, फ़ोन नंबर, पसंदीदा भाषा, परामर्श का तरीका, प्रश्न और अंगूठे के निशान की तस्वीर शामिल हो सकती है। तस्वीर केवल आपके ब्राउज़र में पूर्वावलोकन के लिए उपयोग होती है; यह वेबसाइट पर अपलोड नहीं होती और WhatsApp में अपने आप संलग्न नहीं होती।" },
      { title: "WhatsApp पर आगे बढ़ने पर", body: "‘WhatsApp पर जारी रखें’ चुनने पर आपके दर्ज पाठ के साथ WhatsApp खुलता है। संदेश भेजना आपका निर्णय है और अंगूठे की तस्वीर आपको स्वयं संलग्न करनी होगी। WhatsApp आपके भेजे हुए डेटा को अपनी गोपनीयता शर्तों के अनुसार संभालता है।" },
      { title: "संपर्क और आपके विकल्प", body: "इस स्थिर वेबसाइट में बुकिंग डेटाबेस या फ़ॉर्म सबमिशन सर्वर नहीं है। परामर्श या हमें सीधे भेजी गई जानकारी के बारे में gaaneshraja100@gmail.com पर ईमेल करें या +91 96776 22205 पर कॉल करें।" },
    ] },
    te: { title: "గోప్యతా విధానం", intro: "WhatsAppలో కొనసాగాలని మీరు ఎంచుకునే వరకు మీ సంప్రదింపు వివరాలు మీ బ్రౌజర్‌లోనే ఉంటాయి.", sections: [
      { title: "మీరు నమోదు చేసే సమాచారం", body: "సంప్రదింపు ఫారమ్‌లో పేరు, పుట్టిన తేదీ, ఫోన్ నంబర్, ఇష్టమైన భాష, సంప్రదింపు విధానం, ప్రశ్న, బొటనవేలు ముద్ర ఫోటో ఉండవచ్చు. ఫోటో బ్రౌజర్‌లో ప్రివ్యూ కోసం మాత్రమే ఉపయోగించబడుతుంది; ఈ వెబ్‌సైట్‌కు అప్‌లోడ్ కాదు, WhatsAppకు ఆటోమేటిక్‌గా జతచేయబడదు." },
      { title: "WhatsAppలో కొనసాగించినప్పుడు", body: "WhatsAppలో కొనసాగించండి ఎంచుకుంటే, మీరు నమోదు చేసిన వచనంతో WhatsApp తెరుచుకుంటుంది. సందేశం పంపాలా అనేది మీ నిర్ణయం; బొటనవేలు ఫోటోను మీరే జతచేయాలి. మీరు పంపిన సమాచారాన్ని WhatsApp తన గోప్యతా నిబంధనల ప్రకారం నిర్వహిస్తుంది." },
      { title: "సంప్రదింపు మరియు మీ ఎంపికలు", body: "ఈ స్థిర వెబ్‌సైట్‌లో బుకింగ్ డేటాబేస్ లేదా ఫారమ్ సమర్పణ సర్వర్ లేదు. సంప్రదింపు లేదా మీరు నేరుగా పంపిన సమాచారం గురించి gaaneshraja100@gmail.comకు ఇమెయిల్ చేయండి లేదా +91 96776 22205కు కాల్ చేయండి." },
    ] },
    ml: { title: "സ്വകാര്യതാ നയം", intro: "WhatsApp വഴി തുടരാൻ നിങ്ങൾ തിരഞ്ഞെടുക്കുന്നതുവരെ നിങ്ങളുടെ കൺസൾട്ടേഷൻ വിവരങ്ങൾ ബ്രൗസറിൽ തന്നെ തുടരും.", sections: [
      { title: "നിങ്ങൾ നൽകുന്ന വിവരങ്ങൾ", body: "കൺസൾട്ടേഷൻ ഫോമിൽ പേര്, ജനനത്തീയതി, ഫോൺ നമ്പർ, തിരഞ്ഞെടുത്ത ഭാഷ, കൺസൾട്ടേഷൻ രീതി, ചോദ്യം, വിരലടയാള ചിത്രം എന്നിവ ഉൾപ്പെടാം. ചിത്രം ബ്രൗസറിൽ പ്രിവ്യൂ കാണിക്കാൻ മാത്രമാണ് ഉപയോഗിക്കുന്നത്; ഈ സൈറ്റിലേക്ക് അപ്‌ലോഡ് ചെയ്യുകയോ WhatsApp-ിൽ സ്വയം ചേർക്കുകയോ ഇല്ല." },
      { title: "WhatsApp-ിൽ തുടരുമ്പോൾ", body: "WhatsApp-ിൽ തുടരുക തിരഞ്ഞെടുക്കുമ്പോൾ നിങ്ങൾ നൽകിയ വാചകത്തോടെ WhatsApp തുറക്കും. സന്ദേശം അയക്കണോ എന്നത് നിങ്ങളുടെ തീരുമാനമാണ്; വിരലടയാള ചിത്രം നിങ്ങൾ തന്നെ ചേർക്കണം. നിങ്ങൾ അയക്കുന്ന വിവരങ്ങൾ WhatsApp-ിന്റെ സ്വന്തം സ്വകാര്യതാ നിബന്ധനകൾ പ്രകാരം കൈകാര്യം ചെയ്യും." },
      { title: "ബന്ധപ്പെടലും നിങ്ങളുടെ തിരഞ്ഞെടുപ്പുകളും", body: "ഈ സ്റ്റാറ്റിക് വെബ്സൈറ്റിൽ ബുക്കിംഗ് ഡാറ്റാബേസോ ഫോം സമർപ്പണ സെർവറോ ഇല്ല. കൺസൾട്ടേഷനെക്കുറിച്ചോ നിങ്ങൾ നേരിട്ട് അയച്ച വിവരങ്ങളെക്കുറിച്ചോ gaaneshraja100@gmail.com-ൽ ഇമെയിൽ ചെയ്യുക അല്ലെങ്കിൽ +91 96776 22205-ൽ വിളിക്കുക." },
    ] },
  },
  terms: {
    en: { title: "Terms & Conditions", intro: "Please review these notes before requesting a Nadi consultation.", sections: [
      { title: "Nature of guidance", body: "Nadi readings and remedies are offered as traditional spiritual and personal guidance. They are not a substitute for professional medical, legal, financial, or mental-health advice, and no particular outcome is promised or guaranteed." },
      { title: "Requests and appointments", body: "A form submission opens WhatsApp with a draft message; it does not itself create or confirm an appointment. A visit or remote session is arranged only after direct confirmation with the center. Any fees, timing, and service details are confirmed during that conversation." },
      { title: "Your responsibility", body: "You choose what information to share and are responsible for checking that it is accurate. Do not send sensitive details or images unless you are comfortable sharing them through WhatsApp. For help, email gaaneshraja100@gmail.com or call +91 96776 22205." },
    ] },
    ta: { title: "விதிமுறைகள் மற்றும் நிபந்தனைகள்", intro: "நாடி ஆலோசனையைக் கோருவதற்கு முன் இந்தக் குறிப்புகளைப் படிக்கவும்.", sections: [
      { title: "வழிகாட்டுதலின் தன்மை", body: "நாடி வாசிப்பும் பரிகாரங்களும் பாரம்பரிய ஆன்மிக மற்றும் தனிப்பட்ட வழிகாட்டுதலாக வழங்கப்படுகின்றன. அவை மருத்துவம், சட்டம், நிதி அல்லது மனநல நிபுணர் ஆலோசனைக்கு மாற்றாகாது; குறிப்பிட்ட பலன் உறுதியளிக்கப்படுவதில்லை." },
      { title: "கோரிக்கைகள் மற்றும் முன்பதிவுகள்", body: "படிவத்தைத் தொடர்வது முன் நிரப்பப்பட்ட செய்தியுடன் வாட்ஸ்அப்பைத் திறக்கும்; அது தானாகவே முன்பதிவை உருவாக்கவோ உறுதிப்படுத்தவோ செய்யாது. மையத்துடன் நேரடியாக உறுதிப்படுத்திய பின்பே நேரடி அல்லது தொலைநிலை ஆலோசனை ஏற்பாடு செய்யப்படும். கட்டணம், நேரம் மற்றும் சேவை விவரங்கள் அந்த உரையாடலில் உறுதி செய்யப்படும்." },
      { title: "உங்கள் பொறுப்பு", body: "எந்த தகவலைப் பகிர்வது என்பதை நீங்களே தேர்வு செய்து, அது சரியானதா எனச் சரிபார்க்க வேண்டும். வாட்ஸ்அப்பில் பகிர விரும்பாத ரகசிய விவரங்கள் அல்லது படங்களை அனுப்ப வேண்டாம். உதவிக்கு gaaneshraja100@gmail.com அல்லது +91 96776 22205-ஐ தொடர்புகொள்ளவும்." },
    ] },
    hi: { title: "नियम और शर्तें", intro: "नाड़ी परामर्श का अनुरोध करने से पहले कृपया ये बातें पढ़ें।", sections: [
      { title: "मार्गदर्शन का स्वरूप", body: "नाड़ी पाठ और उपाय पारंपरिक आध्यात्मिक एवं व्यक्तिगत मार्गदर्शन के रूप में दिए जाते हैं। वे चिकित्सकीय, कानूनी, वित्तीय या मानसिक स्वास्थ्य सलाह का विकल्प नहीं हैं; किसी परिणाम का वादा या गारंटी नहीं दी जाती।" },
      { title: "अनुरोध और अपॉइंटमेंट", body: "फ़ॉर्म आगे बढ़ाने पर संदेश का मसौदा WhatsApp में खुलता है; इससे अपॉइंटमेंट अपने आप बनता या पक्का नहीं होता। केंद्र से सीधे पुष्टि होने के बाद ही मुलाक़ात या ऑनलाइन सत्र तय होगा। शुल्क, समय और सेवा की जानकारी बातचीत में पक्की की जाएगी।" },
      { title: "आपकी ज़िम्मेदारी", body: "आप तय करते हैं कि कौन-सी जानकारी साझा करनी है और उसकी शुद्धता जाँचने के ज़िम्मेदार हैं। WhatsApp पर साझा करने में सहज न हों तो संवेदनशील जानकारी या तस्वीरें न भेजें। सहायता के लिए gaaneshraja100@gmail.com पर ईमेल या +91 96776 22205 पर कॉल करें।" },
    ] },
    te: { title: "నిబంధనలు మరియు షరతులు", intro: "నాడి సంప్రదింపును కోరే ముందు ఈ వివరాలను చదవండి.", sections: [
      { title: "మార్గదర్శకత్వ స్వరూపం", body: "నాడి పఠనాలు, పరిహారాలు సంప్రదాయ ఆధ్యాత్మిక మరియు వ్యక్తిగత మార్గదర్శకత్వంగా అందించబడతాయి. ఇవి వైద్య, న్యాయ, ఆర్థిక లేదా మానసిక ఆరోగ్య నిపుణుల సలహాకు ప్రత్యామ్నాయం కావు; నిర్దిష్ట ఫలితానికి హామీ ఇవ్వబడదు." },
      { title: "అభ్యర్థనలు మరియు అపాయింట్‌మెంట్లు", body: "ఫారమ్ కొనసాగిస్తే ముందుగా నింపిన సందేశంతో WhatsApp తెరుచుకుంటుంది; దాంతో అపాయింట్‌మెంట్ స్వయంగా బుక్ లేదా నిర్ధారించబడదు. కేంద్రం నుంచి నేరుగా నిర్ధారణ తర్వాతే ప్రత్యక్ష లేదా ఆన్‌లైన్ సమావేశం ఏర్పాటు అవుతుంది. ఫీజులు, సమయం, సేవ వివరాలు ఆ సంభాషణలో నిర్ధారించబడతాయి." },
      { title: "మీ బాధ్యత", body: "ఏ సమాచారాన్ని పంచుకోవాలో మీరే నిర్ణయించి, అది సరిగ్గా ఉందో చూసుకోవాలి. WhatsApp ద్వారా పంచుకోవడంలో మీకు సౌకర్యం లేని సున్నితమైన వివరాలు లేదా ఫోటోలను పంపవద్దు. సహాయం కోసం gaaneshraja100@gmail.comకు ఇమెయిల్ చేయండి లేదా +91 96776 22205కు కాల్ చేయండి." },
    ] },
    ml: { title: "നിബന്ധനകളും വ്യവസ്ഥകളും", intro: "നാഡി കൺസൾട്ടേഷൻ അഭ്യർത്ഥിക്കുന്നതിന് മുമ്പ് ഈ കുറിപ്പുകൾ വായിക്കുക.", sections: [
      { title: "മാർഗ്ഗനിർദ്ദേശത്തിന്റെ സ്വഭാവം", body: "നാഡി വായനയും പരിഹാരങ്ങളും പരമ്പരാഗത ആത്മീയവും വ്യക്തിപരവുമായ മാർഗ്ഗനിർദ്ദേശമായി നൽകുന്നു. ഇവ മെഡിക്കൽ, നിയമ, സാമ്പത്തിക, മാനസികാരോഗ്യ വിദഗ്ധരുടെ ഉപദേശത്തിന് പകരമല്ല; പ്രത്യേക ഫലത്തിന് ഉറപ്പോ വാഗ്ദാനമോ നൽകുന്നില്ല." },
      { title: "അഭ്യർത്ഥനകളും അപ്പോയിന്റ്മെന്റുകളും", body: "ഫോം തുടരുമ്പോൾ തയ്യാറാക്കിയ സന്ദേശത്തോടെ WhatsApp തുറക്കും; അതിലൂടെ മാത്രം അപ്പോയിന്റ്മെന്റ് ഉണ്ടാകുകയോ സ്ഥിരീകരിക്കപ്പെടുകയോ ഇല്ല. കേന്ദ്രവുമായി നേരിട്ട് സ്ഥിരീകരിച്ച ശേഷമേ നേരിട്ടുള്ളതോ ഓൺലൈൻതോ ആയ സെഷൻ ക്രമീകരിക്കൂ. ഫീസ്, സമയം, സേവന വിശദാംശങ്ങൾ ആ സംഭാഷണത്തിൽ ഉറപ്പാക്കും." },
      { title: "നിങ്ങളുടെ ഉത്തരവാദിത്തം", body: "ഏത് വിവരങ്ങൾ പങ്കിടണമെന്ന് നിങ്ങൾ തീരുമാനിക്കുകയും അവ ശരിയാണെന്ന് പരിശോധിക്കുകയും വേണം. WhatsApp വഴി പങ്കിടാൻ സമ്മതമില്ലാത്ത രഹസ്യവിവരങ്ങളോ ചിത്രങ്ങളോ അയക്കരുത്. സഹായത്തിന് gaaneshraja100@gmail.com-ൽ ഇമെയിൽ ചെയ്യുക അല്ലെങ്കിൽ +91 96776 22205-ൽ വിളിക്കുക." },
    ] },
  },
};

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const { language } = useLanguage();
  const content = copy[kind][language];
  const counts = {
    en: "We count taps on phone and WhatsApp links, including continuing to WhatsApp from the form. The counter stores only daily totals by channel, without form details or visitor identifiers.",
    ta: "அழைப்பு மற்றும் WhatsApp இணைப்புகளை அழுத்திய எண்ணிக்கையை மட்டும் தினமும் தனித்தனியாகச் சேமிக்கிறோம். படிவத்திலிருந்து WhatsApp செல்லும் முறையும் இதில் அடங்கும். இந்தக் கணக்கில் படிவ விவரங்களையோ பயனர் அடையாளத்தையோ சேமிப்பதில்லை.",
    hi: "हम कॉल और WhatsApp लिंक पर क्लिक की दैनिक संख्या अलग-अलग रखते हैं। इसमें फ़ॉर्म से WhatsApp खोलना भी शामिल है। इस गिनती में फ़ॉर्म की जानकारी या उपयोगकर्ता की पहचान नहीं रखी जाती।",
    te: "ఫారం నుంచి WhatsApp తెరవడంతో సహా కాల్, WhatsApp క్లిక్‌ల రోజువారీ సంఖ్యలను విడిగా ఉంచుతాము. ఈ లెక్కల్లో ఫారం వివరాలు లేదా వినియోగదారు గుర్తింపు నిల్వ చేయము.",
    ml: "ഫോമിൽ നിന്ന് WhatsApp തുറക്കുന്നതുൾപ്പെടെ കോൾ, WhatsApp ക്ലിക്കുകളുടെ പ്രതിദിന എണ്ണം പ്രത്യേകം സൂക്ഷിക്കുന്നു. ഈ കണക്കിൽ ഫോം വിവരങ്ങളോ ഉപയോക്തൃ തിരിച്ചറിയൽ വിവരങ്ങളോ സൂക്ഷിക്കുന്നില്ല.",
  };

  return (
    <section className="bg-[#FFF5E6] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#B56D16]">Sri Agathiya Maha Siva Nadi Jothida Nilayam</p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-[#4B101D] sm:text-4xl">{content.title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6B4535] sm:text-base">{content.intro}{kind === "privacy" && " " + counts[language]}</p>
        </header>
        <div className="space-y-4">
          {content.sections.map((section) => (
            <article key={section.title} className="card-ivory rounded-2xl p-5 sm:p-7">
              <h2 className="font-heading text-lg font-bold text-[#4B101D]">{section.title}</h2>
              <p className="mt-2 text-sm leading-7 text-[#6B4535]">{section.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-[#6B4535]">
          <Link className="font-bold text-[#4B101D] underline decoration-[#D99A32] underline-offset-4 hover:text-[#B56D16]" href="/contact/">Contact the center</Link>
        </p>
      </div>
    </section>
  );
}
