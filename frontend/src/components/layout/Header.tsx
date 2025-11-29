import { useState } from 'react';
import { clsx } from 'clsx';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { headerContent } from '@/content/seller-landing';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            className="text-xl font-bold text-gray-900 hover:text-brand transition-colors"
          >
            {headerContent.brandName}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {headerContent.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                    {...(item.isExternal && {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <a
                href={headerContent.signInHref}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Sign In
              </a>
              <Button href={headerContent.ctaHref} size="sm">
                {headerContent.ctaText}
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <Icon name={isMobileMenuOpen ? 'close' : 'menu'} size="md" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-menu"
          className={clsx(
            'md:hidden border-t border-gray-200 py-4',
            isMobileMenuOpen ? 'block' : 'hidden'
          )}
        >
          <ul className="flex flex-col gap-4 mb-4">
            {headerContent.navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
            <a
              href={headerContent.signInHref}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Sign In
            </a>
            <Button href={headerContent.ctaHref} className="w-full">
              {headerContent.ctaText}
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
