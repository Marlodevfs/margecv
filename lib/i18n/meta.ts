import { InterfaceLang } from '@/types';
import { siteConfig } from '@/config/site';

export interface LocaleMeta {
  title: string;
  description: string;
  ogLocale: string;
  langName: string;
  flag: string;
}

export const LOCALES_METADATA: Record<InterfaceLang, LocaleMeta> = {
  en: {
    title: 'Free CV Maker Online, PDF Download, No Subscription – MargeCV',
    description:
      'Create a clean CV in ten minutes and download it as a PDF that recruiting software can read. Free, no account, no subscription.',
    ogLocale: 'en_US',
    langName: 'English',
    flag: '🇬🇧',
  },
  fr: {
    title: 'Créateur de CV gratuit en ligne, PDF sans abonnement – MargeCV',
    description:
      'Créez un CV propre en dix minutes et téléchargez-le en PDF lisible par les recruteurs. Gratuit, sans compte, sans abonnement.',
    ogLocale: 'fr_FR',
    langName: 'Français',
    flag: '🇫🇷',
  },
  es: {
    title: 'Crear CV gratis online en PDF, sin suscripción – MargeCV',
    description:
      'Crea un CV limpio en diez minutos y descárgalo en PDF legible por reclutadores. Gratis, sin cuenta, sin suscripción.',
    ogLocale: 'es_ES',
    langName: 'Español',
    flag: '🇪🇸',
  },
  de: {
    title: 'Lebenslauf online erstellen, kostenlos als PDF, ohne Abo – MargeCV',
    description:
      'Erstellen Sie in zehn Minuten einen sauberen Lebenslauf als PDF, lesbar für Bewerbungssoftware. Kostenlos, ohne Konto, ohne Abo.',
    ogLocale: 'de_DE',
    langName: 'Deutsch',
    flag: '🇩🇪',
  },
  pt: {
    title: 'Criar CV grátis online em PDF, sem assinatura – MargeCV',
    description:
      'Crie um CV limpo em dez minutos e descarregue-o em PDF legível por recrutadores. Grátis, sem conta, sem assinatura.',
    ogLocale: 'pt_PT',
    langName: 'Português',
    flag: '🇵🇹',
  },
  it: {
    title: 'Creare un CV gratis online in PDF, senza abbonamento – MargeCV',
    description:
      'Crea un CV pulito in dieci minuti e scaricalo in PDF leggibile dai selezionatori. Gratis, senza account, senza abbonamento.',
    ogLocale: 'it_IT',
    langName: 'Italiano',
    flag: '🇮🇹',
  },
};

export function getHreflangAlternates(pathSuffix = '') {
  const languages: Record<string, string> = {};
  for (const lang of siteConfig.locales) {
    languages[lang] = `${siteConfig.url}/${lang}${pathSuffix ? `/${pathSuffix}` : ''}`;
  }
  // x-default points to default language page or root
  languages['x-default'] = pathSuffix ? `${siteConfig.url}/en/${pathSuffix}` : `${siteConfig.url}/en`;
  return languages;
}
