export type AppView = 'WELCOME' | 'JOURNEY' | 'THANK_YOU' | 'ADMIN';

export type BoxNumber = 1 | 2 | 3 | 4 | 5;

export type BoxQuestionType = 'choice_with_other' | 'choice' | 'text' | 'message';

export interface GiftBoxOption {
  id: string;
  label: string;
  allowsCustomText?: boolean;
  customPlaceholder?: string;
}

export interface GiftBoxConfig {
  id: BoxNumber;
  title: string;
  subtitle: string;
  prompt?: string;
  question?: string;
  type: BoxQuestionType;
  options?: GiftBoxOption[];
  placeholder?: string;
  letterBody?: string;
  accent: 'pink' | 'sage' | 'cream' | 'blush' | 'rose';
  ribbonColor: string;
  boxColor: string;
  lidColor: string;
  skipLabel?: string;
}

export interface BoxAnswer {
  boxId: BoxNumber;
  questionTitle: string;
  questionText: string;
  selectedOption?: string;
  customText?: string;
  skipped: boolean;
  updatedAt: string;
}

export interface LocalPreviewSubmission {
  id: string;
  submittedAt: string;
  answers: Partial<Record<BoxNumber, BoxAnswer>>;
  source: 'local_preview_only';
}
