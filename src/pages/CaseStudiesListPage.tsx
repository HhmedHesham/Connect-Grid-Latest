import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Seo } from '@/components/shared/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CASE_STUDIES_DETAILS } from '@/constants';
import { cn } from '@/lib/utils';
export function CaseStudiesListPage() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('All');
  
  const caseStudies = Object.entries(CASE_STUDIES_DETAILS).map(([slug, data]) => ({
    slug,
    ...data,
    translated: t(`caseStudies.details.${slug}`, { returnObjects: true }) as any
  }));

  const categories = useMemo(() => {
    const catSet = new Set(caseStudies.map((item) => item.translated?.category).filter(Boolean));
    return ['All', ...Array.from(catSet).sort()];
  }, [caseStudies]);
  const filteredStudies = activeFilter === 'All'
    ? caseStudies
    : caseStudies.filter(item => item.translated.category === activeFilter);
  return (
    <>
      <Seo
        title="Success Stories | Connect Grid"
        description="Browse through our portfolio of 18+ successful digital transformations, branding excellence, and marketing growth stories."
        canonical="https://connectgrid.com/case-studies"
      />
      <PageHeader
        title={t('caseStudies.listTitle')}
        subtitle={t('caseStudies.listSubtitle')}
      />
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeFilter === cat ? "default" : "outline"}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "rounded-full px-6 transition-all duration-300",
                  activeFilter === cat ? "bg-primary shadow-lg shadow-primary/20" : "hover:border-primary/50"
                )}
              >
                {cat === 'All' ? t('caseStudies.filterAll') : cat}
              </Button>
            ))}
          </div>
          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredStudies.map((item) => (
                <motion.div
                  key={item.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="overflow-hidden group h-full flex flex-col border-none bg-muted/30 dark:bg-card/30 hover:bg-muted/50 dark:hover:bg-card/50 transition-all duration-500 shadow-sm hover:shadow-xl">
                    <CardContent className="p-0 flex-grow flex flex-col">
                      <div className="relative aspect-video overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.translated.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-white/90 backdrop-blur text-primary font-bold hover:bg-white">
                            {item.translated.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-1">
                          {item.translated.title}
                        </h3>
                        <p className="text-muted-foreground mt-3 text-sm line-clamp-2 leading-relaxed">
                          {item.translated.challenge}
                        </p>
                        <div className="mt-6 pt-6 border-t flex items-center justify-between">
                          <Link to={`/case-studies/${item.slug}`}>
                            <Button variant="ghost" className="p-0 h-auto font-bold text-primary group-hover:gap-3 transition-all">
                              {t('portfolio.viewCaseStudy')} <ArrowRight className="ml-2 h-4 w-4 rtl:mr-2 rtl:ml-0 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}