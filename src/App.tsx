import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((module) => ({ default: module.ServicesPage })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((module) => ({ default: module.PortfolioPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })));

function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <img src="/brand/wadi-logo-source.png" alt="" />
      <span>Preparing Wadi Al Shrouq</span>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found grid-surface">
      <p>404</p>
      <h1>This page is outside the current service plan.</h1>
      <a className="button button--primary" href="/">Return home</a>
    </section>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Wadi Al Shrouq Technical Services | Dubai',
      '/services': 'Licensed Services | Wadi Al Shrouq Dubai',
      '/portfolio': 'Work Method | Wadi Al Shrouq Dubai',
      '/about': 'Company & Founder | Wadi Al Shrouq Dubai',
      '/contact': 'Contact | Wadi Al Shrouq Dubai',
    };
    document.title = titles[location.pathname] || 'Wadi Al Shrouq Technical Services | Dubai';
  }, [location.pathname]);

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Suspense>
    </Layout>
  );
}
