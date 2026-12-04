export type Language = 'en' | 'ta' | 'hi' | 'te' | 'ml';

export interface KandamInfo {
  id: number | string;
  number: string;
  titleEn: string;
  titleTa: string;
  subEn: string;
  subTa: string;
  descEn: string;
  descTa: string;
  category: 'general' | 'personal' | 'career' | 'special';
  highlightsEn: string[];
  highlightsTa: string[];
}

export interface FAQItem {
  questionEn: string;
  questionTa: string;
  answerEn: string;
  answerTa: string;
}

export interface ContactInfo {
  centerNameEn: string;
  centerNameTa: string;
  astrologerEn: string;
  astrologerTa: string;
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  addressEn: string;
  addressTa: string;
  googleMapEmbedUrl: string;
  whatsappNumber: string;
  secondaryWhatsappNumber: string;
}
