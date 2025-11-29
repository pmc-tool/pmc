import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { benefitsContent } from '@/content/seller-landing';

export function Benefits() {
  return (
    <Section id="benefits" title={benefitsContent.sectionTitle}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {benefitsContent.benefits.map((benefit) => (
          <Card key={benefit.id} variant="elevated" padding="lg">
            <div className="flex items-start gap-4">
              {benefit.icon && (
                <div className="flex-shrink-0 w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center">
                  <Icon name={benefit.icon} size="md" className="text-brand" />
                </div>
              )}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
