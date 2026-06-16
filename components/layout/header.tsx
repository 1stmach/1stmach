'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { type Locale, localeNames, t } from '@/lib/i18n/translations';

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const trans = t(locale);

  const navItems = [
    { href: `/${locale}/about`, label: trans('nav_about') },
    { href: `/${locale}/products`, label: trans('nav_products') },
    { href: `/${locale}/cases`, label: trans('nav_cases') },
    { href: `/${locale}/quote`, label: trans('nav_quote') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy text-primary-foreground shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-orange font-bold text-white">
              1st
            </div>
            <span className="text-xl font-bold tracking-tight">1stMach</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              >
                {item.label}
              </Link>
            ))}

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-primary-foreground/80 hover:bg-navy-light hover:text-primary-foreground"
                >
                  <Globe className="h-4 w-4" />
                  {localeNames[locale]}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-card">
                {(Object.keys(localeNames) as Locale[]).map((loc) => (
                  <DropdownMenuItem key={loc} asChild>
                    <Link
                      href={`/${loc}`}
                      className={loc === locale ? 'bg-accent font-medium' : ''}
                    >
                      {localeNames[loc]}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-primary-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-navy text-primary-foreground">
              <SheetTitle className="text-primary-foreground">Menu</SheetTitle>
              <div className="mt-8 flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-md px-4 py-2 text-lg font-medium transition-colors hover:bg-navy-light"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-4 border-t border-navy-light pt-4">
                  <p className="mb-2 px-4 text-sm text-primary-foreground/60">Language</p>
                  {(Object.keys(localeNames) as Locale[]).map((loc) => (
                    <Link
                      key={loc}
                      href={`/${loc}`}
                      onClick={() => setIsOpen(false)}
                      className={`block rounded-md px-4 py-2 text-sm transition-colors hover:bg-navy-light ${
                        loc === locale ? 'bg-navy-light font-medium' : ''
                      }`}
                    >
                      {localeNames[loc]}
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
