import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/dictionaries';
import { buildLocalizedMetadata } from '@/lib/seo';

const path = '/how-we-work';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const pageDict = dictionary.howWeWorkPage;

  return buildLocalizedMetadata({
    lang,
    path,
    title: pageDict.title,
    description: pageDict.description,
  });
}

export default async function HowWeWorkPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const pageDict = dictionary.howWeWorkPage;

  return (
    <main className="flex-grow bg-background">
      <section className="bg-secondary/50 py-4 border-b">
        <div className="container">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={`/${lang}`}>{dictionary.common.home}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{pageDict.breadcrumb}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gradient-to-b from-secondary/40 to-background">
        <div className="container max-w-4xl text-center">
          <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">
            {pageDict.badge}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
            {pageDict.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{pageDict.description}</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pageDict.steps.map((item: { step: string; title: string; description: string }) => (
              <Card key={item.step} className="border shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm shrink-0">
                      {item.step}
                    </span>
                    <CardTitle className="text-xl font-headline">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-14 border-primary/20 bg-primary/5">
            <CardContent className="p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Micro Padma Nusantara</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold font-headline">{pageDict.ctaTitle}</h2>
                <p className="text-muted-foreground">{pageDict.ctaDescription}</p>
              </div>
              <Button size="lg" asChild className="shrink-0 min-h-12">
                <Link href={`/${lang}/contact`}>
                  {pageDict.ctaButton} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
