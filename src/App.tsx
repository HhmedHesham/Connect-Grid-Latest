import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Toaster } from '@/components/ui/sonner';
import { Layout } from '@/components/layout/Layout';

import useScrollToTop from '@/hooks/useScrollToTop';
import { HreflangLinks } from '@/components/HreflangLinks';
function ScrollToTopWrapper() {
  useScrollToTop();
  return null;
}
export default function App() {
  const { i18n } = useTranslation();
  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.dir(i18n.language);
  }, [i18n, i18n.language]);
  return (
    <>
      <ScrollToTopWrapper />
      <HreflangLinks />
      <Layout>
        <Outlet />
      </Layout>
      <Toaster richColors />
    </>
  );
}