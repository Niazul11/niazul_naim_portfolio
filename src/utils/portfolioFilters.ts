import type { AppLanguage } from '../data/localization';
import type { ProjectCategory, ProjectItem, SkillLevel } from '../data/portfolioData';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Systems & 3D',
  'Research & ML',
];

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function countProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): number {
  return filterProjectsByCategory(projects, category).length;
}

export type PreferredReplyChannel = 'Email' | 'WhatsApp' | 'Phone Call';

export interface ContactFormInput {
  name: string;
  email: string;
  inquiryType?: string;
  preferredReply?: PreferredReplyChannel;
  includeCvBrief?: boolean;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  input: ContactFormInput,
  language: AppLanguage = 'en'
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const isBn = language === 'bn';

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = isBn
      ? 'অনুগ্রহ করে আপনার নাম লিখুন (কমপক্ষে ২টি অক্ষর)।'
      : 'Please enter your name (at least 2 characters).';
  }

  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = isBn
      ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
      : 'Please enter a valid email address.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = isBn
      ? 'অনুগ্রহ করে সংক্ষিপ্ত বিবরণ লিখুন (কমপক্ষে ১০টি অক্ষর)।'
      : 'Please include a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function isHoneypotTriggered(value?: string): boolean {
  return Boolean(value && value.trim().length > 0);
}

export function getSkillProficiencyDots(level: SkillLevel): number {
  switch (level) {
    case 'Advanced':
      return 3;
    case 'Intermediate':
      return 2;
    case 'Beginner':
    default:
      return 1;
  }
}

export function getRepoLanguageDotClass(language: string): string {
  switch (language.toLowerCase()) {
    case 'typescript':
      return 'bg-[var(--accent)]';
    case 'c++':
    case 'java':
      return 'bg-slate-600 dark:bg-slate-400';
    case 'shell':
      return 'bg-[var(--highlight)]';
    default:
      return 'bg-[var(--text-muted)]';
  }
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toLocalizedDigits(value: number, language: AppLanguage): string {
  const raw = String(value);
  if (language !== 'bn') return raw;
  return raw.replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

export function estimateProjectReadTimeMinutes(
  project: Pick<
    ProjectItem,
    'title' | 'subtitle' | 'summary' | 'problem' | 'solution' | 'architectureNote' | 'highlights' | 'challenges'
  >,
  wordsPerMinute = 140
): number {
  const chunks = [
    project.title,
    project.subtitle,
    project.summary,
    project.problem,
    project.solution,
    project.architectureNote,
    ...project.highlights,
    ...project.challenges,
  ];
  const wordCount = chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const rate = wordsPerMinute > 0 ? wordsPerMinute : 140;
  return Math.max(1, Math.ceil(wordCount / rate));
}

export function formatProjectReadTime(
  project: Pick<
    ProjectItem,
    'title' | 'subtitle' | 'summary' | 'problem' | 'solution' | 'architectureNote' | 'highlights' | 'challenges'
  >,
  language: AppLanguage = 'en'
): string {
  const minutes = estimateProjectReadTimeMinutes(project);
  return language === 'bn'
    ? `${toLocalizedDigits(minutes, 'bn')} মিনিট পাঠ`
    : `${minutes} min read`;
}

export function splitWelcomeWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

export interface TypewriterState {
  phraseIndex: number;
  charCount: number;
  isDeleting: boolean;
}

export function stepTypewriterState(
  state: TypewriterState,
  phrases: string[]
): { next: TypewriterState; delayMs: number } {
  if (phrases.length === 0) {
    return { next: { phraseIndex: 0, charCount: 0, isDeleting: false }, delayMs: 1000 };
  }
  const safeIndex = state.phraseIndex % phrases.length;
  const activePhrase = phrases[safeIndex] ?? '';

  if (!state.isDeleting) {
    if (state.charCount < activePhrase.length) {
      const nextCount = state.charCount + 1;
      const reachedEnd = nextCount >= activePhrase.length;
      return {
        next: { phraseIndex: safeIndex, charCount: nextCount, isDeleting: false },
        delayMs: reachedEnd ? 1700 : 58,
      };
    }
    return {
      next: { phraseIndex: safeIndex, charCount: state.charCount, isDeleting: true },
      delayMs: 36,
    };
  }

  if (state.charCount > 0) {
    return {
      next: { phraseIndex: safeIndex, charCount: state.charCount - 1, isDeleting: true },
      delayMs: 32,
    };
  }

  return {
    next: {
      phraseIndex: (safeIndex + 1) % phrases.length,
      charCount: 0,
      isDeleting: false,
    },
    delayMs: 220,
  };
}

