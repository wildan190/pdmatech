'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import LanguageSwitcher from './language-switcher';
import { getNavigationPages } from '@/app/cms/pages/actions';
import { getNavLinks } from '@/app/cms/navigation/actions';

type HeaderProps = {
  dictionary: any;
  lang: string;
};

const Header = ({ dictionary, lang }: HeaderProps) => {
  const [sheetOpen, setSheetOpen] = React.useState(false);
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
    },
    {
      title: dictionary.ictSolutionsSubMenu.web.title,
      href: `/${lang}/ict-solutions/web`,
      description: dictionary.ictSolutionsSubMenu.web.description,
    },
    {
      title: dictionary.ictSolutionsSubMenu.umkm.title,
      href: `/${lang}/ict-solutions/umkm`,
      description: dictionary.ictSolutionsSubMenu.umkm.description,
    },
    {
      title: dictionary.ictSolutionsSubMenu.iot.title,
      href: `/${lang}/ict-solutions/iot`,
      description: dictionary.ictSolutionsSubMenu.iot.description,
    },
    {
      title: dictionary.programSubMenu.website1jt.title,
      href: `/${lang}/program/website-1jt`,
      description: dictionary.programSubMenu.website1jt.description,
    },
  ];

  const aboutUsComponents = [
    {
      title: dictionary.aboutUsSubMenu.company.title,
      href: `/${lang}/about/company`,
      description: dictionary.aboutUsSubMenu.company.description,
    },
    {
      title: dictionary.aboutUsSubMenu.people.title,
      href: `/${lang}/about/people`,
      description: dictionary.aboutUsSubMenu.people.description,
    },
    {
      title: dictionary.aboutUsSubMenu.howWeWork?.title || dictionary.navigation.howWeWork || 'How We Work',
      href: `/${lang}/how-we-work`,
      description: dictionary.aboutUsSubMenu.howWeWork?.description || '',
    },
    {
      title: dictionary.aboutUsSubMenu.privacy.title,
      href: `/${lang}/about/privacy`,
      description: dictionary.aboutUsSubMenu.privacy.description,
    },
  ];

  const insightComponents = [
    {
      title: dictionary.insightSubMenu.article.title,
      href: `/${lang}/insight/article`,
      description: dictionary.insightSubMenu.article.description,
    },
    {
      title: dictionary.insightSubMenu.news.title,
      href: `/${lang}/insight/news`,
      description: dictionary.insightSubMenu.news.description,
    },
    {
      title: dictionary.insightSubMenu.brochure.title,
      href: `/${lang}/insight/brochure`,
      description: dictionary.insightSubMenu.brochure.description,
    },
  ];

  const handleLinkClick = () => {
    setSheetOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href={`/${lang}`} className="flex items-start shrink-0">
          <div>
            <div className="font-bold font-headline text-lg leading-tight">Micro Padma Nusantara</div>
            <div className="text-xs text-muted-foreground">{dictionary.header.tagline}</div>
          </div>
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href={`/${lang}`}>{dictionary.navigation.home || 'Home'}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>{dictionary.navigation.solutions || dictionary.navigation.ictSolutions}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[440px] gap-3 p-4 md:w-[520px] lg:w-[600px] lg:grid-cols-2">
                  {solutionsComponents.map((component) => (
                    <ListItem key={component.href} title={component.title} href={component.href}>
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href={`/${lang}/industries`}>{dictionary.navigation.industries || 'Industries'}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href={`/${lang}/insight/use-case`}>{dictionary.navigation.portfolio || 'Portfolio'}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>{dictionary.navigation.aboutUs}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] lg:grid-cols-2">
                  {aboutUsComponents.map((component) => (
                    <ListItem key={component.href} title={component.title} href={component.href}>
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>{dictionary.navigation.insights || dictionary.navigation.insight}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[480px] lg:grid-cols-2">
                  {insightComponents.map((component) => (
                    <ListItem key={component.href} title={component.title} href={component.href}>
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {[...manualLinks, ...customPages].map((page) => (
              <NavigationMenuItem key={page.href}>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href={page.href}>{page.title}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href={`/${lang}/contact`}>{dictionary.navigation.contactUs}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem className="pl-1">
              <LanguageSwitcher lang={lang} />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher lang={lang} />
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="min-h-11 min-w-11">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto">
              <SheetHeader className="mb-6">
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </SheetHeader>
              <Link href={`/${lang}`} className="flex items-start" onClick={handleLinkClick}>
                <div>
                  <div className="font-bold font-headline text-lg">Micro Padma Nusantara</div>
                  <div className="text-sm text-muted-foreground">{dictionary.header.tagline}</div>
                </div>
              </Link>

              <div className="mt-6 flex flex-col gap-2 border-b pb-4">
                <Link href={`/${lang}`} className="py-2 text-base font-medium hover:text-primary" onClick={handleLinkClick}>
                  {dictionary.navigation.home || 'Home'}
                </Link>
                <Link href={`/${lang}/industries`} className="py-2 text-base font-medium hover:text-primary" onClick={handleLinkClick}>
                  {dictionary.navigation.industries || 'Industries'}
                </Link>
                <Link href={`/${lang}/insight/use-case`} className="py-2 text-base font-medium hover:text-primary" onClick={handleLinkClick}>
                  {dictionary.navigation.portfolio || 'Portfolio'}
                </Link>
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="solutions">
                  <AccordionTrigger className="text-base font-medium">
                    {dictionary.navigation.solutions || dictionary.navigation.ictSolutions}
                  </AccordionTrigger>
                  <AccordionContent className="pl-4">
                    <div className="grid gap-3">
                      {solutionsComponents.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-muted-foreground hover:text-foreground py-1"
                          onClick={handleLinkClick}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="about-us">
                  <AccordionTrigger className="text-base font-medium">{dictionary.navigation.aboutUs}</AccordionTrigger>
                  <AccordionContent className="pl-4">
                    <div className="grid gap-3">
                      {aboutUsComponents.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-muted-foreground hover:text-foreground py-1"
                          onClick={handleLinkClick}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="insight">
                  <AccordionTrigger className="text-base font-medium">
                    {dictionary.navigation.insights || dictionary.navigation.insight}
                  </AccordionTrigger>
                  <AccordionContent className="pl-4">
                    <div className="grid gap-3">
                      {insightComponents.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-muted-foreground hover:text-foreground py-1"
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
                    <AccordionTrigger className="text-base font-medium">More</AccordionTrigger>
                    <AccordionContent className="pl-4">
                      <div className="grid gap-3">
                        {[...manualLinks, ...customPages].map((page) => (
                          <Link
                            key={page.href}
                            href={page.href}
                            className="text-muted-foreground hover:text-foreground py-1"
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

              <Button asChild className="w-full mt-6 min-h-11">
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

const ListItem = React.forwardRef<React.ElementRef<'a'>, React.ComponentPropsWithoutRef<'a'>>(
  ({ className, title, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <Link
            href={props.href ?? ''}
            ref={ref}
            className={cn(
              'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
              className
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
          </Link>
        </NavigationMenuLink>
      </li>
    );
  }
);
ListItem.displayName = 'ListItem';

export default Header;
