
import { Metadata } from 'next';
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Cpu, Map, Leaf, Factory } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/dictionaries';
import ParallaxImage from '@/components/shared/parallax-image';

const baseUrl = 'https://mpnsolutions.my.id';
const path = '/ict-solutions/iot';

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  
  const titles: Record<Locale, string> = {
    en: "IoT Solutions Provider for Southeast Asia | IIoT & Asset Tracking",
    id: "Penyedia Solusi IoT untuk Asia Tenggara | IIoT & Pelacakan Aset",
    zh: "东南亚物联网解决方案提供商 | 工业物联网与资产跟踪"
  };

  const descriptions: Record<Locale, string> = {
    en: 'End-to-end IoT solutions for manufacturing, logistics, and smart cities in Southeast Asia. Get a consultation for platform integration and 24/7 support.',
    id: 'Solusi IoT end-to-end untuk manufaktur, logistik, dan kota pintar di Asia Tenggara. Dapatkan konsultasi untuk integrasi platform dan dukungan 24/7.',
    zh: '为东南亚的制造业、物流和智慧城市提供端到端的物联网解决方案。获取平台集成和全天候支持的咨询。'
  };

  const keywords: Record<Locale, string[]> = {
    en: ['end-to-end IoT solutions provider Southeast Asia', 'IIoT for manufacturing automation', 'IoT asset tracking and logistics', 'predictive maintenance IoT for industry', 'smart city IoT system integrator SEA', 'custom IoT platform development', 'Bahtera Herbal', 'bahtera herbal', 'rumah sehat bahtera herbal', 'rsbh', 'rs bahtera herbal'],
    id: ['penyedia solusi IoT end-to-end Asia Tenggara', 'IIoT untuk otomasi manufaktur', 'pelacakan aset dan logistik IoT', 'predictive maintenance IoT untuk industri', 'integrator sistem IoT kota pintar', 'pengembangan platform IoT kustom', 'Bahtera Herbal', 'bahtera herbal', 'rumah sehat bahtera herbal', 'rsbh', 'rs bahtera herbal'],
    zh: ['东南亚端到端物联网解决方案提供商', '制造业自动化IIoT', '物联网资产跟踪与物流', '工业预测性维护物联网', '智慧城市物联网系统集成商', '定制物联网平台开发', 'Bahtera Herbal', 'bahtera herbal', 'rumah sehat bahtera herbal', 'rsbh', 'rs bahtera herbal']
  };

  const canonicalUrl = `${baseUrl}/${lang}${path}`;
  const imageUrl = `${baseUrl}/assets/img/ict/iot.jpg`;

  return {
    title: titles[lang],
    description: descriptions[lang],
    keywords: keywords[lang],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/en${path}`,
        'id': `${baseUrl}/id${path}`,
        'zh': `${baseUrl}/zh${path}`,
        'x-default': `${baseUrl}/en${path}`,
      },
    },
    openGraph: {
      title: titles[lang],
      description: descriptions[lang],
      url: canonicalUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: titles[lang],
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[lang],
      description: descriptions[lang],
      images: [imageUrl],
    },
  };
}

const servicesData = [
    {
        icon: <Cpu className="w-8 h-8 text-primary" />,
        key: "monitoring",
        imageId: "iot-feature-1",
        imagePath: "/assets/img/ict/smartmonitoring.jpg"
    },
    {
        icon: <Map className="w-8 h-8 text-primary" />,
        key: "tracking",
        imageId: "iot-feature-3",
        imagePath: "/assets/img/ict/logistics.jpg"
    },
    {
        icon: <Factory className="w-8 h-8 text-primary" />,
        key: "automation",
        imageId: "iot-feature-4"
    },
    {
        icon: <Leaf className="w-8 h-8 text-primary" />,
        key: "agriculture",
        imageId: "iot-feature-2",
        imagePath: "/assets/img/ict/agriculture.jpg"
    }
];

const processData = (pageDict: any) => [
  {
    title: pageDict.process.step1.title,
    description: pageDict.process.step1.description
  },
  {
    title: pageDict.process.step2.title,
    description: pageDict.process.step2.description
  },
  {
    title: pageDict.process.step3.title,
    description: pageDict.process.step3.description
  },
  {
    title: pageDict.process.step4.title,
    description: pageDict.process.step4.description
  }
];

export default async function IotPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const pageDict = dictionary.iotPage;
  const heroImage = PlaceHolderImages.find(p => p.id === 'iot-hero');
  const processSteps = processData(pageDict);

  return (
    <main className="flex-grow">
      
      {/* Breadcrumb */}
      <section className="bg-secondary/50 py-4 border-b">
        <div className="container">
           <Breadcrumb>
              <BreadcrumbList>
                  <BreadcrumbItem>
                      <BreadcrumbLink asChild><Link href={`/${lang}`}>{dictionary.common.home}</Link></BreadcrumbLink>
                  </BreadcrumbItem>
                   <BreadcrumbSeparator />
                   <BreadcrumbItem>
                      <BreadcrumbLink asChild><Link href={`/${lang}/#services`}>{dictionary.navigation.ictSolutions}</Link></BreadcrumbLink>
                  </BreadcrumbItem>
                   <BreadcrumbSeparator />
                  <BreadcrumbItem>
                      <BreadcrumbPage>{pageDict.breadcrumb}</BreadcrumbPage>
                  </BreadcrumbItem>
              </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-start text-left overflow-hidden">
          {heroImage && (
            <ParallaxImage
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                priority
            />
          )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container text-white">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">{pageDict.hero.title}</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl">
            {pageDict.hero.description}
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 lg:py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
              <p className="font-semibold text-primary">{pageDict.overview.pretitle}</p>
              <h2 className="text-3xl font-bold font-headline mt-2">{pageDict.overview.title}</h2>
              <p className="text-muted-foreground text-lg mt-4">
                {pageDict.overview.description}
              </p>
          </div>
        </div>
      </section>

      {/* Our IoT Applications */}
      <section className="py-20 lg:py-24 bg-secondary/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">{pageDict.applications.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {pageDict.applications.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesData.map((service) => {
               const image = PlaceHolderImages.find(p => p.id === service.imageId);
               const serviceText = pageDict.applications[service.key as keyof typeof pageDict.applications] as { title: string; description: string };
               return(
              <Card key={service.key} className="group overflow-hidden flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden">
                      {service.imagePath ? (
                          <Image
                              src={service.imagePath}
                              alt={serviceText.description}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                      ) : image && (
                          <Image
                              src={image.imageUrl}
                              alt={image.description}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              data-ai-hint={image.imageHint}
                          />
                      )}
                  </div>
                  <CardHeader>
                      <div className="flex items-start gap-4">
                          <div className="bg-primary/10 p-3 rounded-full flex-shrink-0 mt-1">
                              {service.icon}
                          </div>
                          <CardTitle className="text-xl leading-tight">{serviceText.title}</CardTitle>
                      </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm">{serviceText.description}</p>
                  </CardContent>
              </Card>
               );
            })}
          </div>
        </div>
      </section>
      
      {/* Our Process */}
      <section className="py-20 lg:py-24 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
             <div className="space-y-4">
                <p className="font-semibold text-primary">{pageDict.process.pretitle}</p>
                <h2 className="text-3xl md:text-4xl font-bold font-headline">{pageDict.process.title}</h2>
                <p className="text-muted-foreground text-lg">{pageDict.process.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {processSteps.map((item, index) => (
                <div key={index} className="p-6 rounded-lg bg-secondary/30">
                    <h3 className="font-bold font-headline text-2xl text-primary mb-2">0{index+1}. {item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold font-headline mb-4">{pageDict.cta.title}</h2>
          <p className="max-w-2xl mx-auto mb-8">{pageDict.cta.description}</p>
          <Button size="lg" variant="secondary" asChild>
            <Link href={`/${lang}/#contact`}>
              {pageDict.cta.button} <ArrowRight className="ml-2"/>
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
