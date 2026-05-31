import { Container, Logo } from '@/components/ui';

const footerLinks = {
  Product: [
    { label: 'Sponsored Jobs', href: '/jobs' },
    { label: 'Visa Sponsors', href: '/companies' },
    { label: 'For Employers', href: '/employers' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'API', href: '/api' },
  ],
  Resources: [
    { label: 'Blog', href: '/blog' },
    { label: 'Visa Guides', href: '/guides' },
    { label: 'Salary Calculator', href: '/salary' },
    { label: 'Immigration FAQ', href: '/faq' },
    { label: 'Help Center', href: '/help' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Contact', href: '/contact' },
    { label: 'Partners', href: '/partners' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'GDPR', href: '/gdpr' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container size="xl">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-1">
              <Logo size="md" showText={false} />
              <p className="mt-4 text-sm text-text-muted max-w-[200px] leading-relaxed">
                The #1 platform connecting international talent with visa-sponsoring employers worldwide.
              </p>
              <div className="flex items-center gap-3 mt-6">
                {['X', 'Li', 'Gh'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center text-xs font-medium text-text-muted hover:text-text-primary hover:border-text-muted transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold text-text-primary mb-4">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-text-muted hover:text-text-primary transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} SponsorMe. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="text-xs text-text-muted hover:text-text-primary transition-colors">
              Privacy
            </a>
            <a href="/terms" className="text-xs text-text-muted hover:text-text-primary transition-colors">
              Terms
            </a>
            <a href="/cookies" className="text-xs text-text-muted hover:text-text-primary transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
