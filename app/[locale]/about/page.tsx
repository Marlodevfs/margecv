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
    title: fr ? 'À propos de MargeCV : créateur de CV gratuit' : 'About MargeCV: free CV maker',
    description: fr
      ? 'MargeCV est un créateur de CV et de lettres de motivation gratuit, sans compte ni abonnement. Votre CV reste dans votre navigateur.'
      : 'MargeCV is a free CV and cover letter maker with no account and no subscription. Your CV stays in your browser.',
    alternates: {
      canonical: `${siteConfig.url}/${locale}/about`,
      ...(indexable && {
        languages: {
          fr: `${siteConfig.url}/fr/about`,
          en: `${siteConfig.url}/en/about`,
          'x-default': `${siteConfig.url}/en/about`,
        },
      }),
    },
    // The text exists in French and English only; the other languages show the English text and stay out of the index.
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!siteConfig.locales.includes(locale as any)) notFound();

  const l = siteConfig.legal;
  const fr = locale === 'fr';

  const sections: LegalSection[] = fr
    ? [
        {
          title: 'Ce qu’est MargeCV',
          body: [
            'MargeCV est un créateur de CV et de lettres de motivation gratuit. Vous remplissez un formulaire, vous choisissez une mise en page et vous téléchargez un PDF propre, sans créer de compte et sans abonnement.',
          ],
        },
        {
          title: 'Pourquoi ce nom',
          body: [
            'La marge, c’est l’espace laissé autour d’un texte pour qu’il respire. C’est aussi ce qu’un bon CV doit avoir : de la place, de la clarté, une lecture facile pour la personne qui trie des dizaines de candidatures.',
          ],
        },
        {
          title: 'Nos principes',
          body: [
            'Pas de compte : vous ouvrez le site et vous commencez.',
            'Votre CV reste dans votre navigateur. Il n’est pas envoyé à nos serveurs.',
            'Le PDF contient du vrai texte sélectionnable, que les logiciels de recrutement (ATS) peuvent lire.',
            'Le CV et la lettre de motivation sont gratuits, sans filigrane.',
          ],
        },
        {
          title: 'Qui édite le site',
          body: [
            l.publisherName ? `MargeCV est édité par ${l.publisherName}.` : 'MargeCV est un projet indépendant.',
            `Pour le détail légal, voir les mentions légales. Pour nous écrire : ${siteConfig.contact.email}.`,
          ],
        },
        {
          title: 'Ancien nom',
          body: [
            'MargeCV s’appelait auparavant LogoLoom. Les anciennes adresses redirigent vers margecv.com, et le service n’a aucun lien avec les outils de génération de logos portant un nom proche.',
          ],
        },
      ]
    : [
        {
          title: 'What MargeCV is',
          body: [
            'MargeCV is a free CV and cover letter maker. You fill in a form, pick a layout and download a clean PDF, with no account and no subscription.',
          ],
        },
        {
          title: 'Why the name',
          body: [
            'A margin is the space left around a text so it can breathe. It is also what a good CV needs: room, clarity, and an easy read for the person sorting through dozens of applications.',
          ],
        },
        {
          title: 'Our principles',
          body: [
            'No account: open the site and start.',
            'Your CV stays in your browser. It is not sent to our servers.',
            'The PDF holds real, selectable text that recruiting software (ATS) can read.',
            'The CV and the cover letter are free, with no watermark.',
          ],
        },
        {
          title: 'Who runs the site',
          body: [
            l.publisherName ? `MargeCV is published by ${l.publisherName}.` : 'MargeCV is an independent project.',
            `For the legal details, see the legal notice. To write to us: ${siteConfig.contact.email}.`,
          ],
        },
        {
          title: 'Former name',
          body: [
            'MargeCV used to be called LogoLoom. The old addresses redirect to margecv.com, and the service has no link with logo-generation tools that have a similar name.',
          ],
        },
      ];

  return (
    <LegalPage
      lang={locale}
      title={fr ? 'À propos de MargeCV' : 'About MargeCV'}
      updated={fr ? 'Dernière mise à jour : décembre 2026' : 'Last updated: December 2026'}
      backLabel={fr ? 'Retour à l’éditeur' : 'Back to the editor'}
      sections={sections}
    />
  );
}
