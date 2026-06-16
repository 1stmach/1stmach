import Link from 'next/link';
import { notFound } from 'next/navigation';
import { type Locale, t } from '@/lib/i18n/translations';
import { products, getProductById } from '@/lib/data/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Package, ArrowLeft, CheckCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function generateStaticParams() {
  return products.map((product) => ({
    productId: product.id,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; productId: string }>;
}) {
  const { locale, productId } = await params;
  const trans = t(locale as Locale);
  const product = getProductById(productId);

  if (!product) {
    notFound();
  }

  const features = [
    'High-efficiency hydraulic system',
    'Heavy-duty wear-resistant components',
    'Easy maintenance design',
    'Remote monitoring capable',
    'Energy-saving technology',
    'Low noise operation',
  ];

  return (
    <div className="pt-16">
      {/* Breadcrumb */}
      <section className="bg-muted/50 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <Link href={`/${locale}/products`} className="text-muted-foreground hover:text-foreground">
              {trans('nav_products')}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}/products`}
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Product Images */}
            <div>
              <div className="flex aspect-square items-center justify-center rounded-lg bg-muted">
                <Package className="h-32 w-32 text-navy/20" />
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="flex aspect-square items-center justify-center rounded bg-muted"
                  >
                    <Package className="h-8 w-8 text-navy/20" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                {product.name}
              </h1>

              <p className="mb-6 text-muted-foreground">
                Professional concrete pump designed for efficient and reliable performance
                on construction sites. Features advanced hydraulic technology and
                durable components for long-lasting operation.
              </p>

              {/* Quick Quote Button */}
              <Link href={`/${locale}/quote?product=${product.id}`}>
                <Button
                  size="lg"
                  className="mb-8 w-full bg-orange text-white hover:bg-orange-hover sm:w-auto"
                >
                  {trans('product_cta')}
                </Button>
              </Link>

              <Separator className="my-6" />

              {/* Features */}
              <h3 className="mb-4 font-semibold text-foreground">Key Features</h3>
              <div className="mb-6 grid grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="bg-muted/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-foreground">
            Technical Specifications
          </h2>

          <Card className="border-border bg-card">
            <CardContent className="p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_motor_power')}</span>
                  <span className="text-muted-foreground">{product.specs.motorPower}</span>
                </div>
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_max_height')}</span>
                  <span className="text-muted-foreground">{product.specs.maxHeight}</span>
                </div>
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_output')}</span>
                  <span className="text-muted-foreground">{product.specs.output}</span>
                </div>
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_cylinder')}</span>
                  <span className="text-muted-foreground">{product.specs.cylinder}</span>
                </div>
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_hopper')}</span>
                  <span className="text-muted-foreground">{product.specs.hopper}</span>
                </div>
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_weight')}</span>
                  <span className="text-muted-foreground">{product.specs.weight}</span>
                </div>
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_dimension')}</span>
                  <span className="text-muted-foreground">{product.specs.dimension}</span>
                </div>
                <div className="flex justify-between border-b border-border py-3">
                  <span className="font-medium text-foreground">{trans('param_concrete_grade')}</span>
                  <span className="text-muted-foreground">{product.specs.concreteGrade}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fixed Quote Button */}
          <div className="mt-8 text-center">
            <Link href={`/${locale}/quote?product=${product.id}`}>
              <Button
                size="lg"
                className="bg-orange px-12 text-white hover:bg-orange-hover"
              >
                {trans('product_cta')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
