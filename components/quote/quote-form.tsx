'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { type Locale, t } from '@/lib/i18n/translations';
import { countries } from '@/lib/i18n/countries';
import { products } from '@/lib/data/products';
import { useSearchParams } from 'next/navigation';

interface QuoteFormProps {
  locale: Locale;
}

export function QuoteForm({ locale }: QuoteFormProps) {
  const trans = t(locale);
  const searchParams = useSearchParams();
  const preselectedProduct = searchParams.get('product') || '';
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale }),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg bg-card p-12 text-center shadow-lg">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-10 w-10 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">
          Request Submitted!
        </h3>
        <p className="text-muted-foreground">{trans('form_success')}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      {/* Left: Contact Info */}
      <div>
        <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
          {trans('contact_title')}
        </h2>
        <p className="mb-8 text-muted-foreground">{trans('contact_desc')}</p>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Address</h3>
              <p className="text-muted-foreground">{trans('contact_address')}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">WhatsApp & Phone</h3>
              <p className="text-muted-foreground">
                <a href="tel:+86-15801069101" className="block hover:text-orange">
                  +86-15801069101
                </a>
                <a href="tel:+86-18831308668" className="block hover:text-orange">
                  +86-18831308668
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Email</h3>
              <p className="text-muted-foreground">
                <a href="mailto:1stmach.com@gmail.com" className="hover:text-orange">
                  1stmach.com@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Business Hours</h3>
              <p className="text-muted-foreground">{trans('contact_hours')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Quote Form */}
      <div className="rounded-lg bg-card p-6 shadow-lg sm:p-8">
        <h3 className="mb-2 text-2xl font-bold text-foreground">
          {trans('form_title')}
        </h3>
        <p className="mb-6 text-sm text-muted-foreground">{trans('form_desc')}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="firstName">
                {trans('form_first_name')} <span className="text-destructive">*</span>
              </Label>
              <Input id="firstName" name="firstName" required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="lastName">
                {trans('form_last_name')} <span className="text-destructive">*</span>
              </Label>
              <Input id="lastName" name="lastName" required className="mt-1" />
            </div>
          </div>

          <div>
            <Label htmlFor="email">
              {trans('form_email')} <span className="text-destructive">*</span>
            </Label>
            <Input id="email" name="email" type="email" required className="mt-1" />
          </div>

          <div>
            <Label htmlFor="phone">{trans('form_phone')}</Label>
            <Input id="phone" name="phone" type="tel" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="company">{trans('form_company')}</Label>
            <Input id="company" name="company" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="country">
              {trans('form_country')} <span className="text-destructive">*</span>
            </Label>
            <Select name="country" required>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder={trans('form_select_country')} />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country.code} value={country.code}>
                    {country.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="product">
              {trans('form_product')} <span className="text-destructive">*</span>
            </Label>
            <Select name="product" required defaultValue={preselectedProduct}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder={trans('form_select_product')} />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="targetModel">Target Pump Model</Label>
            <Input id="targetModel" name="targetModel" className="mt-1" placeholder="Specific model requirements" />
          </div>

          <div>
            <Label htmlFor="quantity">
              {trans('form_quantity')} <span className="text-destructive">*</span>
            </Label>
            <Input
              id="quantity"
              name="quantity"
              type="number"
              min="1"
              required
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="expectedQuantity">Expected Purchase Quantity</Label>
            <Input
              id="expectedQuantity"
              name="expectedQuantity"
              className="mt-1"
              placeholder="e.g., 5-10 units over next 12 months"
            />
          </div>

          <div>
            <Label htmlFor="needs">
              {trans('form_needs')} <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="needs"
              name="needs"
              rows={4}
              required
              className="mt-1"
              placeholder="Please describe your project requirements, timeline, and any specific needs..."
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-orange py-6 text-lg text-white hover:bg-orange-hover"
          >
            {isSubmitting ? 'Submitting...' : trans('form_submit')}
          </Button>
        </form>
      </div>
    </div>
  );
}
