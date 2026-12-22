import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Hotel,
  Plane,
  ShoppingBag,
  Truck,
} from 'lucide-react';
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
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/dictionaries';
import { buildLocalizedMetadata } from '@/lib/seo';

const path = '/industries';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const pageDict = dictionary.industriesPage;

  return buildLocalizedMetadata({
    lang,
    path,
    title: pageDict.title,
    description: pageDict.description,
  });
}

const industryIcons: Record<string, React.ReactNode> = {
  construction: <Building2 className="h-6 w-6 text-primary" />,
  travel: <Plane className="h-6 w-6 text-primary" />,
  hospitality: <Hotel className="h-6 w-6 text-primary" />,
  retail: <ShoppingBag className="h-6 w-6 text-primary" />,
  distribution: <Truck className="h-6 w-6 text-primary" />,
  education: <GraduationCap className="h-6 w-6 text-primary" />,
};

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const pageDict = dictionary.industriesPage;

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
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild className="min-h-12">
              <Link href={`/${lang}/contact`}>
                {pageDict.ctaPrimary} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="min-h-12">
              <Link href={`/${lang}/how-we-work`}>
                {dictionary.navigation.howWeWork || 'How We Work'}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pageDict.items.map((item: {
              id: string;
              name: string;
              tagline: string;
              problem: string;
              solution: string;
              deliverables: string[];
            }) => (
              <Card key={item.id} id={item.id} className="flex flex-col border shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-primary/10 shrink-0">
                      {industryIcons[item.id] || <Building2 className="h-6 w-6 text-primary" />}
                    </div>
                    <div>
                      <CardTitle className="text-xl font-headline">{item.name}</CardTitle>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground/90">{item.tagline}</p>
                </CardHeader>

                <CardContent className="flex-grow space-y-4 text-sm">
                  <div className="rounded-md bg-destructive/5 border border-destructive/15 p-3">
                    <p className="font-semibold text-destructive text-xs uppercase tracking-wide mb-1">
                      {pageDict.problemLabel}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">{item.problem}</p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{item.solution}</p>

                  <div>
                    <p className="font-semibold text-foreground text-xs uppercase tracking-wide mb-2">
                      {pageDict.deliverablesLabel}
                    </p>
                    <ul className="space-y-1.5">
                      {item.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter className="pt-4 border-t">
                  <Button variant="outline" asChild className="w-full min-h-11">
                    <Link href={`/${lang}/contact`}>
                      {pageDict.ctaDemo} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
