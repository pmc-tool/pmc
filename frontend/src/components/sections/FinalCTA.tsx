import { Button } from '@/components/ui/Button';
import { finalCtaContent } from '@/content/seller-landing';

export function FinalCTA() {
  return (
    <section id="final-cta" className="bg-brand py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {finalCtaContent.headline}
          </h2>
          <p className="text-lg text-white/90 mb-8">
            {finalCtaContent.subtext}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href={finalCtaContent.primaryCta.href}
              variant="secondary"
              size="lg"
            >
              {finalCtaContent.primaryCta.text}
            </Button>
          </div>

          {finalCtaContent.secondaryLink && (
            <a
              href={finalCtaContent.secondaryLink.href}
              className="inline-block mt-6 text-white/80 hover:text-white transition-colors underline underline-offset-4"
            >
              {finalCtaContent.secondaryLink.text}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
