import { Link, useLocation } from 'react-router-dom';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Linkedin, Facebook, Instagram, Twitter } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_DETAILS } from '@/constants';
export function Footer() {
  const { t } = useTranslation();
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const scrollToHash = useCallback((hash: string) => {
    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const isActive = (href: string): boolean => {
    const linkPath = href.split('#')[0];
    const linkHash = href.split('#')[1];
    return (
      location.pathname === linkPath &&
      (!linkHash || location.hash === `#${linkHash}`)
    );
  };
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="bg-muted dark:bg-background border-t"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4 md:col-span-1">
            <Logo className="h-10 w-auto text-foreground" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{t('footer.quickLinks')}</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => {
                const isHash = link.href.includes('#');
                const linkActive = isActive(link.href);
                const handleClick = (e: React.MouseEvent) => {
                  if (isHash && link.href.split('#')[0] === location.pathname) {
                    e.preventDefault();
                    const hash = link.href.split('#')[1];
                    if (hash) {
                      scrollToHash(`#${hash}`);
                    }
                  }
                };

                if (isHash) {
                  return (
                    <li key={link.key}>
                      <Link
                        to={link.href}
                        onClick={handleClick}
                        className={`text-sm text-muted-foreground hover:text-primary transition-colors ${linkActive ? 'text-primary font-bold' : ''}`}
                      >
                        {t(`nav.${link.key}`)}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={link.key}>
                    <Link to={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {t(`nav.${link.key}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{t('footer.contactInfo')}</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="hover:text-primary transition-colors">
                  {CONTACT_DETAILS.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a href={`tel:${CONTACT_DETAILS.phone}`} className="hover:text-primary transition-colors">
                  {CONTACT_DETAILS.phoneFormatted}
                </a>
              </li>
              <li className="leading-relaxed">
                {t('footer.address')}
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{t('nav.letsTalk')}</h3>
            <p className="text-xs text-muted-foreground">{t('cta.subtitle')}</p>
            <Link to="/contact">
              <button className="mt-2 text-sm font-bold text-primary hover:underline">
                {t('contact.title')} →
              </button>
            </Link>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>{t('footer.copyright').replace('2024', currentYear.toString())}</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-primary">{t('nav.privacyPolicy') || "Privacy Policy"}</Link>
            <Link to="/terms-of-service" className="hover:text-primary">{t('nav.termsOfService') || "Terms of Service"}</Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}