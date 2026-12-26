'use client';

import React from 'react';
import { BrandKit, CvCustomContent, DocumentLang } from '@/types';
import { getDefaultCvContent } from '@/lib/use-brand-kit';
import { CV_SECTION_LABELS, cvLines, cvPeriod } from '@/lib/i18n/cv-data';

interface CvTemplateProps {
  brandKit: BrandKit;
  /** Illustration only (homepage): no PDF-target id, no drop shadow. */
  decorative?: boolean;
  /** Extra space (px) before each block that moves to the next page, by block index. */
  pushes?: Record<number, number>;
  /** Total sheet height in px when the CV runs over several pages. */
  sheetHeight?: number;
  /** Uses the PDF's own font files, so lines wrap exactly like in the download. */
  exact?: boolean;
}

const INK = '#0F172A';
const MUTED = '#475569';
const SOFT = '#64748B';

/**
 * Live preview of the CV. Sizes are in pt so it matches lib/pdf/VectorCvPDF.tsx 1:1.
 * Editing happens in the side form (CvEditor), not inline.
 */
export const CvTemplate: React.FC<CvTemplateProps> = ({ brandKit, decorative = false, pushes, sheetHeight, exact = false }) => {
  const lang: DocumentLang = brandKit.documentLang || 'en';
  const cv: CvCustomContent = brandKit.cvContent || getDefaultCvContent(lang);
  const t = CV_SECTION_LABELS[lang] || CV_SECTION_LABELS.en;
  const accent = brandKit.brandColor || '#1E293B';
  const onAccent = brandKit.contrastText || '#FFFFFF';
  const isA4 = brandKit.paperSize !== 'letter';
  const sidebar = cv.layout !== 'classic';
  const SIDEBAR_W = 178;
  // In illustrations (home, previews) the sheet is a picture: no landmark or sectioning tags, so the page keeps one <Main>.
  const Aside: React.ElementType = decorative ? 'div' : 'aside';
  const Main: React.ElementType = decorative ? 'div' : 'main';
  const Header: React.ElementType = decorative ? 'div' : 'header';
  const Section: React.ElementType = decorative ? 'div' : 'section';

  const contactParts = [cv.email, cv.phone, cv.city, cv.link].filter((x) => x && x.trim());
  const experiences = cv.experiences.filter((e) => e.role || e.company);
  const education = cv.education.filter((e) => e.degree || e.school);
  const languages = cv.languages.filter((x) => x.name);

  const sectionTitle: React.CSSProperties = {
    fontSize: '10.3pt',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: accent,
    marginTop: '16pt',
    marginBottom: '6pt',
    paddingBottom: '3pt',
    borderBottom: '0.6pt solid #CBD5E1',
  };
  const sideTitle: React.CSSProperties = {
    fontSize: '8.8pt',
    fontWeight: 700,
    textTransform: 'uppercase',
    marginTop: '14pt',
    marginBottom: '5pt',
    paddingBottom: '3pt',
    borderBottom: `0.6pt solid ${onAccent}`,
  };

  // An "atom" is a block the PDF never cuts. flow-root keeps its margins inside, as the PDF engine does.
  let atomIndex = 0;
  const atom = (): { 'data-atom': true; style: React.CSSProperties } => {
    const push = pushes?.[atomIndex++];
    return { 'data-atom': true, style: { display: 'flow-root', ...(push ? { paddingTop: `${push}px` } : {}) } };
  };

  const itemHead = (title: string, period: string) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8pt' }}>
      <span style={{ fontSize: '10.8pt', fontWeight: 700, color: INK }}>{title}</span>
      <span style={{ fontSize: '9.2pt', color: SOFT, whiteSpace: 'nowrap' }}>{period}</span>
    </div>
  );

  const summaryBlock = () => cv.summary?.trim() ? (
    <Section>
      <div {...atom()}>
        <div style={sectionTitle}>{t.profile}</div>
        <p style={{ fontSize: '9.8pt', color: MUTED, margin: 0 }}>{cv.summary.trim()}</p>
      </div>
    </Section>
  ) : null;

  const bullet = (line: string) => (
    <div style={{ display: 'flex', marginTop: '2pt', paddingLeft: '2pt' }}>
      <span style={{ width: '8pt', fontSize: '9pt', color: accent }}>•</span>
      <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere', fontSize: '9.6pt', color: INK }}>{line}</span>
    </div>
  );

  const experienceBlock = () =>
    experiences.length > 0 ? (
      <Section>
        {experiences.map((e, i) => {
          const [first, ...rest] = cvLines(e.details);
          return (
            <div key={i} style={{ paddingBottom: '9pt' }}>
              <div {...atom()}>
                {i === 0 && <div style={sectionTitle}>{t.experience}</div>}
                {itemHead(e.role, cvPeriod(e.start, e.end))}
                {(e.company || e.location) && (
                  <div style={{ fontSize: '9.2pt', color: MUTED, marginTop: '1pt' }}>
                    {[e.company, e.location].filter(Boolean).join(' · ')}
                  </div>
                )}
                {first && bullet(first)}
              </div>
              {rest.map((line, j) => (
                <div key={j} {...atom()}>{bullet(line)}</div>
              ))}
            </div>
          );
        })}
      </Section>
    ) : null;

  const educationBlock = () =>
    education.length > 0 ? (
      <Section>
        {education.map((e, i) => (
          <div key={i} style={{ paddingBottom: '9pt' }}>
            <div {...atom()}>
              {i === 0 && <div style={sectionTitle}>{t.education}</div>}
              {itemHead(e.degree, cvPeriod(e.start, e.end))}
              {e.school && <div style={{ fontSize: '9.2pt', color: MUTED, marginTop: '1pt' }}>{e.school}</div>}
              {e.details && <div style={{ fontSize: '9.2pt', color: INK, marginTop: '1pt' }}>{e.details}</div>}
            </div>
          </div>
        ))}
      </Section>
    ) : null;

  const page: React.CSSProperties = {
    position: 'relative',
    width: isA4 ? '595pt' : '612pt',
    minHeight: sheetHeight ? `${sheetHeight}px` : isA4 ? '842pt' : '792pt',
    padding: sidebar ? `36pt 32pt 36pt ${SIDEBAR_W + 26}pt` : '36pt 44pt',
    boxSizing: 'border-box',
    background: '#FFFFFF',
    color: INK,
    fontFamily: exact ? '"MargeCV Roboto", Roboto, sans-serif' : 'Roboto, Inter, system-ui, sans-serif',
    fontSize: '9.8pt',
    lineHeight: 1.35,
  };

  const photo = (size: number) =>
    cv.photoUrl ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={cv.photoUrl}
        alt=""
        style={{ width: `${size}pt`, height: `${size}pt`, borderRadius: '50%', objectFit: 'cover', display: 'block' }}
      />
    ) : null;

  if (sidebar) {
    return (
      <div id={decorative ? undefined : 'margecv-pdf-target'} className={decorative ? undefined : 'mx-auto shadow-2xl'} style={page}>
        <Aside
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: `${SIDEBAR_W}pt`,
            background: accent,
            color: onAccent,
            padding: '36pt 20pt',
            boxSizing: 'border-box',
            fontSize: '9.2pt',
          }}
        >
          <div data-side>
          {cv.photoUrl && <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14pt' }}>{photo(92)}</div>}
          {contactParts.length > 0 && (
            <div>
              <div style={{ ...sideTitle, marginTop: 0 }}>{t.contact}</div>
              {contactParts.map((c, i) => (
                <div key={i} style={{ marginBottom: '3pt', wordBreak: 'break-word' }}>{c}</div>
              ))}
            </div>
          )}
          {cv.skills.length > 0 && (
            <div>
              <div style={sideTitle}>{t.skills}</div>
              {cv.skills.map((sk, i) => (
                <div key={i} style={{ marginBottom: '3pt', wordBreak: 'break-word' }}>• {sk}</div>
              ))}
            </div>
          )}
          {languages.length > 0 && (
            <div>
              <div style={sideTitle}>{t.languages}</div>
              {languages.map((lg, i) => (
                <div key={i} style={{ marginBottom: '4pt' }}>
                  <div style={{ fontWeight: 700 }}>{lg.name}</div>
                  {lg.level && <div style={{ fontSize: '8.2pt', opacity: 0.85 }}>{lg.level}</div>}
                </div>
              ))}
            </div>
          )}
          {cv.interests?.trim() && (
            <div>
              <div style={sideTitle}>{t.interests}</div>
              <div>{cv.interests.trim()}</div>
            </div>
          )}
          </div>
        </Aside>

        <Main>
          <div style={{ fontSize: '24pt', fontWeight: 700, lineHeight: 1.1 }}>{cv.fullName}</div>
          {cv.jobTitle && <div style={{ fontSize: '12.5pt', color: accent, marginTop: '4pt', fontWeight: 500 }}>{cv.jobTitle}</div>}
          {summaryBlock()}
          {experienceBlock()}
          {educationBlock()}
        </Main>
      </div>
    );
  }

  return (
    <div id={decorative ? undefined : 'margecv-pdf-target'} className={decorative ? undefined : 'mx-auto shadow-2xl'} style={page}>
      <Header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '12pt',
          borderBottom: `1.5pt solid ${accent}`,
        }}
      >
        <div style={{ flex: 1, paddingRight: '12pt' }}>
          <div style={{ fontSize: '26pt', fontWeight: 700, lineHeight: 1.1 }}>{cv.fullName}</div>
          {cv.jobTitle && <div style={{ fontSize: '12.5pt', color: accent, marginTop: '4pt', fontWeight: 500 }}>{cv.jobTitle}</div>}
          {contactParts.length > 0 && (
            <div style={{ fontSize: '9.2pt', color: MUTED, marginTop: '6pt' }}>{contactParts.join('  ·  ')}</div>
          )}
        </div>
        {photo(72)}
      </Header>
      {summaryBlock()}
      {experienceBlock()}
      {educationBlock()}
      {(cv.skills.length > 0 || languages.length > 0) && (
        <div {...atom()}><div style={{ display: 'flex', gap: '24pt' }}>
          {cv.skills.length > 0 && (
            <Section style={{ flex: 1 }}>
              <div style={sectionTitle}>{t.skills}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4pt' }}>
                {cv.skills.map((sk, i) => (
                  <span key={i} style={{ fontSize: '9pt', background: '#F1F5F9', padding: '2pt 6pt', borderRadius: '3pt' }}>
                    {sk}
                  </span>
                ))}
              </div>
            </Section>
          )}
          {languages.length > 0 && (
            <Section style={{ flex: 1 }}>
              <div style={sectionTitle}>{t.languages}</div>
              {languages.map((lg, i) => (
                <div key={i}>
                  {lg.name}
                  {lg.level && <span style={{ color: MUTED }}> — {lg.level}</span>}
                </div>
              ))}
            </Section>
          )}
        </div></div>
      )}
      {cv.interests?.trim() && (
        <Section>
          <div {...atom()}>
            <div style={sectionTitle}>{t.interests}</div>
            <div>{cv.interests.trim()}</div>
          </div>
        </Section>
      )}
    </div>
  );
};
