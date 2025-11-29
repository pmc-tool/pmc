import { Accordion } from '@/components/ui/Accordion';
import { Section } from '@/components/ui/Section';
import { faqContent } from '@/content/seller-landing';

export function FAQ() {
  const accordionItems = faqContent.items.map((item) => ({
    id: item.id,
    trigger: <span className="text-lg">{item.question}</span>,
    content: <p className="text-gray-600">{item.answer}</p>,
  }));

  return (
    <Section id="faq" title={faqContent.sectionTitle}>
      <div className="max-w-3xl mx-auto">
        <Accordion items={accordionItems} />
      </div>
    </Section>
  );
}
