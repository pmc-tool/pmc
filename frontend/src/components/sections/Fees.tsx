import { clsx } from 'clsx';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { feesContent } from '@/content/seller-landing';

export function Fees() {
  return (
    <Section id="fees" background="gray">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {feesContent.sectionTitle}
          </h2>
          <p className="text-lg text-gray-600">{feesContent.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {feesContent.fees.map((fee) => (
            <Card
              key={fee.id}
              variant={fee.highlight ? 'elevated' : 'outlined'}
              padding="lg"
              className={clsx(
                fee.highlight && 'ring-2 ring-brand relative'
              )}
            >
              {fee.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Early Seller
                </div>
              )}
              <div className="text-center">
                <h3 className="font-medium text-gray-600 mb-2">{fee.title}</h3>
                <div
                  className={clsx(
                    'text-4xl font-bold mb-4',
                    fee.highlight ? 'text-brand' : 'text-gray-900'
                  )}
                >
                  {fee.value}
                </div>
                <p className="text-sm text-gray-600">{fee.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-gray-600 bg-white rounded-lg p-4 inline-block">
            {feesContent.payoutInfo}
          </p>
        </div>
      </div>
    </Section>
  );
}
