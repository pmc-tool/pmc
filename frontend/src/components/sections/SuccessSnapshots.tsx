import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { successSnapshotsContent } from '@/content/seller-landing';

export function SuccessSnapshots() {
  return (
    <Section id="success-snapshots" background="gray">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {successSnapshotsContent.sectionTitle}
          </h2>
          <p className="text-lg text-gray-600">
            {successSnapshotsContent.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {successSnapshotsContent.snapshots.map((snapshot) => (
            <Card key={snapshot.id} variant="elevated" padding="lg">
              {snapshot.icon && (
                <div className="w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon name={snapshot.icon} size="sm" className="text-brand" />
                </div>
              )}
              <p className="text-gray-600 italic">"{snapshot.scenario}"</p>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          * Illustrative scenarios based on common marketplace patterns
        </p>
      </div>
    </Section>
  );
}
