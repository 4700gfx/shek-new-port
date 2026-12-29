import { Archivo, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import Cursor from '@/components/Cursor';
import Loader from '@/components/Loader';
import { site } from '@/content/site';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Full-Stack Developer, Legal & Business Operations`, template: `%s | ${site.name}` },
  description: 'Shekelton Jean is a Miami full-stack developer with hands-on experience in legal and business operations, and the founder of 4700 GFX Studios.',
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport = { themeColor: '#141311', colorScheme: 'dark' };

export default function RootLayout({ children }) {
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: 'Full-Stack Developer',
    address: { '@type': 'PostalAddress', addressLocality: 'Miami', addressRegion: 'FL', addressCountry: 'US' },
    url: site.url, sameAs: [site.links.linkedin, site.links.github, site.links.studio],
  };
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Loader />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <Cursor />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
