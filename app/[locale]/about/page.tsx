import { type Locale, t } from '@/lib/i18n/translations';
import { Award, Factory, Users, Calendar, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const trans = t(locale as Locale);

  const stats = [
    { value: '20+', label: 'Years Experience' },
    { value: '500+', label: 'Pumps/Year' },
    { value: '50+', label: 'Countries Served' },
    { value: '200+', label: 'Employees' },
  ];

  const timeline = [
    { year: '2003', event: 'Company founded as small machinery workshop' },
    { year: '2008', event: 'Expanded production facility to 5,000 m²' },
    { year: '2012', event: 'Achieved CE certification for all products' },
    { year: '2015', event: 'Launched intelligent concrete pump series' },
    { year: '2018', event: 'ISO 9001:2015 quality management certification' },
    { year: '2020', event: 'New 10,000 m² manufacturing plant operational' },
    { year: '2023', event: 'Celebrating 20 years of excellence' },
  ];

  const certifications = [
    'CE Certification - European Conformity',
    'ISO 9001:2015 Quality Management System',
    'ISO 14001 Environmental Management',
    'CCC - China Compulsory Certification',
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              {trans('about_title')}
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              Chendong Machinery Factory - Your Trusted Partner in Construction Machinery
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-orange py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Calendar className="h-6 w-6 text-orange" />
                <h2 className="text-3xl font-bold text-foreground">
                  {trans('about_history_title')}
                </h2>
              </div>
              <p className="mb-8 text-muted-foreground">{trans('about_history_desc')}</p>

              {/* Timeline */}
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                        {item.year.slice(2)}
                      </div>
                      {index < timeline.length - 1 && (
                        <div className="h-full w-0.5 bg-border" />
                      )}
                    </div>
                    <div className="pb-4">
                      <div className="font-semibold text-foreground">{item.year}</div>
                      <div className="text-sm text-muted-foreground">{item.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Facility Image */}
            <div className="flex items-center justify-center rounded-lg bg-muted">
              <div className="py-20 text-center">
                <Factory className="mx-auto h-24 w-24 text-navy/30" />
                <p className="mt-4 text-muted-foreground">Production Facility</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Facility */}
      <section className="bg-muted/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <Factory className="h-6 w-6 text-orange" />
              <h2 className="text-3xl font-bold text-foreground">
                {trans('about_facility_title')}
              </h2>
            </div>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {trans('about_facility_desc')}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'CNC Machining Center', desc: 'Advanced precision machining equipment' },
              { title: 'Welding Workshop', desc: 'Automated robotic welding systems' },
              { title: 'Assembly Line', desc: 'Streamlined production workflow' },
              { title: 'Quality Testing Lab', desc: 'Comprehensive testing equipment' },
              { title: 'Hydraulic Test Station', desc: 'Full-load pressure testing' },
              { title: 'Parts Warehouse', desc: 'Well-organized inventory system' },
            ].map((facility, index) => (
              <Card key={index} className="border-border bg-card">
                <CardContent className="p-6">
                  <div className="mb-4 flex aspect-video items-center justify-center rounded bg-navy/10">
                    <Factory className="h-12 w-12 text-navy/30" />
                  </div>
                  <h3 className="font-semibold text-foreground">{facility.title}</h3>
                  <p className="text-sm text-muted-foreground">{facility.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Award className="h-6 w-6 text-orange" />
                <h2 className="text-3xl font-bold text-foreground">
                  {trans('about_cert_title')}
                </h2>
              </div>
              <p className="mb-8 text-muted-foreground">{trans('about_cert_desc')}</p>

              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-foreground">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cert Images Placeholder */}
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex aspect-[3/4] items-center justify-center rounded-lg bg-muted"
                >
                  <Award className="h-12 w-12 text-navy/30" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Annual Capacity */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <Users className="h-6 w-6 text-orange" />
              <h2 className="text-3xl font-bold text-white">
                {trans('about_capacity_title')}
              </h2>
            </div>
            <p className="mx-auto max-w-2xl text-white/80">
              {trans('about_capacity_desc')}
            </p>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                { value: '10,000 m²', label: 'Factory Area' },
                { value: '500+', label: 'Annual Production' },
                { value: '99%', label: 'Quality Pass Rate' },
              ].map((item, index) => (
                <div key={index}>
                  <div className="text-4xl font-bold text-orange">{item.value}</div>
                  <div className="mt-2 text-white/70">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
