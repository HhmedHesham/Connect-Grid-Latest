import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { CASE_STUDIES_DETAILS } from '@/constants';
import { Seo } from '@/components/shared/Seo';
import { CheckCircle, BarChart2, ArrowLeft, ArrowRight } from 'lucide-react';
export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const caseStudyStatic = slug ? (CASE_STUDIES_DETAILS as any)[slug] : undefined;
  const caseStudy = t(`caseStudies.details.${slug}`, { returnObjects: true }) as any;
  if (!caseStudyStatic || typeof caseStudy !== 'object') {
    return <Navigate to="/case-studies" replace />;
  }
  // Find related projects (other projects excluding current)
  const relatedProjects = Object.entries(CASE_STUDIES_DETAILS)
    .filter(([s]) => s !== slug)
    .slice(0, 3)
    .map(([s, d]) => ({
      slug: s,
      ...d,
      translated: t(`caseStudies.details.${s}`, { returnObjects: true }) as any
    }));
  const breadcrumbItems = [
    { label: t('breadcrumbs.home'), href: '/' },
    { label: t('breadcrumbs.caseStudies'), href: '/case-studies' },
    { label: caseStudy.title },
  ];
  return (
    <>
      <Seo
        title={`${caseStudy.title} | Connect Grid Success`}
        description={caseStudy.challenge}
        canonical={`https://connectgrid.com/case-studies/${slug}`}
      />
      <div className="bg-muted/30 dark:bg-background/50 pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b">
            <div className="max-w-3xl">
              <Badge className="mb-4 bg-primary/10 text-primary border-none text-sm px-4 py-1">
                {caseStudy.category}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary dark:text-white leading-tight">
                {caseStudy.title}
              </h1>
            </div>
            <Link to="/case-studies">
              <Button variant="outline" className="rounded-full gap-2">
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('breadcrumbs.caseStudies')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="aspect-video rounded-3xl overflow-hidden shadow-2xl"
            >
              <img src={caseStudyStatic.image} alt={caseStudy.title} className="w-full h-full object-cover" />
            </motion.div>
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg dark:prose-invert max-w-none"
            >
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-10 h-1 bg-primary inline-block rounded-full" />
                {t('caseStudies.challenge')}
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed">
                {caseStudy.challenge}
              </p>
            </motion.section>
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg dark:prose-invert max-w-none"
            >
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-10 h-1 bg-primary inline-block rounded-full" />
                {t('caseStudies.solution')}
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed">
                {caseStudy.solution}
              </p>
            </motion.section>
          </div>
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-10">
              <Card className="border-none bg-muted/30 dark:bg-card/50 shadow-none rounded-3xl overflow-hidden">
                <CardHeader className="bg-primary/5 pb-6">
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <BarChart2 className="h-6 w-6" /> {t('caseStudies.results')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <p className="text-foreground font-medium leading-relaxed italic">
                    "{caseStudy.results?.summary}"
                  </p>
                  {caseStudyStatic.staticStats && (
                    <div className="grid grid-cols-1 gap-6">
                      {caseStudyStatic.staticStats.map((stat: any, idx: number) => (
                        <div key={idx} className="flex flex-col items-center p-6 bg-background rounded-2xl shadow-sm border">
                          <span className="text-3xl font-extrabold text-primary">{stat.value}</span>
                          <span className="text-xs font-bold text-muted-foreground uppercase mt-2">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="pt-6 border-t">
                    <h4 className="text-xs font-bold uppercase text-muted-foreground mb-4 tracking-widest">{t('caseStudies.servicesProvided')}</h4>
                    <div className="flex flex-wrap gap-2">
                      {caseStudy.services.map((service: string) => (
                        <Badge key={service} variant="secondary" className="bg-background text-foreground/80 border">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="bg-gradient-to-br from-primary to-primary-dark p-10 rounded-3xl text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-4">{t('cta.title')}</h3>
                <p className="text-blue-100 text-sm mb-8">{t('cta.subtitle')}</p>
                <Link to="/contact">
                  <Button className="w-full bg-white text-primary hover:bg-gray-100 rounded-full font-bold h-12">
                    {t('nav.letsTalk')}
                  </Button>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
      {/* Related Projects */}
      <section className="bg-muted/30 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">{t('portfolio.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProjects.map((item) => (
              <Link key={item.slug} to={`/case-studies/${item.slug}`} className="group">
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-lg">
                  <img src={item.image} alt={item.translated.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
                </div>
                <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{item.translated.title}</h4>
                <p className="text-sm text-muted-foreground">{item.translated.category}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}