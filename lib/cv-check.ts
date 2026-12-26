import type { BrandKit, CvCustomContent } from '@/types';
import { DEFAULT_CV } from '@/lib/i18n/cv-data';
import { countLetterPlaceholders } from '@/lib/i18n/letter-data';

/** Things worth a word before the CV leaves the browser. None of them blocks the download. */
export type CvIssue =
  | 'missingName'
  | 'missingContact'
  | 'sampleIdentity'
  | 'sampleContent'
  | 'placeholders'
  | 'dates'
  | 'sideOverflow';

const same = (a?: string, b?: string) => Boolean(a?.trim()) && a?.trim() === b?.trim();

/** Last four-digit year written in a date field ("Sept. 2020" -> 2020), or null. */
const yearOf = (text?: string): number | null => {
  const all = text?.match(/\b(?:19|20)\d{2}\b/g);
  return all ? Number(all[all.length - 1]) : null;
};

/** True only when both sides show a clear year and the end comes first. */
export function datesReversed(start?: string, end?: string): boolean {
  const a = yearOf(start);
  const b = yearOf(end);
  return a !== null && b !== null && a > b;
}

const SAMPLE_EMAIL = /@(?:[a-z-]+\.)*(?:exemple|example|beispiel|ejemplo|esempio|exemplo)\.[a-z]{2,}$/i;

/** Sample numbers end in six zeros or more, or use Ofcom's 07700 900xxx fiction range. */
const isSamplePhone = (phone?: string) => {
  const digits = (phone || '').replace(/\D/g, '');
  return /0{6,}$/.test(digits) || /^(?:0|44)7700900\d{3}$/.test(digits);
};

export function findCvIssues(kit: BrandKit, samples: CvCustomContent[], doc?: 'letter', sideOverflow = false): CvIssue[] {
  const cv = kit.cvContent;
  if (!cv) return ['sampleIdentity'];
  const issues: CvIssue[] = [];
  const all = [...Object.values(DEFAULT_CV), ...samples];

  if (!cv.fullName?.trim()) issues.push('missingName');
  if (![cv.email, cv.phone, cv.link].some((x) => x?.trim())) issues.push('missingContact');
  if (
    SAMPLE_EMAIL.test(cv.email?.trim() || '') ||
    isSamplePhone(cv.phone) ||
    all.some((s) => same(cv.fullName, s.fullName) || same(cv.link, s.link))
  ) {
    issues.push('sampleIdentity');
  }

  const identity = [cv.fullName, cv.jobTitle, cv.email, cv.phone, cv.city, cv.link].join('\n');
  const hasBrackets = (text: string) => /\[[^\]\n]{1,80}\]/.test(text);

  if (doc === 'letter') {
    if (hasBrackets(identity) || (kit.letterContent && countLetterPlaceholders(kit.letterContent) > 0)) issues.push('placeholders');
    return issues;
  }

  if (
    all.some(
      (s) =>
        same(cv.summary, s.summary) ||
        cv.experiences.some((e) => s.experiences.some((x) => same(e.company, x.company) && same(e.role, x.role))) ||
        cv.education.some((e) => s.education.some((x) => same(e.school, x.school) && same(e.degree, x.degree)))
    )
  ) {
    issues.push('sampleContent');
  }
  if (hasBrackets(identity) || hasBrackets(cv.summary || '')) issues.push('placeholders');
  if ([...cv.experiences, ...cv.education].some((x) => datesReversed(x.start, x.end))) issues.push('dates');
  if (sideOverflow) issues.push('sideOverflow');
  return issues;
}

/** Every ready-made example of the site (loaded only when a CV is about to be downloaded). */
export async function loadSampleCvs(): Promise<CvCustomContent[]> {
  try {
    const [fr, en] = await Promise.all([import('@/lib/cv-examples/fr'), import('@/lib/cv-examples/en')]);
    return [...fr.CV_EXAMPLES_FR, ...en.CV_EXAMPLES_EN].map((x) => x.cv);
  } catch {
    return [];
  }
}
