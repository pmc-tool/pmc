import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { categories } from '@/content/seller-landing';

export function Categories() {
  return (
    <Section
      id="categories"
      title="What you can sell on PackMyCode"
      subtitle="If it's real development work, it probably fits. Here's what our sellers offer."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Card key={category.id} variant="outlined" padding="lg">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center">
                <Icon name={category.icon} size="md" className="text-brand" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {category.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
