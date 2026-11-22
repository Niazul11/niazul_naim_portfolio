import { Mail, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import { PROFILE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  SOCIAL_LINK_SPRING,
  SOCIAL_LINK_TAP,
  getSocialHoverPose,
} from '../utils/motionPresets';
import {
  getPathForRoute,
  isSameSiteInternalNavigation,
  type PageRoute,
} from '../utils/routing';
import { BrandLogo, GitHubMark, LinkedInMark } from './BrandLogo';

interface FooterProps {
  language: AppLanguage;
  onNavigate?: (route: PageRoute) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const { nav, footer, hero, contact } = getLocalizedPortfolio(language);
  const footerReveal = useScrollReveal<HTMLDivElement>({
    threshold: 0.02,
    rootMargin: '40px 0px 40px 0px',
  });

  const quickNavLinks: Array<{ route: PageRoute; label: string; href: string }> = [
    { route: 'home', label: nav.about, href: getPathForRoute('home') },
    { route: 'journey', label: nav.journey, href: getPathForRoute('journey') },
    { route: 'work', label: nav.work, href: getPathForRoute('work') },
    { route: 'credentials', label: nav.credentials, href: getPathForRoute('credentials') },
    { route: 'contact', label: nav.contact, href: getPathForRoute('contact') },
  ];

  const socialIcons = [
    {
      id: 'github',
      label: 'GitHub',
      href: PROFILE.githubUrl,
      external: true,
      icon: <GitHubMark className="h-4 w-4" />,
    },
    {
      id: 'linkedin',
      label: hero.linkedinLabel,
      href: PROFILE.linkedinUrl,
      external: true,
      icon: <LinkedInMark className="h-4 w-4" />,
    },
    {
      id: 'whatsapp',
      label: contact.whatsappLabel,
      href: PROFILE.whatsappUrl,
      external: true,
      icon: <MessageCircle className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'email',
      label: contact.emailLabel,
      href: `mailto:${PROFILE.email}`,
      external: false,
      icon: <Mail className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-footer)] pt-10 pb-20 sm:pb-10">
      <motion.div
        ref={footerReveal.ref}
        {...footerReveal.revealProps}
        className="mx-auto max-w-6xl px-6 md:px-10"
      >
        {/* Top 3-zone Footer Grid: Brand+Tagline Left | Quick Nav Middle | Social Icons Right */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigate && isSameSiteInternalNavigation('/', e.metaKey, e.ctrlKey, e.shiftKey, e.altKey, e.button)) {
                  e.preventDefault();
                  onNavigate('home');
                }
              }}
              className="inline-flex items-center gap-2.5 font-heading text-base font-semibold text-[var(--text-primary)]"
            >
              <BrandLogo size="sm" />
              <span>{hero.profile.brandName}</span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
              {footer.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-tabular text-[11px] font-medium text-[var(--text-muted)]">
              {footer.quickNavHeading}
            </p>
            <nav aria-label="Footer navigation" className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {quickNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigate && isSameSiteInternalNavigation(link.href, e.metaKey, e.ctrlKey, e.shiftKey, e.altKey, e.button)) {
                      e.preventDefault();
                      onNavigate(link.route);
                    }
                  }}
                  className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3 md:text-right">
            <p className="font-mono-tabular text-[11px] font-medium text-[var(--text-muted)]">
              {footer.connectHeading}
            </p>
            <nav
              aria-label="Footer social links"
              className="mt-3 inline-flex items-center gap-2.5"
            >
              {socialIcons.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  whileHover={getSocialHoverPose(idx)}
                  whileTap={SOCIAL_LINK_TAP}
                  transition={SOCIAL_LINK_SPRING}
                  data-testid={`footer-social-${item.id}`}
                  className="glass-chip inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {item.icon}
                </motion.a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
          <p className="text-xs text-[var(--text-muted)]">{footer.copyright}</p>
        </div>
      </motion.div>
    </footer>
  );
}
