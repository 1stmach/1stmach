import { type Locale } from '@/lib/i18n/translations';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { FactorySection } from '@/components/home/factory-section';
import { TeamSection } from '@/components/home/team-section';
import { ProductCarousel } from '@/components/home/product-carousel';
import { ContactSection } from '@/components/home/contact-section';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      {/* Section 1: Hero Carousel */}
      <HeroCarousel locale={locale as Locale} />
      
      {/* Section 2: Factory Introduction + Features */}
      <FactorySection locale={locale as Locale} />
      
      {/* Section 3: Team Section */}
      <TeamSection locale={locale as Locale} />
      
      {/* Section 4: Core Products Carousel */}
      <ProductCarousel locale={locale as Locale} />
      
      {/* Section 5: Contact & Quote Form */}
      <ContactSection locale={locale as Locale} />
    </>
  );
}
