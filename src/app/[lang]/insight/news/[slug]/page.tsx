
import { Metadata } from 'next';
import Script from 'next/script';
import { Calendar, Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/dictionaries';
import clientPromise from '@/lib/mongodb';
import { Button } from '@/components/ui/button';
import { unstable_cache } from 'next/cache';
import { getMediaById } from '@/app/cms/media/actions';

type NewsDetailPageProps = {
  params: Promise<{ lang: Locale; slug: string }>;
};

const baseUrl = 'https://mpnsolutions.my.id';

type NewsDoc = {
  slug: string;
  lang: string;
  title: string;
  excerpt: string;
  content: string;
  keywords?: string;
  date: string;
  tags?: string[];
  image: string;
};

const getNewsDetail = (slug: string, lang: string) => unstable_cache(
  async () => {
    try {
      const client = await clientPromise;
      const db = client.db('mpn_cms');
      const news = await db.collection<NewsDoc>('news').findOne({ slug, lang });
      if (!news) return null;
      
      let imageSrc = news.image;
      if (news.image && news.image.length === 24 && !news.image.startsWith('data:')) {
        imageSrc = await getMediaById(news.image) || 'https://picsum.photos/seed/news/800/600';
      }

      return {
        ...news,
        _id: news._id.toString(),
        imageId: news.image,
        image: imageSrc
      };
    } catch (e) {
      console.error("Failed to fetch news detail:", e);
      return null;
    }
  },
  [`news-detail-${slug}-${lang}`],
  { tags: ['news', 'media'] }
)();

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const news = await getNewsDetail(slug, lang);
  
  if (!news) return { title: 'Not Found' };

  const canonicalUrl = `${baseUrl}/${lang}/insight/news/${slug}`;
  
  let ogImageUrl = news.image;
  if (news.imageId && news.imageId.length === 24 && !news.imageId.startsWith('http')) {
    ogImageUrl = `${baseUrl}/api/media/${news.imageId}`;
  }

  return {
    title: news.title,
    description: news.excerpt,
    keywords: news.keywords || '',
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: news.title,
      description: news.excerpt,
      url: canonicalUrl,
      images: ogImageUrl ? [{ url: ogImageUrl, width: 1200, height: 630, alt: news.title }] : [],
      type: 'article',
      siteName: 'Micro Padma Nusantara',
    },
    twitter: {
      card: 'summary_large_image',
      title: news.title,
      description: news.excerpt,
      images: ogImageUrl ? [ogImageUrl] : [],
    },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { lang, slug } = await params;
  const dictionary = await getDictionary(lang);
  const news = await getNewsDetail(slug, lang);

  if (!news) notFound();

  const canonicalUrl = `${baseUrl}/${lang}/insight/news/${slug}`;
  let ogImageUrl = news.image;
  if (news.imageId && news.imageId.length === 24 && !news.imageId.startsWith('http')) {
    ogImageUrl = `${baseUrl}/api/media/${news.imageId}`;
  }

  const newsSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: news.title,
    description: news.excerpt,
    image: ogImageUrl ? [ogImageUrl] : [],
    author: {
      '@type': 'Organization',
      name: 'Micro Padma Nusantara',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Micro Padma Nusantara',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/assets/img/home/og-image.jpg`,
      },
    },
    datePublished: news.date,
    dateModified: news.date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  return (
    <>
      <Script
        id="news-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsSchema) }}
      />
      <main className="flex-grow bg-background pb-20">
      <section className="bg-secondary/50 py-4 border-b">
        <div className="container">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild><Link href={`/${lang}`}>{dictionary.common.home}</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild><Link href={`/${lang}/insight/news`}>News</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="line-clamp-1">{news.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      <article className="container mt-12">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" asChild className="mb-8 p-0 hover:bg-transparent text-primary hover:underline">
            <Link href={`/${lang}/insight/news`} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to News
            </Link>
          </Button>

          <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl mb-10">
            <Image 
              src={news.image} 
              alt={news.title} 
              fill 
              className="object-cover" 
              priority 
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>

          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2 bg-secondary px-3 py-1 rounded-full">
                <Calendar className="w-4 h-4" />
                {new Date(news.date).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
              {news.tags && news.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {news.tags.map((tag: string) => (
                    <span key={tag} className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full">
                      <Tag className="w-3 h-3" /> {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline leading-tight">{news.title}</h1>
          </header>

          <div 
            className="prose prose-lg dark:prose-invert max-w-none prose-primary 
            prose-headings:font-headline prose-img:rounded-xl prose-a:text-primary news-content"
            dangerouslySetInnerHTML={{ __html: news.content }}
          />
        </div>
      </article>
    </main>
    </>
  );
}
