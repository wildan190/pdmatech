'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getNavLinks } from '@/app/cms/navigation/actions';
import { getNavigationPages } from '@/app/cms/pages/actions';

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

type FooterProps = {
    dictionary: any;
    lang: string;
}

const Footer = ({ dictionary, lang }: FooterProps) => {
  const [dynamicLinks, setDynamicLinks] = useState<{title: string, href: string}[]>([]);
  const [customPages, setCustomPages] = useState<{title: string, href: string}[]>([]);

  useEffect(() => {
    // Load manual footer links from Navigation Management
    getNavLinks(lang, 'footer').then(setDynamicLinks);
    // Load pages marked as "Show in Footer"
    getNavigationPages(lang, 'footer').then(setCustomPages);
  }, [lang]);

  const companyLinks = [
    { href: `/${lang}/about/company`, label: dictionary.aboutUsSubMenu.company.title },
    { href: `/${lang}/about/people`, label: dictionary.aboutUsSubMenu.people.title },
    { href: `/${lang}/career`, label: dictionary.careerPage.breadcrumb },
    { href: `/${lang}/investor`, label: dictionary.investorPage.breadcrumb },
  ];

  const resourceLinks = [
    { href: `/${lang}/insight/news`, label: dictionary.insightSubMenu.news.title },
    { href: `/${lang}/insight/article`, label: dictionary.insightSubMenu.article.title },
    { href: `/${lang}/insight/brochure`, label: dictionary.insightSubMenu.brochure.title },
    { href: `/${lang}/insight/use-case`, label: dictionary.insightSubMenu.useCase.title },
  ];
  
  return (
    <footer className="border-t bg-card text-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          {/* Company Info */}
          <div className="md:col-span-1">
            <Link href={`/${lang}`} className="flex items-start justify-center md:justify-start">
              <div>
                <div className="font-bold font-headline text-lg">Micro Padma Nusantara</div>
                <div className="text-sm text-muted-foreground">{dictionary.header.tagline}</div>
              </div>
            </Link>
             <p className="text-sm text-muted-foreground mt-4">
              {dictionary.footer.tagline}
            </p>
            <div className="flex space-x-4 justify-center md:justify-start mt-4">
                <a href="https://facebook.com/micropadmanusantara" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><FacebookIcon className="h-5 w-5" /><span className="sr-only">Facebook</span></a>
                <a href="https://instagram.com/micropadmanusantara" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><InstagramIcon className="h-5 w-5" /><span className="sr-only">Instagram</span></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
             <h3 className="font-semibold mb-4">{dictionary.footer.company}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {companyLinks.map(link => (
                <li key={link.href}><Link href={link.href} className="hover:text-primary transition-colors">{link.label}</Link></li>
              ))}
              {/* Combine dynamic pages and dynamic links */}
              {[...dynamicLinks, ...customPages].map(link => (
                <li key={link.href}><Link href={link.href} className="hover:text-primary transition-colors">{link.title}</Link></li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4">{dictionary.footer.resources}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {resourceLinks.map(link => (
                <li key={link.href}><Link href={link.href} className="hover:text-primary transition-colors">{link.label}</Link></li>
              ))}
               <li><Link href={`/${lang}/about/privacy`} className=" hover:text-primary transition-colors">{dictionary.aboutUsSubMenu.privacy.title}</Link></li>
               <li><Link href={`/${lang}/contact`} className=" hover:text-primary transition-colors">{dictionary.navigation.contactUs}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4">{dictionary.footer.contactUs}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3 justify-center md:justify-start">
                    <MapPin className="h-4 w-4 mt-1 shrink-0 text-primary" />
                    <span>Jl. Profesor Dr. Insinyur Soetami, Kp. Malangnengah, Cijoro Pasir, Rangkasbitung, Lebak, Banten 42316</span>
                </li>
                 <li className="flex items-start gap-3 justify-center md:justify-start">
                    <Mail className="h-4 w-4 mt-1 shrink-0 text-primary" />
                    <a href="mailto:micropadmanusantara@gmail.com" className="hover:text-primary transition-colors">micropadmanusantara@gmail.com</a>
                </li>
                 <li className="flex items-start gap-3 justify-center md:justify-start">
                    <Phone className="h-4 w-4 mt-1 shrink-0 text-primary" />
                    <a href="tel:+628175200116" className="hover:text-primary transition-colors">+628175200116</a>
                </li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Micro Padma Nusantara. {dictionary.footer.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;