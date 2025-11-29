import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { toolsContent } from '@/content/seller-landing';

export function Tools() {
  return (
    <Section id="tools" title={toolsContent.sectionTitle}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {toolsContent.features.map((feature) => (
          <Card key={feature.id} variant="flat" padding="md">
            <div className="flex items-start gap-4">
              {feature.icon && (
                <div className="flex-shrink-0 w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center">
                  <Icon name={feature.icon} size="sm" className="text-brand" />
                </div>
              )}
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
