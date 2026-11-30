import type { CSSProperties } from "react";

const zodiacSigns = [
  { symbol: "♈︎", name: "Aries" },
  { symbol: "♉︎", name: "Taurus" },
  { symbol: "♊︎", name: "Gemini" },
  { symbol: "♋︎", name: "Cancer" },
  { symbol: "♌︎", name: "Leo" },
  { symbol: "♍︎", name: "Virgo" },
  { symbol: "♎︎", name: "Libra" },
  { symbol: "♏︎", name: "Scorpio" },
  { symbol: "♐︎", name: "Sagittarius" },
  { symbol: "♑︎", name: "Capricorn" },
  { symbol: "♒︎", name: "Aquarius" },
  { symbol: "♓︎", name: "Pisces" },
];

function SignTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="zodiac-drift-track" role={duplicate ? undefined : "list"} aria-hidden={duplicate || undefined}>
      {zodiacSigns.map(({ symbol, name }, index) => (
        <div
          className="zodiac-drift-item"
          key={name}
          style={{ "--sign-index": index } as CSSProperties}
          role={duplicate ? undefined : "listitem"}
        >
          <span className="zodiac-drift-orb" aria-hidden="true">{symbol}</span>
          <span className="zodiac-drift-name">{name}</span>
        </div>
      ))}
    </div>
  );
}

export default function ZodiacDriftBand() {
  return (
    <section className="zodiac-drift-section" aria-label="The twelve zodiac signs">
      <div className="zodiac-drift-stars" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E8B959]">Celestial Pathways</p>
          <h2 className="mt-1 font-heading text-lg sm:text-xl font-semibold text-[#FFF5E6]">The Twelve Zodiac Signs</h2>
        </div>
        <div className="zodiac-drift-window" role="group" aria-label="Aries through Pisces">
          <div className="zodiac-drift-marquee">
            <SignTrack />
            <SignTrack duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}

