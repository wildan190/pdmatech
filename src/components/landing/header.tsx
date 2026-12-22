'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Cpu,
  FileText,
  Globe,
  Layers,
  Menu,
  Newspaper,
  ShieldCheck,
  Store,
  Users,
  Workflow,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import LanguageSwitcher from './language-switcher';
import { getNavigationPages } from '@/app/cms/pages/actions';
import { getNavLinks } from '@/app/cms/navigation/actions';

type HeaderProps = {
  dictionary: any;
  lang: string;
};

const Header = ({ dictionary, lang }: HeaderProps) => {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [customPages, setCustomPages] = useState<{ title: string; href: string }[]>([]);
  const [manualLinks, setManualLinks] = useState<{ title: string; href: string }[]>([]);

  useEffect(() => {
    getNavigationPages(lang, 'navbar').then(setCustomPages);
    getNavLinks(lang, 'navbar').then(setManualLinks);
  }, [lang]);

  const solutionsComponents = [
    {
      title: dictionary.ictSolutionsSubMenu.enterprise.title,
      href: `/${lang}/ict-solutions/enterprise`,
      description: dictionary.ictSolutionsSubMenu.enterprise.description,
      icon: Layers,
    },
    {
      title: dictionary.ictSolutionsSubMenu.web.title,
      href: `/${lang}/ict-solutions/web`,
      description: dictionary.ictSolutionsSubMenu.web.description,
      icon: Globe,
    },
    {
      title: dictionary.ictSolutionsSubMenu.umkm.title,
      href: `/${lang}/ict-solutions/umkm`,
      description: dictionary.ictSolutionsSubMenu.umkm.description,
      icon: Store,
    },
    {
      title: dictionary.ictSolutionsSubMenu.iot.title,
      href: `/${lang}/ict-solutions/iot`,
      description: dictionary.ictSolutionsSubMenu.iot.description,
      icon: Cpu,
    },
    {
      title: dictionary.programSubMenu.website1jt.title,
      href: `/${lang}/program/website-1jt`,
      description: dictionary.programSubMenu.website1jt.description,
      icon: Globe,
    },
  ];

  const aboutUsComponents = [
    {
      title: dictionary.aboutUsSubMenu.company.title,
      href: `/${lang}/about/company`,
      description: dictionary.aboutUsSubMenu.company.description,
      icon: Building2,
    },
    {
      title: dictionary.aboutUsSubMenu.people.title,
      href: `/${lang}/about/people`,
      description: dictionary.aboutUsSubMenu.people.description,
      icon: Users,
    },
    {
      title: dictionary.aboutUsSubMenu.howWeWork?.title || dictionary.navigation.howWeWork || 'How We Work',
      href: `/${lang}/how-we-work`,
      description: dictionary.aboutUsSubMenu.howWeWork?.description || '',
      icon: Workflow,
    },
    {
      title: dictionary.aboutUsSubMenu.privacy.title,
      href: `/${lang}/about/privacy`,
      description: dictionary.aboutUsSubMenu.privacy.description,
      icon: ShieldCheck,
    },
  ];

  const insightComponents = [
    {
      title: dictionary.insightSubMenu.article.title,
      href: `/${lang}/insight/article`,
      description: dictionary.insightSubMenu.article.description,
      icon: FileText,
    },
    {
      title: dictionary.insightSubMenu.news.title,
      href: `/${lang}/insight/news`,
      description: dictionary.insightSubMenu.news.description,
      icon: Newspaper,
    },
    {
      title: dictionary.insightSubMenu.brochure.title,
      href: `/${lang}/insight/brochure`,
      description: dictionary.insightSubMenu.brochure.description,
      icon: FileText,
    },
  ];

  const isActive = (href: string) => {
    if (href === `/${lang}`) return pathname === `/${lang}` || pathname === `/${lang}/`;
    return pathname?.startsWith(href);
  };

  const navLinkClass = (active: boolean) =>
    cn(
      'inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap',
      active
        ? 'text-primary bg-primary/10'
        : 'text-foreground/80 hover:text-foreground hover:bg-muted/70'
    );

  const handleLinkClick = () => {
    setSheetOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
      <div className="container flex h-16 md:h-[72px] items-center justify-between gap-4">
        {/* Brand */}
        <Link href={`/${lang}`} className="flex items-center gap-2.5 shrink-0 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M4 17V7l4.5 5L13 7v10M16.5 17V7h2.5a3 3 0 0 1 0 6h-2.5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-none">
            <div className="font-bold font-headline text-base tracking-tight text-foreground">
              Micro Padma Nusantara
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5 hidden sm:block">
              {dictionary.header.tagline}
            </div>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          <Link href={`/${lang}`} className={navLinkClass(isActive(`/${lang}`))}>
            {dictionary.navigation.home || 'Home'}
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                navLinkClass(pathname?.includes('/ict-solutions') || pathname?.includes('/program')),
                'outline-none'
              )}
            >
              <span>{dictionary.navigation.solutions || dictionary.navigation.ictSolutions}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[340px] p-2">
              {solutionsComponents.map((item) => {
                const Icon = item.icon;
                return (
                  <DropdownMenuItem key={item.href} asChild className="p-0 focus:bg-transparent">
                    <Link
                      href={item.href}
                      className="flex items-start gap-3 rounded-md p-2.5 hover:bg-accent transition-colors w-full"
                    >
                      <div className="mt-0.5 rounded-md bg-primary/10 p-1.5 text-primary shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium leading-none text-foreground">{item.title}</div>
                        <p className="text-xs text-muted-foreground line-clamp-2 leading-snug">{item.description}</p>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href={`/${lang}/industries`} className={navLinkClass(isActive(`/${lang}/industries`))}>
            {dictionary.navigation.industries || 'Industries'}
          </Link>

          <Link href={`/${lang}/insight/use-case`} className={navLinkClass(isActive(`/${lang}/insight/use-case`))}>
            {dictionary.navigation.portfolio || 'Portfolio'}
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                navLinkClass(pathname?.includes('/about') || pathname?.includes('/how-we-work')),
                'outline-none'
              )}
            >
              <span>{dictionary.navigation.aboutUs}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[320px] p-2">
              {aboutUsComponents.map((item) => {
                const Icon = item.icon;
                return (
                  <DropdownMenuItem key={item.href} asChild className="p-0 focus:bg-transparent">
                    <Link
                      href={item.href}
                      className="flex items-start gap-3 rounded-md p-2.5 hover:bg-accent transition-colors w-full"
                    >
                      <div className="mt-0.5 rounded-md bg-primary/10 p-1.5 text-primary shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium leading-none text-foreground">{item.title}</div>
                        {item.description && (
                          <p className="text-xs text-muted-foreground line-clamp-2 leading-snug">{item.description}</p>
                        )}
                      </div>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                navLinkClass(
                  pathname?.includes('/insight/article') ||
                    pathname?.includes('/insight/news') ||
                    pathname?.includes('/insight/brochure')
                ),
                'outline-none'
              )}
            >
              <span>{dictionary.navigation.insights || dictionary.navigation.insight}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[300px] p-2">
              {insightComponents.map((item) => {
                const Icon = item.icon;
                return (
                  <DropdownMenuItem key={item.href} asChild className="p-0 focus:bg-transparent">
                    <Link
                      href={item.href}
                      className="flex items-start gap-3 rounded-md p-2.5 hover:bg-accent transition-colors w-full"
                    >
                      <div className="mt-0.5 rounded-md bg-primary/10 p-1.5 text-primary shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium leading-none text-foreground">{item.title}</div>
                        <p className="text-xs text-muted-foreground line-clamp-2 leading-snug">{item.description}</p>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          {[...manualLinks, ...customPages].map((page) => (
            <Link key={page.href} href={page.href} className={navLinkClass(isActive(page.href))}>
              {page.title}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <LanguageSwitcher lang={lang} />
          <Button asChild size="sm" className="h-9 px-4 font-semibold shadow-sm">
            <Link href={`/${lang}/contact`} className="flex items-center gap-1.5">
              <span>{dictionary.navigation.consultCta || dictionary.navigation.contactUs}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher lang={lang} />
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="h-10 w-10">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto w-[300px] sm:w-[360px]">
              <SheetHeader className="mb-4 text-left">
                <SheetTitle className="font-headline text-base">Micro Padma Nusantara</SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-1 border-b pb-3">
                <Link
                  href={`/${lang}`}
                  className="rounded-md px-2 py-2.5 text-sm font-medium hover:bg-muted"
                  onClick={handleLinkClick}
                >
                  {dictionary.navigation.home || 'Home'}
                </Link>
                <Link
                  href={`/${lang}/industries`}
                  className="rounded-md px-2 py-2.5 text-sm font-medium hover:bg-muted"
                  onClick={handleLinkClick}
                >
                  {dictionary.navigation.industries || 'Industries'}
                </Link>
                <Link
                  href={`/${lang}/insight/use-case`}
                  className="rounded-md px-2 py-2.5 text-sm font-medium hover:bg-muted"
                  onClick={handleLinkClick}
                >
                  {dictionary.navigation.portfolio || 'Portfolio'}
                </Link>
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="solutions">
                  <AccordionTrigger className="text-sm font-medium px-2">
                    {dictionary.navigation.solutions || dictionary.navigation.ictSolutions}
                  </AccordionTrigger>
                  <AccordionContent className="pl-4">
                    <div className="grid gap-2">
                      {solutionsComponents.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-sm text-muted-foreground hover:text-foreground py-1.5"
                          onClick={handleLinkClick}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="about-us">
                  <AccordionTrigger className="text-sm font-medium px-2">
                    {dictionary.navigation.aboutUs}
                  </AccordionTrigger>
                  <AccordionContent className="pl-4">
                    <div className="grid gap-2">
                      {aboutUsComponents.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-sm text-muted-foreground hover:text-foreground py-1.5"
                          onClick={handleLinkClick}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="insight">
                  <AccordionTrigger className="text-sm font-medium px-2">
                    {dictionary.navigation.insights || dictionary.navigation.insight}
                  </AccordionTrigger>
                  <AccordionContent className="pl-4">
                    <div className="grid gap-2">
                      {insightComponents.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-sm text-muted-foreground hover:text-foreground py-1.5"
                          onClick={handleLinkClick}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {[...manualLinks, ...customPages].length > 0 && (
                  <AccordionItem value="custom-pages">
                    <AccordionTrigger className="text-sm font-medium px-2">More</AccordionTrigger>
                    <AccordionContent className="pl-4">
                      <div className="grid gap-2">
                        {[...manualLinks, ...customPages].map((page) => (
                          <Link
                            key={page.href}
                            href={page.href}
                            className="text-sm text-muted-foreground hover:text-foreground py-1.5"
                            onClick={handleLinkClick}
                          >
                            {page.title}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )}
              </Accordion>

              <Button asChild className="w-full mt-6 min-h-11 font-semibold">
                <Link href={`/${lang}/contact`} onClick={handleLinkClick}>
                  {dictionary.navigation.consultCta || dictionary.navigation.contactUs}
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
