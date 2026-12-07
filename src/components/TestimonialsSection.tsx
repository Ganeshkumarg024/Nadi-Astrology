"use client";

import { localizedText } from "@/utils/localization";
import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Send, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

type CommunityReview = {
  id: number;
  name: string;
  body: string;
  rating: number;
};

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const [reviewStart, setReviewStart] = useState(0);
  const [communityReviews, setCommunityReviews] = useState<CommunityReview[]>([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewNotice, setReviewNotice] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [publicConsent, setPublicConsent] = useState(false);
  const [reviewServiceStatus, setReviewServiceStatus] = useState<"loading" | "ready" | "unavailable">("loading");

  useEffect(() => {
    let active = true;
    fetch("/api/reviews/", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          if (active) setReviewServiceStatus("unavailable");
          return;
        }
        const result: { reviews?: CommunityReview[] } = await response.json();
        if (active) {
          if (Array.isArray(result.reviews)) setCommunityReviews(result.reviews);
          setReviewServiceStatus("ready");
        }
      })
      .catch(() => { if (active) setReviewServiceStatus("unavailable"); });
    return () => { active = false; };
  }, []);

  const sampleReviews = [
    {
      name: "Priya S",
      quoteEn: "Very accurate predictions and helpful guidance. Truly blessed by Sage Agathiyar's words.",
      quoteTa: "மிகவும் துல்லியமான பலன்கள் மற்றும் பயனுள்ள வழிகாட்டுதல். அகத்தியரின் அருள் கிடைத்தது.",
      rating: 5,
    },
    {
      name: "Ramesh K",
      quoteEn: "A life-changing experience. Highly recommended for genuine Nadi Astrology and peaceful remedies.",
      quoteTa: "வாழ்க்கையையே மாற்றிய உன்னத அனுபவம். உண்மையான நாடி ஜோதிடத்திற்கு சிறந்த இடம்.",
      rating: 5,
    },
    {
      name: "Deepa M",
      quoteEn: "Professional and trustworthy service. Online audio consultation was crystal clear. Thank you!",
      quoteTa: "நம்பகமான மற்றும் பாரம்பரிய சேவை. ஆன்லைன் ஆடியோ ஆலோசனை மிகவும் பயனுள்ளதாக இருந்தது.",
      rating: 5,
    },
  ];

  const allReviews = [
    ...communityReviews.map((review) => ({
      name: review.name,
      quoteEn: review.body,
      quoteTa: review.body,
      rating: review.rating,
    })),
    ...sampleReviews,
  ];

  const submitReview = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const websiteTrap = new FormData(event.currentTarget).get("website");
    setIsSubmitting(true);
    setReviewNotice("");
    setReviewError("");
    try {
      const response = await fetch("/api/reviews/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: reviewName.trim(), body: reviewText.trim(), rating: reviewRating, publicConsent, website: websiteTrap }),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not submit your review.");

      setReviewStart(0);
      setReviewName("");
      setReviewText("");
      setReviewRating(5);
      setPublicConsent(false);
      setReviewNotice(localizedText(
        language,
        "Thank you. Your review was submitted and will appear after approval.",
        "நன்றி. உங்கள் மதிப்புரை சமர்ப்பிக்கப்பட்டது; ஒப்புதலுக்குப் பிறகு வெளியிடப்படும்.",
      ));
    } catch (error) {
      setReviewError(error instanceof Error ? error.message : localizedText(language, "We could not submit your review. Please try again later.", "மதிப்புரையைச் சமர்ப்பிக்க முடியவில்லை. பிறகு மீண்டும் முயற்சிக்கவும்."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="testimonials" className="relative border-b border-[#D99A32]/25 bg-[#FFF5E6] py-16 font-body sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-[#D99A32]">
            <span className="h-px w-8 bg-[#D99A32]/40" />
            <span className="text-lg">ॐ</span>
            <span className="h-px w-8 bg-[#D99A32]/40" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-[#4B101D] sm:text-4xl">
            {localizedText(language, "What Our Clients Say", "பக்தர்களின் நற்சான்றுகள்")}
          </h2>
          <p className="mt-2 text-sm text-[#6B4535] sm:text-base">
            {localizedText(language, "Real Stories. Real Guidance.", "உண்மையான பக்தர்களின் வாழ்க்கை அனுபவங்கள்")}
          </p>
        </div>

        <div className="relative flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setReviewStart((current) => (current + allReviews.length - 1) % allReviews.length)}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D99A32]/40 bg-white text-[#4B101D] shadow-sm transition-colors hover:bg-[#D99A32] hover:text-white sm:flex"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
            {allReviews.slice(0, Math.min(3, allReviews.length)).map((_, position) => {
              const idx = (reviewStart + position) % allReviews.length;
              const item = allReviews[idx];
              return (
                <article
                  key={`${item.name}-${idx}`}
                  className="card-ivory group flex flex-col justify-between bg-white p-6 text-left transition-all hover:-translate-y-1"
                >
                  <p className="mb-6 text-xs italic leading-relaxed text-[#6B4535] sm:text-sm">
                    &ldquo;{localizedText(language, item.quoteEn, item.quoteTa)}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 border-t border-[#D99A32]/20 pt-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#D99A32] bg-[#4B101D] text-xs font-bold text-[#D99A32]">
                      {item.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-[#4B101D]">{item.name}</h3>
                      <div className="mt-0.5 flex" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: item.rating }, (_, i) => (
                          <Star key={i} className="h-3 w-3 fill-[#D99A32] text-[#D99A32]" />
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setReviewStart((current) => (current + 1) % allReviews.length)}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D99A32]/40 bg-white text-[#4B101D] shadow-sm transition-colors hover:bg-[#D99A32] hover:text-white sm:flex"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-[#D99A32]/30 bg-white p-5 shadow-lg sm:p-8">
          <div className="mb-6 text-center">
            <h3 className="font-heading text-2xl font-bold text-[#4B101D]">
              {localizedText(language, "Share Your Experience", "உங்கள் அனுபவத்தைப் பகிருங்கள்")}
            </h3>
            <p className="mt-2 text-sm text-[#6B4535]">
              {localizedText(language, "Leave a rating and a short review.", "மதிப்பீடும் சுருக்கமான கருத்தும் பகிருங்கள்.")}
            </p>
          </div>

          {reviewServiceStatus === "loading" && (
            <p role="status" className="text-center text-sm text-[#6B4535]">
              {localizedText(language, "Connecting to the review service…", "மதிப்புரை சேவையுடன் இணைக்கிறது…")}
            </p>
          )}
          {reviewServiceStatus === "unavailable" && (
            <div role="status" className="rounded-2xl bg-[#FFF5E6] p-5 text-center">
              <p className="text-sm leading-relaxed text-[#6B4535]">
                {localizedText(language, "Online review submissions are temporarily unavailable. You can still share your experience with our team on WhatsApp.", "ஆன்லைன் மதிப்புரை சமர்ப்பிப்பு தற்காலிகமாகச் செயல்படவில்லை. உங்கள் அனுபவத்தை WhatsApp மூலம் எங்கள் குழுவுடன் பகிரலாம்.")}
              </p>
              <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent("I would like to share feedback about my Nadi reading.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#087F5B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066849] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A32]"
                >
                  {localizedText(language, "WhatsApp Sri Ganesh Raja", "ஸ்ரீ கணேஷ் ராஜாவுக்கு WhatsApp செய்யவும்")}
                </a>
                <a
                  href={`https://wa.me/${CLIENT_DATA.secondaryWhatsappNumber}?text=${encodeURIComponent("I would like to share feedback about my Nadi reading.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#087F5B]/40 bg-white px-5 py-2.5 text-sm font-semibold text-[#087F5B] transition hover:bg-[#EAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A32]"
                >
                  {localizedText(language, "WhatsApp our scholar", "எங்கள் அறிஞருக்கு WhatsApp செய்யவும்")}
                </a>
              </div>
            </div>
          )}

          {reviewServiceStatus === "ready" && <form onSubmit={submitReview} className="space-y-5">
            <div>
              <label htmlFor="review-name" className="mb-1.5 block text-sm font-semibold text-[#4B101D]">
                {localizedText(language, "Your name", "உங்கள் பெயர்")}
              </label>
              <input
                id="review-name"
                name="name"
                autoComplete="name"
                required
                maxLength={60}
                value={reviewName}
                onChange={(event) => setReviewName(event.target.value)}
                className="w-full rounded-xl border border-[#D99A32]/40 bg-[#FFFCF6] px-4 py-3 text-sm text-[#4B101D] outline-none focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/20"
              />
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-[#4B101D]">
                {localizedText(language, "Your rating", "உங்கள் மதிப்பீடு")}
              </legend>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <label
                    key={rating}
                    className="cursor-pointer rounded p-1 focus-within:outline-2 focus-within:outline-[#D99A32]"
                  >
                    <input
                      type="radio"
                      name="rating"
                      value={rating}
                      checked={reviewRating === rating}
                      onChange={() => setReviewRating(rating)}
                      aria-label={`${rating} ${localizedText(language, "stars", "நட்சத்திரங்கள்")}`}
                      className="sr-only"
                    />
                    <Star className={`h-7 w-7 ${rating <= reviewRating ? "fill-[#D99A32] text-[#D99A32]" : "text-[#D99A32]/40"}`} />
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="review-text" className="mb-1.5 block text-sm font-semibold text-[#4B101D]">
                {localizedText(language, "Your review", "உங்கள் கருத்து")}
              </label>
              <textarea
                id="review-text"
                name="review"
                required
                minLength={8}
                maxLength={500}
                rows={4}
                value={reviewText}
                onChange={(event) => setReviewText(event.target.value)}
                className="w-full resize-y rounded-xl border border-[#D99A32]/40 bg-[#FFFCF6] px-4 py-3 text-sm text-[#4B101D] outline-none focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/20"
              />
            </div>

            <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="review-website">Website</label>
              <input id="review-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <label className="flex items-start gap-3 text-sm leading-relaxed text-[#6B4535]">
              <input
                type="checkbox"
                required
                checked={publicConsent}
                onChange={(event) => setPublicConsent(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#4B101D]"
              />
              <span>{localizedText(language, "I agree that my name and review may be displayed publicly if approved.", "ஒப்புதல் கிடைத்தால் எனது பெயரும் மதிப்புரையும் பொதுவில் காட்டப்படலாம் என்பதை ஏற்கிறேன்.")}</span>
            </label>

            <p className="text-xs leading-relaxed text-[#80695A]">
              {localizedText(language, "Reviews are checked before publication. Only approved reviews are shown to visitors.", "வெளியிடுவதற்கு முன் மதிப்புரைகள் சரிபார்க்கப்படும். ஒப்புதல் பெற்ற மதிப்புரைகள் மட்டுமே பார்வையாளர்களுக்குக் காட்டப்படும்.")}
            </p>

            {reviewNotice && (
              <p role="status" className="text-sm font-semibold text-emerald-800">
                {reviewNotice}
              </p>
            )}
            {reviewError && <p role="alert" className="text-sm font-semibold text-red-700">{reviewError}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4B101D] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#321019] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A32] sm:w-auto"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? localizedText(language, "Submitting…", "சமர்ப்பிக்கிறது…") : localizedText(language, "Submit Review", "மதிப்புரையைச் சமர்ப்பிக்கவும்")}
            </button>
          </form>}
        </div>
      </div>
    </section>
  );
}
