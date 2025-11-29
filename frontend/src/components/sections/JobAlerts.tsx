import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { jobAlertsContent } from '@/content/seller-landing';

export function JobAlerts() {
  return (
    <Section id="job-alerts" background="gray">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          {jobAlertsContent.sectionTitle}
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          {jobAlertsContent.description}
        </p>

        <ul className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center">
          {jobAlertsContent.benefits.map((benefit, index) => (
            <li
              key={index}
              className="flex items-center justify-center gap-2 text-gray-700"
            >
              <Icon name="check" size="sm" className="text-brand flex-shrink-0" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
