import { Section } from '@/components/ui/Section';
import { dualEarningContent } from '@/content/seller-landing';

export function DualEarning() {
  return (
    <Section id="dual-earning" background="gray">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          {dualEarningContent.title}
        </h2>
        <div className="space-y-6">
          {dualEarningContent.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-lg text-gray-600">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
