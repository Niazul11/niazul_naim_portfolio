import type { AppLanguage } from '../data/localization';
import type { ContactFormInput } from './portfolioFilters';

export type CommandGroup = 'navigate' | 'projects' | 'actions';

export interface CommandPaletteEntry {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: string[];
  shortcut?: string;
}

export function filterCommandItems(
  items: CommandPaletteEntry[],
  query: string
): CommandPaletteEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter((item) => {
    const haystack = [item.title, item.subtitle, ...item.keywords]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function wrapCommandIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

export function formatInquiryText(
  input: ContactFormInput,
  language: AppLanguage = 'en'
): string {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const inquiryType = input.inquiryType?.trim();
  const preferredReply = input.preferredReply;
  const includeCvBrief = Boolean(input.includeCvBrief);

  if (language === 'bn') {
    const lines = [`প্রেরক: ${name}`, `ইমেইল: ${email}`];
    if (inquiryType) lines.push(`বিষয়: ${inquiryType}`);
    if (preferredReply) lines.push(`উত্তরের পছন্দের মাধ্যম: ${preferredReply}`);
    if (includeCvBrief) lines.push('অনুরোধ: টেকনিক্যাল সিভি ও সময়সূচি সংযুক্ত করুন');
    lines.push('', 'বার্তা:', message);
    return lines.join('\n');
  }

  const lines = [`From: ${name}`, `Email: ${email}`];
  if (inquiryType) lines.push(`Inquiry Type: ${inquiryType}`);
  if (preferredReply) lines.push(`Preferred Channel: ${preferredReply}`);
  if (includeCvBrief) lines.push('Attachment Request: Include Technical CV Dossier & Availability');
  lines.push('', 'Message:', message);
  return lines.join('\n');
}
