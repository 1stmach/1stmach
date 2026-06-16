import { Suspense } from 'react';
import { type Locale, t } from '@/lib/i18n/translations';
import { QuoteForm } from '@/components/quote/quote-form';

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const trans = t(locale as Locale);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              {trans('nav_quote')}
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              Get a personalized quote for your concrete pump requirements.
              Our team will respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="flex items-center justify-center py-20">Loading form...</div>}>
            <QuoteForm locale={locale as Locale} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
