import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Manrope } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import Analytics from '@/components/Analytics';
import Datadog from '@/components/Datadog';
import JsonLd from '@/components/JsonLd';
import PointerEffects from '@/components/bits/PointerEffects';
import ScrollEffects from '@/components/bits/ScrollEffects';
import { SITE, pageMeta } from '@/lib/site';
import './globals.css';

const signature = Bodoni_Moda({ subsets: ['latin'], style: 'italic', variable: '--font-signature', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });

export const metadata: Metadata = {
  ...pageMeta('Full Stack Developer', SITE.description, '/', 'Web apps in React and Node.js, plus AI that spots plant disease. See my work.'),
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  verification: {
    google: '64RZr_Gc-F6ya079JFWRzLUUGWlFQNQ4_SC8XG3iVNo',
    // Bing Webmaster Tools. public/BingSiteAuth.xml carries the same code.
    other: { 'msvalidate.01': '3C46694D576BCEA01C0E544C29580344' },
  },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }, { url: '/favicon.png', sizes: '192x192', type: 'image/png' }],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#090b0b',
  colorScheme: 'dark light',
};

// Runs before paint so the saved theme never flashes.
const themeScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light')t='dark';var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t})()`;

const identity = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', '@id': `${SITE.url}/#person`, name: SITE.name, url: SITE.url, email: `mailto:${SITE.email}`,
      image: `${SITE.url}/girl.png`, jobTitle: 'Full Stack Developer',
      worksFor: { '@type': 'Organization', name: 'Codesmiths Technologies Pvt Ltd' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Silver Oak University' },
      address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
      knowsAbout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Python', 'Machine Learning', 'Computer Vision'],
      sameAs: [SITE.github, SITE.linkedin],
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name, alternateName: 'krinakhunt.in', description: SITE.description, inLanguage: 'en-IN', publisher: { '@id': `${SITE.url}/#person` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${signature.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="alternate" type="application/rss+xml" title={`${SITE.name}: writing`} href="/rss.xml" />
      </head>
      <body>
        <JsonLd data={identity} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
        <PointerEffects />
        <ScrollEffects />
        <Navbar />
        <div id="main">{children}</div>
        <Footer />
        <CookieConsent />
        <Analytics />
        <Datadog />
        <Toaster position="bottom-right" toastOptions={{ style: { background: 'var(--card)', color: 'var(--ink)', border: '1px solid var(--line)' } }} />
      </body>
    </html>
  );
}
