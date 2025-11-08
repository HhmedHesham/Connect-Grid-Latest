import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { CASE_STUDIES_DETAILS } from '@/constants';
import { Seo } from '@/components/shared/Seo';
import { CheckCircle, BarChart2 } from 'lucide-react';
type CaseStudyKey = keyof typeof CASE_STUDIES_DETAILS;
interface Stat {
  value: string;
  label: string;
}
interface CaseStudyDetails {
  title: string;
  category: string;
  challenge: string;
  solution: string;
  results: {
    summary: string;
    stats: Stat[];
  };
  services: string[];
}
export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const caseStudyStatic = slug ? CASE_STUDIES_DETAILS[slug as CaseStudyKey] : undefined;
  const caseStudy = t(`caseStudies.details.${slug}`, { returnObjects: true }) as CaseStudyDetails;
  if (!caseStudyStatic || typeof caseStudy !== 'object') {
    return <Navigate to="/case-studies" replace />;
  }
  const breadcrumbItems = [
    { label: t('breadcrumbs.home'), href: '/' },
    { label: t('breadcrumbs.caseStudies'), href: '/case-studies' },
    { label: caseStudy.title },
  ];
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": caseStudy.title,
    "image": caseStudyStatic.image,
    "author": {
      "@type": "Organization",
      "name": "Connect Grid"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Connect Grid",
      "logo": {
        "@type": "ImageObject",
        "url": "https://connectgrid.com/logo.png" // Placeholder
      }
    },
    "description": caseStudy.challenge
  };
  return (
    <>
      <Seo
        title={`${caseStudy.title} | Connect Grid Case Study`}
        description={caseStudy.challenge}
        canonical={`https://connectgrid.com/case-studies/${slug}`}
        schema={articleSchema}
      />
      <div className="bg-muted dark:bg-background/50 pt-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>
      <article>
        <header className="py-12 md:py-20 bg-muted dark:bg-background/50">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-primary font-semibold">{caseStudy.category}</p>
            <h1 className="mt-2 text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary dark:text-white">
              {caseStudy.title}
            </h1>
          </div>
        </header>
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
          <motion.img
            src={caseStudyStatic.image}
            alt={caseStudy.title}
            className="rounded-lg shadow-2xl w-full aspect-video object-cover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          />
        </div>
        <div className="py-16 md:py-24 bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <main className="lg:col-span-2 prose dark:prose-invert max-w-none prose-lg prose-headings:font-bold prose-headings:text-text-primary prose-a:text-primary hover:prose-a:text-primary-dark">
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <h2>{t('caseStudies.challenge')}</h2>
                <p>{caseStudy.challenge}</p>
              </motion.section>
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2>{t('caseStudies.solution')}</h2>
                <p>{caseStudy.solution}</p>
              </motion.section>
            </main>
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><BarChart2 className="h-6 w-6 text-primary" /> {t('caseStudies.results')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground pb-4 border-b">{caseStudy.results.summary}</p>
                      {caseStudy.results.stats.map((stat, index) => (
                        <div key={index} className="text-center bg-muted/50 p-3 rounded-md">
                          <p className="text-3xl font-bold text-primary">{stat.value}</p>
                          <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><CheckCircle className="h-6 w-6 text-primary" /> {t('caseStudies.servicesProvided')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {caseStudy.services.map((service) => (
                          <Badge key={service} variant="secondary" className="text-sm">{service}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}