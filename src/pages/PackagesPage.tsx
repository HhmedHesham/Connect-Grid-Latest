import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Gift } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/shared/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
interface Package {
  name: string;
  badge: string;
  price: string;
  currency: string;
  period: string;
  description: string;
  features: string[];
  commitment: {
    title: string;
    total: string;
    insteadOf: string;
    save: string;
  };
  cta: string;
}
export function PackagesPage() {
  const { t } = useTranslation();
  const packages = t('packages.items', { returnObjects: true }) as Package[];
  const offersSchema = packages.map(pkg => ({
    "@type": "Offer",
    "name": pkg.name,
    "price": pkg.price.replace(/[$,]/g, ''),
    "priceCurrency": "SAR",
    "description": pkg.description,
    "category": "Social Media Marketing"
  }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": offersSchema.map((offer, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": offer
    }))
  };
  return (
    <>
      <Seo
        title="Social Media Packages | Connect Grid"
        description="Choose the perfect social media marketing package from Connect Grid to elevate your brand's online presence. Plans for all business sizes."
        canonical="https://connectgrid.com/packages"
        schema={schema}
      />
      <PageHeader
        title={t('packages.pageTitle')}
        subtitle={t('packages.pageSubtitle')}
      />
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="mb-12 bg-primary-light/10 dark:bg-primary-dark/10 border-l-4 border-primary p-6 rounded-lg text-center"
          >
            <div className="flex justify-center items-center gap-3">
              <Gift className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold text-primary">{t('packages.specialOffer.title')}</h3>
            </div>
            <p className="mt-2 text-muted-foreground max-w-3xl mx-auto">{t('packages.specialOffer.description')}</p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex"
              >
                <Card className={cn(
                  "flex flex-col h-full w-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2",
                  pkg.badge === 'Most Popular' && "border-primary shadow-lg shadow-primary/20",
                  pkg.badge === 'Best Value' && "border-primary-dark shadow-lg shadow-primary-dark/20"
                )}>
                  {pkg.badge && (
                    <div className={cn(
                      "text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg",
                      pkg.badge === 'Most Popular' && "bg-primary",
                      pkg.badge === 'Best Value' && "bg-primary-dark"
                    )}>
                      {pkg.badge}
                    </div>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">{pkg.name}</CardTitle>
                    <CardDescription>{pkg.description}</CardDescription>
                    <div className="pt-4">
                      <span className="text-4xl font-extrabold text-text-primary dark:text-white">{pkg.price}</span>
                      <span className="text-muted-foreground ml-1">{pkg.currency}{pkg.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-3">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 mr-3 rtl:ml-3 rtl:mr-0 flex-shrink-0 mt-1" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex-col items-stretch gap-4">
                    <Button asChild className={cn(
                      "w-full",
                      pkg.badge === 'Most Popular' ? "bg-primary hover:bg-primary-dark" : "bg-primary/80 hover:bg-primary"
                    )}>
                      <Link to="/contact">{pkg.cta}</Link>
                    </Button>
                    <div className="text-center text-sm bg-muted dark:bg-background/50 p-3 rounded-md">
                      <p className="font-semibold">{pkg.commitment.title}</p>
                      <p className="text-muted-foreground">{pkg.commitment.total} <span className="line-through">{pkg.commitment.insteadOf}</span></p>
                      <p className="text-green-600 font-medium">{pkg.commitment.save}</p>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
            <h3 className="text-2xl font-bold text-foreground mb-2">{t('packages.comparison.title')}</h3>
            <p>{t('packages.comparison.subtitle')}</p>
          </div>
          <div className="mt-8 text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
            <h3 className="text-2xl font-bold text-foreground mb-2">{t('packages.faq.title')}</h3>
            <p>{t('packages.faq.subtitle')}</p>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-muted dark:bg-background/50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-white">{t('packages.ctaSection.title')}</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">{t('packages.ctaSection.subtitle')}</p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-dark text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <Link to="/contact">{t('packages.ctaSection.button')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}