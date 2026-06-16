import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { type Locale, isRtl, locales } from '@/lib/i18n/translations';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  
  const seoKeywords: Record<string, string> = {
    en: 'concrete pump, concrete pump manufacturer, construction machinery, 1stMach',
    zh: '混凝土泵, 混凝土泵制造商, 建筑机械, 1stMach',
    ru: 'бетононасос, производитель бетононасосов, строительная техника, 1stMach',
    es: 'bomba de concreto, fabricante de bombas de concreto, maquinaria de construcción, 1stMach',
    ar: 'مضخة الخرسانة, مصنع مضخات الخرسانة, آلات البناء, 1stMach',
  };

  const titles: Record<string, string> = {
    en: '1stMach - Professional Concrete Pump Manufacturer',
    zh: '1stMach - 专业混凝土泵制造商',
    ru: '1stMach - Профессиональный производитель бетононасосов',
    es: '1stMach - Fabricante Profesional de Bombas de Concreto',
    ar: '1stMach - مصنع مضخات الخرسانة المحترف',
  };

  const descriptions: Record<string, string> = {
    en: '1stMach (Chendong Machinery Factory) - Leading concrete pump manufacturer with 20+ years experience. Professional construction machinery solutions for global clients.',
    zh: '1stMach（辰东机械厂）- 拥有20多年经验的领先混凝土泵制造商。为全球客户提供专业的建筑机械解决方案。',
    ru: '1stMach (Завод Chendong Machinery) - Ведущий производитель бетононасосов с 20+ летним опытом. Профессиональные решения строительной техники для клиентов по всему миру.',
    es: '1stMach (Fábrica de Maquinaria Chendong) - Fabricante líder de bombas de concreto con más de 20 años de experiencia. Soluciones profesionales de maquinaria de construcción para clientes globales.',
    ar: '1stMach (مصنع تشيندونغ للآلات) - شركة رائدة في تصنيع مضخات الخرسانة مع خبرة تزيد عن 20 عامًا. حلول آلات البناء المهنية للعملاء في جميع أنحاء العالم.',
  };

  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
    keywords: seoKeywords[locale] || seoKeywords.en,
    openGraph: {
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
      type: 'website',
      locale: locale,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const rtl = isRtl(locale as Locale);

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} className="flex min-h-screen flex-col">
      <Header locale={locale as Locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale as Locale} />
    </div>
  );
}
