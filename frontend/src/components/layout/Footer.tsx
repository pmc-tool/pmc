import { Icon } from '@/components/ui/Icon';
import { footerContent } from '@/content/seller-landing';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="text-xl font-bold text-white">
              {footerContent.brandName}
            </a>
            <p className="mt-4 text-gray-400 max-w-sm">
              The marketplace built for programmers. Sell code, templates, and
              development services in one place.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {footerContent.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.platform}
                >
                  <Icon name={social.icon} size="md" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {footerContent.linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold text-white mb-4">{group.title}</h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          {footerContent.copyright}
        </div>
      </div>
    </footer>
  );
}
