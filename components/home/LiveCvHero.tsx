'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CvTemplate } from '@/components/templates/CvTemplate';
import { PAGE_GAP, cvSheetSize, type CvPages } from '@/components/cv/useCvPages';
import { getDefaultCvContent } from '@/lib/use-brand-kit';
import { savePrefillName } from '@/lib/prefill-name';
import type { BrandKit, CvLayout, DocumentLang } from '@/types';

/** Minimal brand kit to render a CV sheet outside the editor. */
export function sampleCvKit(lang: DocumentLang, layout: CvLayout, fullName?: string, color = '#4A3A8B'): BrandKit {
  const base = getDefaultCvContent(lang);
  return {
    logoUrl: null,
    brandColor: color,
    contrastText: '#FFFFFF',
    companyName: '',
    tagline: '',
    coachName: '',
    clientName: '',
    contactEmail: '',
    qrUrl: '',
    paperSize: 'a4',
    documentLang: lang,
    designStyle: 'minimal',
    isPro: false,
    removeWatermark: false,
    selectedTemplate: 'cv',
    cvContent: { ...base, layout, fullName: fullName?.trim() || base.fullName },
  } as BrandKit;
}

/**
 * A real A4 CV sheet (the same component as the editor), scaled to its box.
 * Shows the first page only, or every page when `layout` (from useCvPages) is given.
 */
export function CvSheet({ kit, className = '', layout }: { kit: BrandKit; className?: string; layout?: CvPages }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const { w: SHEET_W, h: PAGE_H } = cvSheetSize(kit);
  const SHEET_H = layout?.sheetHeight ?? PAGE_H;

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / SHEET_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [SHEET_W]);

  return (
    <div ref={boxRef} className={`relative w-full overflow-hidden ${className}`} style={{ height: SHEET_H * scale }}>
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 origin-top-left pointer-events-none select-none"
        style={{ transform: `scale(${scale})`, width: SHEET_W }}
      >
        <CvTemplate brandKit={kit} decorative exact={Boolean(layout)} pushes={layout?.pushes} sheetHeight={layout?.sheetHeight} />
        {Array.from({ length: (layout?.pages ?? 1) - 1 }, (_, i) => (
          <div
            key={i}
            className="absolute inset-x-0 bg-slate-100 dark:bg-slate-950"
            style={{ top: (i + 1) * PAGE_H + i * PAGE_GAP, height: PAGE_GAP }}
          />
        ))}
      </div>
    </div>
  );
}

export interface LiveCvHeroCopy {
  h1: string;
  lead: string;
  nameLabel: string;
  namePlaceholder: string;
  cta: string;
  facts: string[];
  sheetCaption: string;
}

export function LiveCvHero({ lang, copy }: { lang: DocumentLang; copy: LiveCvHeroCopy }) {
  const [name, setName] = useState('');
  const href = `/${lang}/cv`;
  // The name is handed to the editor through the tab's own storage. Never put it
  // in the URL: links are prefetched while typing, which would send it to the server.
  const keepName = () => savePrefillName(name);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-14 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start">
      <div className="lg:pt-10">
        <h1 className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl font-semibold text-slate-900 dark:text-white">
          {copy.h1}
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-[34ch]">{copy.lead}</p>

        <form
          className="mt-8 max-w-md"
          onSubmit={(e) => {
            e.preventDefault();
            keepName();
            window.location.href = href;
          }}
        >
          <label htmlFor="hero-name" className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
            {copy.nameLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="hero-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.namePlaceholder}
              autoComplete="name"
              maxLength={60}
              className="w-full sm:flex-1 h-12 shrink-0 px-4 rounded-lg border border-slate-300 bg-slate-50 text-base text-slate-900 placeholder:text-slate-400 dark:bg-slate-900 dark:border-slate-700 dark:text-white"
            />
            <Link
              href={href}
              onClick={keepName}
              className="h-12 px-6 inline-flex items-center justify-center rounded-lg bg-ink-600 hover:bg-ink-700 text-white font-bold text-base transition-colors shadow-[0_10px_24px_-12px_rgba(31,68,54,0.7)]"
            >
              {copy.cta}
            </Link>
          </div>
        </form>

        <ul className="mt-6 space-y-1.5 text-[15px] text-slate-600 dark:text-slate-300">
          {copy.facts.map((f) => (
            <li key={f} className="flex gap-2">
              <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-[0.15em] w-[1.15em] h-[1.15em] shrink-0 text-ocre-600 dark:text-ocre-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* The product itself: a real CV sheet that follows what you type */}
      <figure className="relative">
        <div className="relative">
        {/* A second sheet underneath: the CV reads as paper on a desk */}
        <div aria-hidden="true" className="absolute inset-0 rounded-sm bg-slate-200 rotate-[3deg] translate-x-3 translate-y-2 shadow-[0_20px_40px_-20px_rgba(60,45,25,0.35)] motion-reduce:rotate-0" />
        <div className="relative rounded-sm -rotate-1 motion-reduce:rotate-0 shadow-[0_2px_4px_rgba(60,45,25,0.08),0_30px_60px_-20px_rgba(60,45,25,0.45)] overflow-hidden bg-white">
          <CvSheet kit={sampleCvKit(lang, 'sidebar', name, '#4A3A8B')} />
        </div>
        </div>
        <figcaption className="mt-5 text-sm text-slate-500 dark:text-slate-400">{copy.sheetCaption}</figcaption>
      </figure>
    </section>
  );
}

/** The two layouts, shown as real sheets in two accent colours. */
export function CvLayoutsShowcase({
  lang,
  captions,
}: {
  lang: DocumentLang;
  captions: { sidebar: string; classic: string };
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
      {([
        ['sidebar', '#4A3A8B', captions.sidebar],
        ['classic', '#7A2335', captions.classic],
      ] as const).map(([layout, color, caption]) => (
        <figure key={layout}>
          <div className="bg-white shadow-[0_1px_2px_rgba(27,29,33,0.08),0_10px_30px_-12px_rgba(27,29,33,0.22)]">
            <CvSheet kit={sampleCvKit(lang, layout, undefined, color)} />
          </div>
          <figcaption className="mt-3 text-[15px] text-slate-700 dark:text-slate-300">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
