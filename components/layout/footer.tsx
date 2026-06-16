import Link from 'next/link';
import { Mail, Phone, MapPin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type Locale, t } from '@/lib/i18n/translations';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const trans = t(locale);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-orange font-bold text-white">
                1st
              </div>
              <span className="text-xl font-bold">1stMach</span>
            </div>
            <p className="text-sm text-primary-foreground/70">
              Chendong Machinery Factory
            </p>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Professional concrete pump manufacturer with over 20 years of experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-orange"
                >
                  {trans('nav_about')}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/products`}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-orange"
                >
                  {trans('nav_products')}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/cases`}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-orange"
                >
                  {trans('nav_cases')}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/quote`}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-orange"
                >
                  {trans('nav_quote')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">{trans('contact_title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <span className="text-sm text-primary-foreground/70">
                  Room 608, Building B, Tian Dao United Plaza, Yizhuang, Daxing District, Beijing, China
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange" />
                <a
                  href="tel:+86-15801069101"
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-orange"
                >
                  +86-15801069101
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-orange" />
                <a
                  href="mailto:1stmach.com@gmail.com"
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-orange"
                >
                  1stmach.com@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Download Catalog */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">{trans('footer_download')}</h3>
            <p className="mb-4 text-sm text-primary-foreground/70">
              Download our product catalog in PDF format.
            </p>
            <Button className="w-full bg-orange text-white hover:bg-orange-hover">
              <Download className="mr-2 h-4 w-4" />
              {trans('footer_download')}
            </Button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-navy-light pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} 1stMach (Chendong Machinery Factory). {trans('footer_rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
