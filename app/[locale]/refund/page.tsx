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
  return {
    title: fr ? 'Politique de remboursement – MargeCV' : 'Refund policy – MargeCV',
    alternates: { canonical: `${siteConfig.url}/${locale}/refund` },
    description: fr
      ? 'Politique de remboursement de MargeCV : remboursement intégral sous 14 jours.'
      : 'MargeCV refund policy: full refund within 14 days.',
    robots: { index: false, follow: true },
  };
}

export default async function RefundPage({ params }: Props) {
  const { locale } = await params;
  if (!siteConfig.locales.includes(locale as any)) notFound();

  const email = siteConfig.contact.email;
  const fr = locale === 'fr';

  const sections: LegalSection[] = fr
    ? [
        {
          title: 'Rien à rembourser aujourd’hui',
          body: [
            'MargeCV est gratuit : aucun paiement ni abonnement n’est proposé sur le site.',
            'Si une option payante arrive un jour, ce sera un paiement unique, jamais un abonnement, et ses conditions de remboursement seront affichées ici et avant l’achat.',
          ],
        },
        {
          title: 'Une question ?',
          body: [`Écrivez-nous à ${email}.`],
        },
      ]
    : [
        {
          title: 'Nothing to refund today',
          body: [
            'MargeCV is free: no payment and no subscription is offered on the site.',
            'If a paid option arrives one day, it will be a one-time payment, never a subscription, and its refund terms will be shown here and before you buy.',
          ],
        },
        {
          title: 'Any question?',
          body: [`Write to us at ${email}.`],
        },
      ];

  return (
    <LegalPage
      lang={locale}
      title={fr ? 'Politique de remboursement' : 'Refund policy'}
      updated={fr ? 'Dernière mise à jour : décembre 2026' : 'Last updated: December 2026'}
      backLabel={fr ? 'Retour à l’éditeur' : 'Back to the editor'}
      sections={sections}
    />
  );
}
