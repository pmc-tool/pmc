import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { howItWorksContent } from '@/content/seller-landing';

export function HowItWorks() {
  return (
    <Section id="how-it-works" title={howItWorksContent.sectionTitle}>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {howItWorksContent.steps.map((step) => (
            <div key={step.stepNumber} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-brand text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {step.stepNumber}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {step.icon && (
                <Icon
                  name={step.icon}
                  size="lg"
                  className="hidden lg:block text-gray-300 flex-shrink-0"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 bg-gray-50 rounded-lg p-6 inline-block max-w-2xl">
            {howItWorksContent.reassurance}
          </p>
        </div>
      </div>
    </Section>
  );
}
