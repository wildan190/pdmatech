'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import React from 'react';
import ParallaxImage from '../shared/parallax-image';
import Link from 'next/link';

type HeroProps = {
  dictionary: any;
  lang: string;
};

const Hero = ({ dictionary, lang }: HeroProps) => {
  const heroSlide = {
    id: 'slide1',
    headline: dictionary.slide1.headline,
    subheadline: dictionary.slide1.subheadline,
    cta1: dictionary.slide1.cta1,
    cta2: dictionary.slide1.cta2,
    cta1Link: `/${lang}/contact`,
    cta2Link: `/${lang}/industries`,
    imageUrl:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxhYnN0cmFjdCUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzYyMDkwMDExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageAlt: 'Digital infrastructure and enterprise technology network background.',
    imageHint: 'abstract technology',
  };

  return (
    <section
      id="hero"
      className="relative w-full h-[80vh] min-h-[580px] flex items-center justify-center text-center overflow-hidden"
    >
      <ParallaxImage
        src={heroSlide.imageUrl}
        alt={heroSlide.imageAlt}
        priority
        data-ai-hint={heroSlide.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/55 to-black/40" />

      <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight tracking-tight mb-5">
          {heroSlide.headline}
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
          {heroSlide.subheadline}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground min-h-12 px-7 text-base" asChild>
            <Link href={heroSlide.cta1Link}>
              {heroSlide.cta1} <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-black/30 backdrop-blur-sm border-white/80 text-white hover:bg-white/15 hover:text-white min-h-12 px-7 text-base"
            asChild
          >
            <Link href={heroSlide.cta2Link}>{heroSlide.cta2}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
