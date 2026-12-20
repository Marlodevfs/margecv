import type { CSSProperties } from 'react';
import type { CvCustomContent } from '@/types';

/**
 * Light thumbnail of a CV for example lists: a drawn page (colour block, name, job, grey lines) instead of
 * the full CV text, which weighed ~10 KB per card and put dozens of CVs' worth of text into every hub page.
 * Styles live in app/globals.css (.cv-thumb*) so each card is only a handful of elements.
 * Purely decorative: the card's link text carries the meaning.
 */
export function CvThumb({ cv, color }: { cv: CvCustomContent; color: string }) {
  const style = { '--c': color } as CSSProperties;
  if (cv.layout === 'classic') {
    return (
      <span aria-hidden="true" className="cv-thumb cv-thumb-classic" style={style}>
        <span className="cv-thumb-head">
          <span className="cv-thumb-name">{cv.fullName}</span>
          <span className="cv-thumb-job">{cv.jobTitle}</span>
        </span>
        <span className="cv-thumb-body">
          <span className="cv-thumb-lines" />
        </span>
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="cv-thumb" style={style}>
      <span className="cv-thumb-side-bar" />
      <span className="cv-thumb-body">
        <span className="cv-thumb-name">{cv.fullName}</span>
        <span className="cv-thumb-job">{cv.jobTitle}</span>
        <span className="cv-thumb-lines" />
      </span>
    </span>
  );
}
