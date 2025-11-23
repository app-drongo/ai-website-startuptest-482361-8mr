'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Users, BarChart3, Target, Zap, Shield } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need to Validate Your Idea',
  sectionSubtitle: 'Comprehensive tools designed for modern entrepreneurs and product teams',
  ctaText: 'Start Validating Today',
  ctaHref: '/get-started',
  features: [
    {
      icon: 'Users',
      title: 'User Research & Surveys',
      description:
        'Create targeted surveys and collect feedback from your ideal customers to understand their pain points and needs.',
      badge: 'Essential',
    },
    {
      icon: 'BarChart3',
      title: 'Real-time Analytics',
      description:
        'Track user engagement, conversion rates, and key metrics with our comprehensive analytics dashboard.',
      badge: 'Popular',
    },
    {
      icon: 'Target',
      title: 'Market Validation',
      description:
        'Test your assumptions with A/B testing, landing page experiments, and competitor analysis tools.',
      badge: 'Pro',
    },
    {
      icon: 'Zap',
      title: 'Rapid Prototyping',
      description:
        'Build and test MVP concepts quickly with our no-code prototype builder and user testing platform.',
      badge: 'New',
    },
    {
      icon: 'Shield',
      title: 'Risk Assessment',
      description:
        'Identify potential risks and market challenges before investing time and resources into development.',
      badge: 'Essential',
    },
    {
      icon: 'CheckCircle',
      title: 'Validation Reports',
      description:
        'Get comprehensive reports with actionable insights and recommendations for your next steps.',
      badge: 'Premium',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const iconMap = {
      Users,
      BarChart3,
      Target,
      Zap,
      Shield,
      CheckCircle,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || CheckCircle;
    return <IconComponent className="h-8 w-8" />;
  };

  const getBadgeVariant = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'popular':
        return 'default';
      case 'new':
        return 'secondary';
      case 'pro':
      case 'premium':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant={getBadgeVariant(feature.badge)} className="text-xs">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 lg:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to validate your startup idea?
            </h3>
            <p className="text-muted-foreground mb-8 text-lg">
              Join thousands of entrepreneurs who've successfully validated their ideas before
              building.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
