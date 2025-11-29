import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { heroContent } from '@/content/seller-landing';

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            {heroContent.headline}
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {heroContent.subtext}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button href={heroContent.primaryCta.href} size="lg">
              {heroContent.primaryCta.text}
            </Button>
            <Button
              href={heroContent.secondaryCta.href}
              variant="outline"
              size="lg"
            >
              {heroContent.secondaryCta.text}
            </Button>
          </div>

          {/* Trust Points */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center">
            {heroContent.trustPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 text-gray-600"
              >
                {point.icon && (
                  <Icon
                    name={point.icon}
                    size="sm"
                    className="text-brand"
                  />
                )}
                <span className="text-sm">{point.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
