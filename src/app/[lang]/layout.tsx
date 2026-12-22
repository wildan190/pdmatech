import { getDictionary } from '@/lib/dictionaries';
import { Locale, i18n } from '@/i18n.config';
import { Metadata } from 'next';
import WhatsAppButton from '@/components/landing/whatsapp-button';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import CookieConsent from '@/components/shared/cookie-consent';
import { Toaster } from '@/components/ui/toaster';
import { SpeedInsights } from "@vercel/speed-insights/next";
import MobileConsultBar from '@/components/landing/mobile-consult-bar';
import HtmlLangSync from '@/components/shared/html-lang-sync';

import { buildLocalizedAlternates } from '@/lib/seo';

const baseUrl = 'https://mpnsolutions.my.id';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (i18n.locales.includes(rawLang as Locale) ? rawLang : i18n.defaultLocale) as Locale;

  return {
    metadataBase: new URL(baseUrl),
    alternates: buildLocalizedAlternates({ lang, path: '' }),
    other: {
      'llms': '/llms.txt',
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (i18n.locales.includes(rawLang as Locale) ? rawLang : i18n.defaultLocale) as Locale;
  const dictionary = await getDictionary(lang);

  const localBusinessSchema = {
    '@type': 'LocalBusiness',
    name: 'Micro Padma Nusantara',
    description: 'Leading provider of innovative ICT and IoT solutions to empower businesses in the digital era.',
    url: baseUrl,
    telephone: '+628175200116',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Profesor Dr. Insinyur Soetami, Kp. Malangnengah, Cijoro Pasir',
      addressLocality: 'Rangkasbitung',
      addressRegion: 'Banten',
      postalCode: '42316',
      addressCountry: 'ID',
    },
    areaServed: [
        "ID", "SG", "MY", "TH", "VN", "PH"
    ],
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}/assets/img/home/og-image.jpg`,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+628175200116',
      contactType: 'Customer Service',
      email: 'micropadmanusantara@gmail.com'
    },
    sameAs: [
      'https://facebook.com/micropadmanusantara',
      'https://instagram.com/micropadmanusantara',
    ]
  };

  const websiteSchema = {
    '@type': 'WebSite',
    url: `${baseUrl}/${lang}`,
    name: 'Micro Padma Nusantara',
    inLanguage: lang,
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [localBusinessSchema, websiteSchema],
  };

  return (
    <>
      <HtmlLangSync lang={lang} />
      <script
        id="schema-markup"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <Header dictionary={dictionary} lang={lang} />
      {children}
      <WhatsAppButton dictionary={dictionary.whatsapp} />
      <div className="pb-16 md:pb-0">
        <Footer dictionary={dictionary} lang={lang} />
      </div>
      <MobileConsultBar
        lang={lang}
        label={dictionary.navigation.consultCta || dictionary.navigation.contactUs}
      />
      <CookieConsent dictionary={dictionary} lang={lang} />
      <Toaster />
      <SpeedInsights />
    </>
  );
}
