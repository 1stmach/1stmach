import { type Locale, t } from '@/lib/i18n/translations';
import { projectCases } from '@/lib/data/cases';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building2 } from 'lucide-react';

export default async function CasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const trans = t(locale as Locale);

  const regions = [
    { name: 'Russia', flag: '🇷🇺' },
    { name: 'Middle East', flag: '🇸🇦' },
    { name: 'South America', flag: '🇧🇷' },
    { name: 'Southeast Asia', flag: '🇮🇩' },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              {trans('cases_title')}
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              {trans('cases_desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Region Stats */}
      <section className="bg-orange py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {regions.map((region) => (
              <div key={region.name} className="text-center text-white">
                <div className="text-2xl">{region.flag}</div>
                <div className="mt-1 font-medium">{region.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Cases */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {projectCases.map((projectCase) => (
              <Card key={projectCase.id} className="overflow-hidden border-border bg-card">
                {/* Project Image */}
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-navy/10 to-navy-light/10">
                  <Building2 className="h-16 w-16 text-navy/20" />
                </div>

                <CardContent className="p-6">
                  {/* Region Badge */}
                  <div className="mb-3 flex items-center gap-2">
                    <Badge variant="secondary" className="bg-navy/10 text-navy">
                      <MapPin className="mr-1 h-3 w-3" />
                      {projectCase.region}
                    </Badge>
                    <Badge variant="outline">{projectCase.country}</Badge>
                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-foreground">
                    {projectCase.title}
                  </h3>

                  <p className="mb-4 text-muted-foreground">
                    {projectCase.description}
                  </p>

                  <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                    <span className="text-sm text-muted-foreground">Applied Model:</span>
                    <span className="font-medium text-orange">{projectCase.pumpModel}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="bg-muted/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Global Presence</h2>
            <p className="mx-auto mb-12 max-w-2xl text-muted-foreground">
              Our concrete pumps are trusted by construction professionals across
              more than 50 countries, delivering reliable performance in diverse
              environments and challenging conditions.
            </p>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { region: 'Europe & Russia', projects: '150+' },
                { region: 'Middle East', projects: '200+' },
                { region: 'Latin America', projects: '100+' },
                { region: 'Asia Pacific', projects: '300+' },
              ].map((stat, index) => (
                <div key={index} className="rounded-lg bg-card p-6 shadow-sm">
                  <div className="text-3xl font-bold text-orange">{stat.projects}</div>
                  <div className="mt-2 text-muted-foreground">{stat.region}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
