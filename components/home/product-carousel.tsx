'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { type Locale, t } from '@/lib/i18n/translations';
import { coreProducts } from '@/lib/data/products';

interface ProductCarouselProps {
  locale: Locale;
}

export function ProductCarousel({ locale }: ProductCarouselProps) {
  const trans = t(locale);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="bg-navy py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {trans('products_title')}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 disabled:opacity-50"
              aria-label="Previous product"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 disabled:opacity-50"
              aria-label="Next product"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {coreProducts.map((product) => (
              <div key={product.id} className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%]">
                <Card className="h-full border-none bg-navy-light">
                  {/* Product Image */}
                  <div className="flex aspect-[4/3] items-center justify-center bg-navy-dark/50">
                    <Package className="h-20 w-20 text-white/20" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="mb-4 text-xl font-semibold text-white">
                      {product.name}
                    </h3>

                    {/* Specs */}
                    <div className="mb-6 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_motor_power')}</span>
                        <span className="text-white">{product.specs.motorPower}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_max_height')}</span>
                        <span className="text-white">{product.specs.maxHeight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_output')}</span>
                        <span className="text-white">{product.specs.output}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_cylinder')}</span>
                        <span className="text-white">{product.specs.cylinder}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_hopper')}</span>
                        <span className="text-white">{product.specs.hopper}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_weight')}</span>
                        <span className="text-white">{product.specs.weight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_dimension')}</span>
                        <span className="text-white">{product.specs.dimension}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">{trans('param_concrete_grade')}</span>
                        <span className="text-white">{product.specs.concreteGrade}</span>
                      </div>
                    </div>

                    <Link href={`/${locale}/quote?product=${product.id}`}>
                      <Button className="w-full bg-orange text-white hover:bg-orange-hover">
                        {trans('product_cta')}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
