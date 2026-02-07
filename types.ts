export type ExamLevel = "Professional" | "Sub-Professional";
export type Category =
  | "Numerical"
  | "Verbal"
  | "Analytical"
  | "General Info"
  | "Clerical Ability";

export interface Question {
  id: string;
  category: Category;
  level: ExamLevel | "Both";
  language?: "English" | "Filipino";
  question: string;
  imageUrl?: string; // Optional image URL for visual questions
  options: string[];
  correctAnswer: number; // index of options
  explanation: string;
}

export interface ExamResult {
  id: string;
  userId?: string; // Owner of the result
  date: number;
  level: ExamLevel;
  score: number;
  totalQuestions: number;
  categoryScores: Record<Category, { correct: number; total: number }>;
  answeredQuestionIds?: string[]; // IDs of questions answered in this exam
  history?: {
    questionId: string;
    userAnswer: number; // index in shuffled options
    correctAnswer: number; // index in shuffled options
    shuffledOptions: string[];
  }[];
}

export interface ReferenceItem {
  id: string;
  category: Category;
  level: ExamLevel | "Both";
  title: string;
  content: string[];
  tips?: string[];
}

export type View =
  | "DASHBOARD"
  | "QUIZ"
  | "RESULTS"
  | "STUDY"
  | "BRAINBOX"
  | "LEVEL_SELECT"
  | "EXAM_MODE_SELECT"
  | "PRICING"
  | "CALENDAR"
  | "HISTORY"
  | "REVIEW"
  | "SETTINGS"
  | "ADMIN"
  | "ONBOARDING"
  | "DICTIONARY"
  | "ENGLISH_LESSON"
  | "BOOKMARKS"
  | "GUIDE";

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isPremium: boolean;
  premiumExpiry?: number | null; // Timestamp of expiry, or null for Lifetime
  isAdmin?: boolean;
}

export interface Artifact {
  id: string;
  html: string;
  status: "streaming" | "complete" | "error";
  styleName: string;
}

// Dictionary Types
export interface DictionaryDefinition {
  definition: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface DictionaryMeaning {
  partOfSpeech: string;
  definitions: DictionaryDefinition[];
  synonyms?: string[];
  antonyms?: string[];
}

export interface DictionaryResult {
  word: string;
  phonetic?: string;
  phonetics?: { text: string; audio?: string }[];
  meanings: DictionaryMeaning[];
  sourceUrls?: string[];
  source?: 'online' | 'offline'; // Added for tracking source
  // Extended fields for Offline/Enhanced mode
  history?: string;
  firstKnownUse?: string;
}

export type VocabularyItem = string | { word: string; synonyms: string[] };
