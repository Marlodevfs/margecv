import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async redirects() {
    return [
      // The old subscription page is gone. Temporary: /pricing may be used again.
      { source: '/:locale(en|fr|de|es|it|pt)/pricing', destination: '/:locale', permanent: false },
      // Typed or shared by hand: the tools are listed on the home page.
      { source: '/:locale(en|fr|de|es|it|pt)/tools', destination: '/:locale#tools', permanent: false },
      { source: '/tools', destination: '/en#tools', permanent: false },
      { source: '/pricing', destination: '/en', permanent: false },
      // Invoice, quote, price list and client tracker templates were removed (Nov 2026): send old links and
      // indexed pages to the locale home instead of a 404.
      {
        source: '/:locale(en|fr|de|es|it|pt)/:tpl(invoice|quote|price-list|client-tracker)',
        destination: '/:locale',
        permanent: true,
      },
      {
        source: '/:tpl(invoice|quote|price-list|client-tracker)',
        destination: '/',
        permanent: true,
      },
      // margecv.fr: root goes to the French home, everything else keeps its path.
      {
        source: '/',
        has: [{ type: 'host', value: '(www\\.)?margecv\\.fr' }],
        destination: 'https://margecv.com/fr',
        permanent: true,
      },
      // Old and secondary hosts -> canonical margecv.com (single hop)
      ...['www.margecv.com', 'margecv.fr', 'www.margecv.fr', 'logoloom.app', 'www.logoloom.app', 'logoloom-one.vercel.app'].map(
        (host) => ({
          source: '/:path*',
          has: [{ type: 'host' as const, value: host }],
          destination: 'https://margecv.com/:path*',
          permanent: true,
        })
      ),
    ];
  },
};

export default nextConfig;
