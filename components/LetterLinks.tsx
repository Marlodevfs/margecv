import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { LETTER_EXAMPLES_FR } from '@/lib/letter-examples/fr';

/** "Lettre de motivation vendeur", "Lettre de motivation alternance"... */
export function letterLabel(short: string): string {
  return `Lettre de motivation ${short.charAt(0).toLowerCase()}${short.slice(1)}`;
}

/** Links to every French cover letter example, so each one is reachable from the CV pages. */
export function LetterLinks({ title = 'Lettres de motivation par métier' }: { title?: string }) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">{title}</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Une lettre assortie à votre CV : même mise en page, mêmes coordonnées. Choisissez le métier, puis adaptez le texte.
        </p>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-slate-200 dark:border-slate-800">
        {LETTER_EXAMPLES_FR.map((l) => (
          <li key={l.slug} className="border-b border-slate-200 dark:border-slate-800">
            <Link
              href={`/fr/cv/lettre-de-motivation/${l.slug}`}
              className="flex items-center justify-between py-3 font-bold text-slate-800 dark:text-slate-100 hover:text-ink-700"
            >
              {letterLabel(l.short)}
              <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/fr/cv/lettre-de-motivation" className="font-bold text-ink-700 dark:text-ink-300 underline underline-offset-4">
          Voir le modèle général de lettre de motivation
        </Link>
      </p>
    </section>
  );
}
