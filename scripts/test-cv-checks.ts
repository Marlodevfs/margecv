/** Download checks, page breaks and month grids: pure logic, no browser. */
import type { BrandKit, CvCustomContent } from '../types';
import { datesReversed, findCvIssues } from '../lib/cv-check';
import { monthGrid } from '../lib/month-grid';
import { getDefaultCvContent } from '../lib/use-brand-kit';
import { CV_EXAMPLES_FR } from '../lib/cv-examples/fr';
import { CV_EXAMPLES_EN } from '../lib/cv-examples/en';

let failed = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(`  ${ok ? 'PASS' : 'FAIL'}: ${name}${ok ? '' : ` got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};
const kit = (cv: CvCustomContent) => ({ cvContent: cv }) as BrandKit;
const samples = [...CV_EXAMPLES_FR, ...CV_EXAMPLES_EN].map((x) => x.cv);

const real: CvCustomContent = {
  layout: 'sidebar', fullName: 'Zoe Testeuse', jobTitle: 'Technicienne', email: 'zoe@testeuse.net', phone: '06 12 34 56 78',
  city: 'Nantes', link: '', photoUrl: null, summary: 'Technicienne méthodique.',
  experiences: [{ role: 'Technicienne', company: 'Atelier Nord', location: '', start: 'Sept. 2020', end: 'Aujourd’hui', details: '' }],
  education: [{ degree: 'BTS', school: 'Lycée X', start: '2018', end: '2020', details: '' }],
  skills: [], languages: [], interests: '',
};
eq('a real CV raises nothing', findCvIssues(kit(real), samples), []);
eq('blank CV', findCvIssues(kit({ ...real, fullName: ' ', email: '', phone: '', summary: '', experiences: [], education: [] }), samples), ['missingName', 'missingContact']);
eq('phone alone is a contact', findCvIssues(kit({ ...real, email: '' }), samples), []);
eq('reversed dates', findCvIssues(kit({ ...real, experiences: [{ ...real.experiences[0], start: '2030', end: '2020' }] }), samples), ['dates']);
for (const lang of ['fr', 'en', 'de', 'es', 'it', 'pt'] as const) {
  eq(`${lang} sample, only the name replaced`, findCvIssues(kit({ ...getDefaultCvContent(lang), fullName: 'Zoe' }), samples), ['sampleIdentity', 'sampleContent']);
}
eq('every job example is caught after a name change', samples.filter((s) => {
  const found = findCvIssues(kit({ ...s, fullName: 'Zoe' }), samples);
  return !(found.includes('sampleIdentity') || found.includes('placeholders')) || !found.includes('sampleContent');
}).length, 0);
eq('open-ended and same-year dates are fine', [datesReversed('2020', ''), datesReversed('2020', 'Présent'), datesReversed('06/2020', '09/2020')], [false, false, false]);

eq('December 2026 starts on a Tuesday', monthGrid(2026, 11)[0], [0, 1, 2, 3, 4, 5, 6]);
eq('February 2027 fits in 4 weeks', monthGrid(2027, 1).map((w) => w.filter(Boolean).length), [7, 7, 7, 7]);
eq('August 2027 needs 6 weeks', monthGrid(2027, 7).length, 6);
eq('February 2028 is a leap month', Math.max(...monthGrid(2028, 1).flat()), 29);
eq('Sunday start', monthGrid(2026, 11, 'sunday')[0], [0, 0, 1, 2, 3, 4, 5]);

if (failed) process.exit(1);
