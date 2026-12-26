'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CvTemplate } from '@/components/templates/CvTemplate';
import type { BrandKit } from '@/types';

/** Space drawn between two pages in the preview, in unscaled CSS px. */
export const PAGE_GAP = 24;
const MARGIN = 48; // 36pt, top and bottom of every page

export const cvSheetSize = (kit: BrandKit) =>
  kit.paperSize === 'letter' ? { w: 816, h: 1056 } : { w: 793, h: 1123 };

export interface CvPages {
  pages: number;
  /** Extra space before each block that starts a new page, by block index. */
  pushes: Record<number, number>;
  sheetHeight: number;
  /** The side column has more text than one page can hold: the end would be cut. */
  sideOverflow: boolean;
}

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Places uncuttable blocks on pages, with the same rules as lib/pdf/VectorCvPDF.tsx. */
export function paginate(blocks: { top: number; height: number }[], pageH: number): Pick<CvPages, 'pages' | 'pushes'> {
  const stride = pageH + PAGE_GAP;
  const pushes: Record<number, number> = {};
  let page = 0;
  let shift = 0;
  let bottom = 0;
  blocks.forEach((b, i) => {
    const y = b.top + shift;
    const pageTop = page * stride + MARGIN;
    if (y + b.height > page * stride + pageH - MARGIN && y > pageTop + 1) {
      page += 1;
      const push = page * stride + MARGIN - y;
      pushes[i] = push;
      shift += push;
    }
    bottom = b.top + shift + b.height;
    // A single block taller than a page still has to be covered.
    while (bottom > page * stride + pageH) page += 1;
  });
  return { pages: page + 1, pushes };
}

/** Measures the CV off-screen. Render `measurer` somewhere on the page. */
export function useCvPages(kit: BrandKit): CvPages & { measurer: React.ReactNode } {
  const ref = useRef<HTMLDivElement>(null);
  const { w, h } = cvSheetSize(kit);
  const [fontsReady, setFontsReady] = useState(false);
  const [state, setState] = useState<CvPages>({ pages: 1, pushes: {}, sheetHeight: h, sideOverflow: false });

  useEffect(() => {
    let alive = true;
    Promise.all([400, 500, 700].map((weight) => document.fonts?.load(`${weight} 12px "MargeCV Roboto"`)))
      .catch(() => {})
      .then(() => alive && setFontsReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const origin = root.getBoundingClientRect().top;
    const blocks = Array.from(root.querySelectorAll<HTMLElement>('[data-atom]')).map((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top - origin, height: r.height };
    });
    const { pages, pushes } = paginate(blocks, h);
    const side = root.querySelector<HTMLElement>('[data-side]');
    const next: CvPages = {
      pages,
      pushes,
      sheetHeight: pages * h + (pages - 1) * PAGE_GAP,
      sideOverflow: Boolean(side && side.getBoundingClientRect().height > h - MARGIN - 12),
    };
    setState((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
  }, [kit.cvContent, kit.paperSize, kit.documentLang, h, fontsReady]);

  const measurer = (
    <div aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', visibility: 'hidden' }}>
      <div ref={ref} style={{ width: w }}>
        <CvTemplate brandKit={kit} decorative exact />
      </div>
    </div>
  );
  return { ...state, measurer };
}
