import type { Metadata } from 'next';
import Hero from '@/components/landing/hero';
import Experience from '@/components/landing/experience';
import ClimateBanner from '@/components/landing/climate-banner';
import OtherSolutions from '@/components/landing/other-solutions';
import OurTeam from '@/components/landing/our-team';
import Faq from '@/components/landing/faq';
import Contact from '@/components/landing/contact';
import { Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/dictionaries';
import OurClients from '@/components/landing/our-clients';
import BestServices from '@/components/landing/best-services';
import { buildLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;

  const titles: Record<Locale, string> = {
    id: 'Solusi Digital Terintegrasi untuk Bisnis yang Terus Berkembang',
    en: 'Digital Solutions Built Around Your Business',
    zh: '为企业发展打造专业数字化解决方案',
  };

  const descriptions: Record<Locale, string> = {
    id: 'Pengembangan website, aplikasi, sistem bisnis (ERP, CRM, POS), ICT, dan IoT untuk mendukung efisiensi operasional dan transformasi digital perusahaan Anda.',
    en: 'Custom websites, software development, business systems (ERP, CRM, POS), ICT, and IoT solutions tailored to your operational needs.',
    zh: '提供网站开发、定制软件、企业管理系统（ERP、CRM、POS）、ICT及物联网解决方案，助力企业提升运营效率。',
  };

  return buildLocalizedMetadata({
    lang,
    path: '',
    title: titles[lang],
    description: descriptions[lang],
  });
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <main className="flex-grow overflow-x-hidden">
      <Hero dictionary={dictionary.homePage.hero} lang={lang} />
      <Experience dictionary={dictionary.homePage.experience} />
      <BestServices dictionary={dictionary.homePage.bestServices} lang={lang} />
      <OurClients dictionary={dictionary.homePage.ourClients} lang={lang} />
      <ClimateBanner dictionary={dictionary.homePage.climateBanner} lang={lang} />
      <OtherSolutions dictionary={dictionary.homePage.services} lang={lang} />
      <OurTeam dictionary={dictionary.homePage.ourTeam} lang={lang} />
      <Faq dictionary={dictionary.homePage.faq} />
      <Contact dictionary={dictionary.homePage.contact} />
    </main>
  );
}
