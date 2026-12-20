import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import '../globals.css';
import { siteConfig } from '@/config/site';
import { CookieConsent } from '@/components/CookieConsent';
import { ProActivation } from '@/components/ProActivation';

const sans = localFont({
  src: [
    { path: '../fonts/Atkinson-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/Atkinson-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../fonts/Atkinson-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

const display = localFont({
  src: '../fonts/Literata-var.woff2',
  weight: '200 900',
  variable: '--font-display',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#121416' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: '/favicon.ico?v=4', sizes: 'any' },
      { url: '/icon.svg?v=4', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png?v=4', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-touch-icon.png?v=4', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=4',
  },
};

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

// Site-wide identity, described in the language of the page (the schema description used to be English everywhere).
const SITE_DESCRIPTION: Record<string, string> = {
  en: 'Free online CV and cover letter maker: no account, no subscription, PDF generated in your browser.',
  fr: 'Créateur de CV et de lettres de motivation gratuit : sans compte, sans abonnement, PDF généré dans votre navigateur.',
  de: 'Kostenloser Lebenslauf- und Anschreiben-Generator: ohne Konto, ohne Abo, PDF direkt im Browser erstellt.',
  es: 'Creador gratuito de CV y cartas de presentación: sin cuenta, sin suscripción, PDF generado en tu navegador.',
  pt: 'Criador gratuito de CV e cartas de apresentação: sem conta, sem assinatura, PDF gerado no navegador.',
  it: 'Creatore gratuito di CV e lettere di presentazione: senza account, senza abbonamento, PDF generato nel browser.',
};

function buildJsonLd(lang: string) {
  const description = SITE_DESCRIPTION[lang] || SITE_DESCRIPTION.en;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        name: siteConfig.name,
        alternateName: 'MargeCV CV Maker',
        url: siteConfig.url,
        description,
        inLanguage: ['en', 'fr', 'es', 'de', 'pt', 'it'],
        publisher: { '@id': `${siteConfig.url}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/apple-touch-icon.png`,
        email: siteConfig.contact.email,
        description,
        sameAs: [siteConfig.social.github],
      },
    ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = siteConfig.locales.includes(locale as any) ? locale : 'en';

  return (
    <html lang={lang} dir="ltr" suppressHydrationWarning className={`${sans.variable} ${display.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-indigo-200 selection:text-slate-900">
        {children}
        <ProActivation lang={lang} />
        <CookieConsent lang={lang} />
        {/* GoatCounter privacy-friendly analytics */}
        <Script
          data-goatcounter="https://margecv.goatcounter.com/count"
          async
          src="https://gc.zgo.at/count.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
