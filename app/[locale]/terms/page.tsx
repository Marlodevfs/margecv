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
    title: fr ? 'Conditions générales – MargeCV' : 'Terms of service – MargeCV',
    alternates: { canonical: `${siteConfig.url}/${locale}/terms` },
    description: fr
      ? 'Conditions générales d’utilisation et de vente de MargeCV.'
      : 'MargeCV terms of service and sale.',
    robots: { index: false, follow: true },
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  if (!siteConfig.locales.includes(locale as any)) notFound();

  const l = siteConfig.legal;
  const email = siteConfig.contact.email;
  const fr = locale === 'fr';
  const owner = l.publisherName || siteConfig.name;

  const sections: LegalSection[] = fr
    ? [
        {
          title: '1. Qui sommes-nous',
          body: [
            `Le site ${siteConfig.domain} (« MargeCV ») est exploité par ${owner}${l.publisherStatus ? ` (${l.publisherStatus})` : ''}.`,
            `Contact : ${email}.`,
            'En utilisant le site, vous acceptez les présentes conditions.',
          ],
        },
        {
          title: '2. Le service',
          body: [
            'MargeCV permet de créer gratuitement des documents PDF (CV, planners, etc.), sans compte. Les documents sont générés dans votre navigateur et ne sont pas envoyés sur nos serveurs.',
            'MargeCV est gratuit et sans abonnement. Le CV et la lettre de motivation ne portent aucun filigrane. Les documents à imprimer (planners, calendrier, budget, etc.) portent en bas de page une petite mention « margecv.com » et un QR code.',
          ],
        },
        {
          title: '3. Prix et remboursement',
          body: ['Aucun paiement n’est demandé sur le site. Les règles de remboursement sont décrites dans notre politique de remboursement, accessible en bas de chaque page.'],
        },
        {
          title: '4. Utilisation et propriété',
          body: [
            'Les documents que vous créez avec vos propres contenus vous appartiennent, y compris pour un usage commercial. Les modèles, le code et le design du site restent la propriété de MargeCV.',
            'Vous vous engagez à ne pas utiliser le service à des fins illégales.',
          ],
        },
        {
          title: '5. Responsabilité',
          body: [
            'Le service est fourni « en l’état ». Les modèles sont des mises en page indicatives : vous restez responsable du contenu de vos documents. MargeCV ne garantit aucun résultat (par exemple l’obtention d’un emploi) et ne peut être tenu responsable des dommages indirects.',
          ],
        },
        {
          title: '6. Modifications',
          body: ['Nous pouvons modifier ces conditions. Les changements importants seront signalés sur le site.'],
        },
        {
          title: '7. Droit applicable',
          body: [
            `Ces conditions sont soumises au droit français. En cas de problème, contactez-nous d’abord à ${email} : nous cherchons toujours une solution amiable.`,
          ],
        },
      ]
    : [
        {
          title: '1. Who we are',
          body: [
            `${siteConfig.domain} ("MargeCV") is operated by ${owner}${l.publisherStatus ? ` (${l.publisherStatus})` : ''}.`,
            `Contact: ${email}.`,
            'By using the site, you agree to these terms.',
          ],
        },
        {
          title: '2. The service',
          body: [
            'MargeCV lets you create PDF documents (CVs, planners, etc.) for free, with no account. Documents are generated in your browser and are not sent to our servers.',
            'MargeCV is free, with no subscription. CVs and cover letters carry no watermark. Printable documents (planners, calendar, budget, etc.) carry a small “margecv.com” credit and a QR code in the footer.',
          ],
        },
        {
          title: '3. Price and refunds',
          body: ['No payment is requested on the site. Refund rules are described in our refund policy, linked at the bottom of every page.'],
        },
        {
          title: '4. Use and ownership',
          body: [
            'Documents you create with your own content belong to you, including for commercial use. The templates, code and design of the site remain the property of MargeCV.',
            'You agree not to use the service for illegal purposes.',
          ],
        },
        {
          title: '5. Liability',
          body: [
            'The service is provided "as is". Templates are layouts provided for convenience: you remain responsible for the content of your documents. MargeCV guarantees no outcome (such as getting a job) and is not liable for indirect damages.',
          ],
        },
        {
          title: '6. Changes',
          body: ['We may update these terms. Significant changes will be announced on the site.'],
        },
        {
          title: '7. Governing law',
          body: [`These terms are governed by French law. If something goes wrong, contact us first at ${email}: we always look for an amicable solution.`],
        },
      ];

  return (
    <LegalPage
      lang={locale}
      title={fr ? 'Conditions générales' : 'Terms of service'}
      updated={fr ? 'Dernière mise à jour : décembre 2026' : 'Last updated: December 2026'}
      backLabel={fr ? 'Retour à l’éditeur' : 'Back to the editor'}
      sections={sections}
    />
  );
}
