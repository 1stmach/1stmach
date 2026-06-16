import Link from 'next/link';
import { type Locale, t } from '@/lib/i18n/translations';
import { products, productCategories } from '@/lib/data/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Package, ArrowRight } from 'lucide-react';

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const trans = t(locale as Locale);

  const categoryNames: Record<string, string> = {
    small: trans('products_small'),
    medium: trans('products_medium'),
    electric: trans('products_electric'),
    diesel: trans('products_diesel'),
  };

  const groupedProducts = productCategories.map((category) => ({
    ...category,
    name: categoryNames[category.key],
    products: products.filter((p) => p.category === category.key),
  }));

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              {trans('products_page_title')}
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              Professional concrete pump solutions for every construction need
            </p>
          </div>
        </div>
      </section>

      {/* Products by Category */}
      {groupedProducts.map((category) => (
        <section
          key={category.key}
          className={`py-16 ${category.key === 'medium' || category.key === 'diesel' ? 'bg-muted/50' : 'bg-background'}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-foreground sm:text-3xl">
              {category.name}
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {category.products.map((product) => (
                <Card key={product.id} className="overflow-hidden border-border bg-card">
                  {/* Product Image */}
                  <div className="flex aspect-[4/3] items-center justify-center bg-muted">
                    <Package className="h-16 w-16 text-navy/20" />
                  </div>

                  <CardContent className="p-6">
                    <h3 className="mb-4 text-lg font-semibold text-foreground">
                      {product.name}
                    </h3>

                    {/* Quick Specs */}
                    <div className="mb-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{trans('param_motor_power')}</span>
                        <span className="font-medium text-foreground">{product.specs.motorPower}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{trans('param_max_height')}</span>
                        <span className="font-medium text-foreground">{product.specs.maxHeight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{trans('param_output')}</span>
                        <span className="font-medium text-foreground">{product.specs.output}</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Link href={`/${locale}/products/${product.id}`} className="flex-1">
                        <Button variant="outline" className="w-full">
                          {trans('products_view_details')}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                      <Link href={`/${locale}/quote?product=${product.id}`}>
                        <Button className="bg-orange text-white hover:bg-orange-hover">
                          {trans('product_cta')}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
