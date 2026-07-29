'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type Locale, t } from '@/lib/i18n/translations';

interface HeroCarouselProps {
  locale: Locale;
}

interface Slide {
  titleKey: 'hero_slide1_title' | 'hero_slide2_title' | 'hero_slide3_title';
  descKey: 'hero_slide1_desc' | 'hero_slide2_desc' | 'hero_slide3_desc';
  bg: string;
  bgImage?: string;
  objectPosition?: string;
  imgHeight?: string;
  imgTop?: string;
}

const slides: Slide[] = [
  {
    titleKey: 'hero_slide1_title',
    descKey: 'hero_slide1_desc',
    bg: '',
    bgImage: '/images/hero/P1-M10.jpg',
    objectPosition: 'center',
    imgHeight: '100%',
    imgTop: '0%',
  },
  {
    titleKey: 'hero_slide2_title',
    descKey: 'hero_slide2_desc',
    bg: '',
    bgImage: '/images/hero/P1-M40.jpg',
  },
  {
    titleKey: 'hero_slide3_title',
    descKey: 'hero_slide3_desc',
    bg: '',
    bgImage: '/images/hero/P1-M18.jpg',
  },
];

export function HeroCarousel({ locale }: HeroCarouselProps) {
  const trans = t(locale);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="h-full" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`relative flex h-full min-w-0 flex-[0_0_100%] items-center justify-start overflow-hidden${slide.bgImage ? '' : ` bg-gradient-to-br ${slide.bg}`}`}
            >
              {/* Background Image + Dark Overlay (replaces gradient + pattern) */}
              {slide.bgImage && (
                <>
                  <img
                    src={slide.bgImage}
                    alt=""
                    className="absolute left-0 w-full object-cover"
                    style={{
                      height: slide.imgHeight ?? '100%',
                      top: slide.imgTop ?? '0%',
                      objectPosition: slide.objectPosition || 'center',
                    }}
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                </>
              )}

              {/* Content */}
              <div className="relative z-10 w-full max-w-xl px-6 pl-8 text-left sm:px-12 sm:pl-12 lg:max-w-2xl lg:pl-20">
                <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  {trans(slide.titleKey)}
                </h1>
                <p className="mb-8 max-w-lg text-pretty text-lg text-white/90 sm:text-xl">
                  {trans(slide.descKey)}
                </p>
                <Link href={`/${locale}/quote`}>
                  <Button
                    size="lg"
                    className="bg-orange px-8 py-6 text-lg font-bold text-white hover:bg-orange-hover"
                  >
                    {trans('hero_cta')}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`h-2 rounded-full transition-all ${
              index === selectedIndex ? 'w-8 bg-orange' : 'w-2 bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
