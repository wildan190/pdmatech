import type { Metadata } from 'next';
import { Locale, i18n } from '@/i18n.config';

export const SITE_URL = 'https://mpnsolutions.my.id';

type BuildAlternatesOptions = {
  lang: Locale;
  path?: string;
};

/**
 * Builds canonical and reciprocal hreflang alternates for a given locale and route path.
 * Ensures every subpage points to its equivalent localized URL rather than the homepage.
 */
export function buildLocalizedAlternates({ lang, path = '' }: BuildAlternatesOptions): Metadata['alternates'] {
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const canonical = `${SITE_URL}/${lang}${normalizedPath}`;

  const languages = i18n.locales.reduce<Record<string, string>>((acc, locale) => {
    acc[locale] = `${SITE_URL}/${locale}${normalizedPath}`;
    return acc;
  }, {});

  languages['x-default'] = `${SITE_URL}/id${normalizedPath}`;

  return {
    canonical,
    languages,
  };
}

type BuildPageMetadataOptions = {
  lang: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string | string[];
  image?: string;
  type?: 'website' | 'article';
};

/**
 * Builds complete, localized Next.js Metadata with canonical, hreflang, OpenGraph, and Twitter tags.
 */
export function buildLocalizedMetadata({
  lang,
  path = '',
  title,
  description,
  keywords,
  image,
  type = 'website',
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const url = `${SITE_URL}/${lang}${normalizedPath}`;
  const ogLocaleMap: Record<Locale, string> = {
    id: 'id_ID',
    en: 'en_US',
    zh: 'zh_CN',
  };

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: buildLocalizedAlternates({ lang, path: normalizedPath }),
    openGraph: {
      title,
      description,
      url,
      siteName: 'Micro Padma Nusantara',
      locale: ogLocaleMap[lang],
      type,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
