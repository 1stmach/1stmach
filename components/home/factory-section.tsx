'use client';

import Image from 'next/image';
import { Factory, ShieldCheck, Wrench, Globe, Users, Award, Truck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { type Locale, t } from '@/lib/i18n/translations';

interface FactorySectionProps {
  locale: Locale;
}

export function FactorySection({ locale }: FactorySectionProps) {
  const trans = t(locale);

  const features = [
    {
      icon: Factory,
      titleKey: 'feature1_title' as const,
      descKey: 'feature1_desc' as const,
    },
    {
      icon: ShieldCheck,
      titleKey: 'feature2_title' as const,
      descKey: 'feature2_desc' as const,
    },
    {
      icon: Wrench,
      titleKey: 'feature3_title' as const,
      descKey: 'feature3_desc' as const,
    },
    {
      icon: Globe,
      titleKey: 'feature4_title' as const,
      descKey: 'feature4_desc' as const,
    },
  ];

  const stats = [
    { icon: Factory, value: '20,000', label: 'm²', desc: trans('stat_factory') },
    { icon: Users, value: '200+', label: '', desc: trans('stat_employees') },
    { icon: Award, value: '15+', label: '', desc: trans('stat_years') },
    { icon: Truck, value: '80+', label: '', desc: trans('stat_countries') },
  ];

  return (
    <section className="bg-muted/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats Bar */}
        <div className="mb-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl bg-background p-6 shadow-sm transition-all hover:shadow-md"
              >
                <div className="absolute right-0 top-0 -mr-4 -mt-4 h-20 w-20 rounded-full bg-orange/5 transition-transform group-hover:scale-150" />
                <Icon className="relative mb-3 h-8 w-8 text-orange" />
                <div className="relative">
                  <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                  <span className="ml-1 text-lg font-medium text-orange">{stat.label}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{stat.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: Factory Image with overlay */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/factory/workshop.png"
                alt="Modern concrete pump manufacturing facility"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                  <span className="text-sm font-medium text-white">{trans('factory_operational')}</span>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-orange p-4 shadow-lg lg:block">
              <div className="text-center text-white">
                <div className="text-3xl font-bold">ISO</div>
                <div className="text-sm">9001:2015</div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:pl-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange/10 px-4 py-1.5 text-sm font-medium text-orange">
              <Factory className="h-4 w-4" />
              {trans('about_us')}
            </div>
            <h2 className="mb-6 text-balance text-3xl font-bold text-foreground sm:text-4xl">
              {trans('factory_title')}
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">{trans('factory_desc1')}</p>
              <p className="leading-relaxed">{trans('factory_desc2')}</p>
              <p className="leading-relaxed">{trans('factory_desc3')}</p>
              <p className="font-medium text-foreground">{trans('factory_desc4')}</p>
            </div>

            {/* Feature Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card 
                    key={index} 
                    className="group border-border/50 bg-background transition-all hover:border-orange/30 hover:shadow-md"
                  >
                    <CardContent className="p-4">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-navy/10 transition-colors group-hover:bg-orange/10">
                        <Icon className="h-5 w-5 text-navy transition-colors group-hover:text-orange" />
                      </div>
                      <h3 className="mb-1 font-semibold text-foreground">
                        {trans(feature.titleKey)}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {trans(feature.descKey)}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
