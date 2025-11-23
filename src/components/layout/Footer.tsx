'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'StartupLab',
  brandTagline: 'Validate your startup idea with real users before you build',
  description:
    "The fastest way to test your startup concept with real market feedback. Join thousands of entrepreneurs who've validated their ideas before investing time and money.",

  // Company section
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal section
  legalTitle: 'Legal',
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social section
  socialTitle: 'Connect',
  socialLinks: [
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  ],

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest insights on startup validation and product development.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Bottom
  copyrightText: '© 2024 StartupLab. All rights reserved.',
  bottomLinks: [
    { label: 'Contact', href: '/contact' },
    { label: 'Support', href: '/support' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup logic would go here
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand section */}
            <div className="lg:col-span-5">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground">
                  <span data-editable="brandName">{config.brandName}</span>
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  <span data-editable="brandTagline">{config.brandTagline}</span>
                </p>
              </div>
              <p className="text-muted-foreground mb-8 max-w-md">
                <span data-editable="description">{config.description}</span>
              </p>

              {/* Newsletter signup */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">
                  <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex gap-2"
                  data-form-id="6922d111417fd2b436267d7c"
                >
                  <input
                    type="email"
                    placeholder={config.newsletterPlaceholder}
                    className="flex-1 px-3 py-2 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    data-editable="newsletterPlaceholder"
                  />
                  <Button
                    type="submit"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>

            {/* Links sections */}
            <div className="lg:col-span-7">
              <div className="grid gap-8 sm:grid-cols-3">
                {/* Company links */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">
                    <span data-editable="companyTitle">{config.companyTitle}</span>
                  </h4>
                  <ul className="space-y-3">
                    {config.companyLinks.map((link, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleLinkClick(link.href)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          data-editable-href={`companyLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal links */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">
                    <span data-editable="legalTitle">{config.legalTitle}</span>
                  </h4>
                  <ul className="space-y-3">
                    {config.legalLinks.map((link, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleLinkClick(link.href)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          data-editable-href={`legalLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social links */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">
                    <span data-editable="socialTitle">{config.socialTitle}</span>
                  </h4>
                  <div className="flex flex-col space-y-3">
                    {config.socialLinks.map((social, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleLinkClick(social.href)}
                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                        data-editable-href={`socialLinks[${idx}].href`}
                        data-href={social.href}
                      >
                        <span className="group-hover:scale-110 transition-transform">
                          {getSocialIcon(social.icon)}
                        </span>
                        <span data-editable={`socialLinks[${idx}].label`}>{social.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom section */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>
            <div className="flex items-center gap-6">
              {config.bottomLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-editable-href={`bottomLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`bottomLinks[${idx}].label`}>{link.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
