import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { LegalPage, LegalSection } from '@/components/LegalPage';

interface Props {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const fr = locale === 'fr';
  const indexable = locale === 'fr' || locale === 'en';
  return {
    title: fr ? 'Contact : écrire à MargeCV' : 'Contact MargeCV',
    description: fr
      ? 'Une question, un bug ou une suggestion ? Écrivez à l’équipe MargeCV par e-mail.'
      : 'A question, a bug or a suggestion? Email the MargeCV team.',
    alternates: {
      canonical: `${siteConfig.url}/${locale}/contact`,
      ...(indexable && {
        languages: {
          fr: `${siteConfig.url}/fr/contact`,
          en: `${siteConfig.url}/en/contact`,
          'x-default': `${siteConfig.url}/en/contact`,
        },
      }),
    },
    // The text exists in French and English only; the other languages show the English text and stay out of the index.
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!siteConfig.locales.includes(locale as any)) notFound();

  const l = siteConfig.legal;
  const fr = locale === 'fr';

  const sections: LegalSection[] = fr
    ? [
        {
          title: 'Nous écrire',
          body: [
            `Écrivez-nous à ${siteConfig.contact.email}. Nous répondons par e-mail dès que possible.`,
          ],
        },
        {
          title: 'Pour quoi nous contacter',
          body: [
            'Un bug : indiquez la page, votre navigateur et votre appareil, et ce que vous attendiez.',
            'Une suggestion : un modèle, une langue ou un métier à ajouter.',
            'Une question sur vos données : voir d’abord la politique de confidentialité.',
            'Un paiement ou un remboursement : voir d’abord la page de remboursement.',
            'Une demande de presse ou de partenariat.',
          ],
        },
        {
          title: 'Avant d’écrire',
          body: [
            'Votre CV est enregistré uniquement dans votre navigateur. Nous ne pouvons donc pas le récupérer si vous videz les données du navigateur : téléchargez régulièrement votre PDF.',
          ],
        },
      ]
    : [
        {
          title: 'Write to us',
          body: [
            `Email us at ${siteConfig.contact.email}. We reply by email as soon as we can.`,
          ],
        },
        {
          title: 'What to contact us about',
          body: [
            'A bug: tell us the page, your browser and device, and what you expected.',
            'A suggestion: a template, a language or a job to add.',
            'A question about your data: see the privacy policy first.',
            'A payment or a refund: see the refund page first.',
            'A press or partnership request.',
          ],
        },
        {
          title: 'Before you write',
          body: [
            'Your CV is saved only in your browser, so we cannot recover it if you clear your browser data. Download your PDF regularly.',
          ],
        },
      ];

  return (
    <LegalPage
      lang={locale}
      title={fr ? 'Contact' : 'Contact'}
      updated={fr ? 'Dernière mise à jour : décembre 2026' : 'Last updated: December 2026'}
      backLabel={fr ? 'Retour à l’éditeur' : 'Back to the editor'}
      sections={sections}
      action={{ label: fr ? 'Envoyer un e-mail' : 'Send an email', href: `mailto:${siteConfig.contact.email}` }}
    />
  );
}
