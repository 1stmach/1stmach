import { Card, CardContent } from '@/components/ui/card';
import { type Locale, t } from '@/lib/i18n/translations';
import { User } from 'lucide-react';

interface TeamSectionProps {
  locale: Locale;
}

const teamMembers = [
  {
    nameKey: 'team1_name' as const,
    roleKey: 'team1_role' as const,
    descKey: 'team1_desc' as const,
    image: '/images/team/team1.jpg',
  },
  {
    nameKey: 'team2_name' as const,
    roleKey: 'team2_role' as const,
    descKey: 'team2_desc' as const,
    image: '/images/team/team2.jpg',
    bgSize: '130%',
    bgPosition: 'center 15%',
  },
  {
    nameKey: 'team3_name' as const,
    roleKey: 'team3_role' as const,
    descKey: 'team3_desc' as const,
    image: '/images/team/team3.jpg',
  },
  {
    nameKey: 'team4_name' as const,
    roleKey: 'team4_role' as const,
    descKey: 'team4_desc' as const,
    image: '/images/team/team4.jpg',
  },
];

export function TeamSection({ locale }: TeamSectionProps) {
  const trans = t(locale);

  return (
    <section className="bg-muted/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            {trans('team_title')}
          </h2>
          <p className="text-pretty text-muted-foreground">{trans('team_desc')}</p>
        </div>

        {/* Team Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <Card key={index} className="overflow-hidden border-border bg-card">
              {/* Avatar */}
              <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br from-navy/10 to-navy-light/10">
                {member.image ? (
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${member.image})`,
                      backgroundSize: (member as { bgSize?: string }).bgSize || 'cover',
                      backgroundPosition: (member as { bgPosition?: string }).bgPosition || 'center',
                    }}
                  />
                ) : (
                  <User className="h-24 w-24 text-navy/30" />
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold text-foreground">
                  {trans(member.nameKey)}
                </h3>
                <p className="mb-3 text-sm font-medium text-orange">
                  {trans(member.roleKey)}
                </p>
                <p className="text-sm text-muted-foreground">{trans(member.descKey)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
