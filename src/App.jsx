import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, lazy, Suspense } from 'react';
import LoadingScreen from './components/common/LoadingScreen';
import CustomCursor from './components/common/CustomCursor';
import ScrollingBackground from './components/common/ScrollingBackground';
import Global3DEffect from './components/common/Global3DEffect';

// Lazy load all page components for code splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const SEO = lazy(() => import('./pages/SEO'));
const SocialMediaMarketing = lazy(() => import('./pages/SocialMediaMarketing'));
const PerformanceMarketing = lazy(() => import('./pages/PerformanceMarketing'));
const Branding = lazy(() => import('./pages/Branding'));
const GraphicDesign = lazy(() => import('./pages/GraphicDesign'));
const WebsiteDevelopment = lazy(() => import('./pages/WebsiteDevelopment'));
const VideoEditing = lazy(() => import('./pages/VideoEditing'));
const CreativeAdShoots = lazy(() => import('./pages/CreativeAdShoots'));
const Industries = lazy(() => import('./pages/Industries'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const Academy = lazy(() => import('./pages/Academy'));
const DigitalMarketingCourse = lazy(() => import('./pages/DigitalMarketingCourse'));
const SAPTraining = lazy(() => import('./pages/SAPTraining'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Prefetch commonly visited pages
const prefetchCommonPages = () => {
  void import('./pages/About');
  void import('./pages/Services');
  void import('./pages/Contact');
  void import('./pages/Academy');
};

const PageWrapper = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -10 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Prefetch commonly visited pages after initial load
    const prefetchTimer = setTimeout(() => {
      prefetchCommonPages();
    }, 2000);
    return () => clearTimeout(prefetchTimer);
  }, []);

  return (
    <HelmetProvider>
      <ScrollingBackground />
      <Global3DEffect>
        <Router>
          <CustomCursor />
          {showLoading && <LoadingScreen />}
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
            <Route path="/services/seo" element={<PageWrapper><SEO /></PageWrapper>} />
            <Route path="/services/social-media-marketing" element={<PageWrapper><SocialMediaMarketing /></PageWrapper>} />
            <Route path="/services/performance-marketing" element={<PageWrapper><PerformanceMarketing /></PageWrapper>} />
            <Route path="/services/branding" element={<PageWrapper><Branding /></PageWrapper>} />
            <Route path="/services/graphic-design" element={<PageWrapper><GraphicDesign /></PageWrapper>} />
            <Route path="/services/website-development" element={<PageWrapper><WebsiteDevelopment /></PageWrapper>} />
            <Route path="/services/video-editing" element={<PageWrapper><VideoEditing /></PageWrapper>} />
            <Route path="/services/creative-ad-shoots" element={<PageWrapper><CreativeAdShoots /></PageWrapper>} />
            <Route path="/industries" element={<PageWrapper><Industries /></PageWrapper>} />
            <Route path="/case-studies" element={<PageWrapper><CaseStudies /></PageWrapper>} />
            <Route path="/academy" element={<PageWrapper><Academy /></PageWrapper>} />
            <Route path="/academy/digital-marketing" element={<PageWrapper><DigitalMarketingCourse /></PageWrapper>} />
            <Route path="/academy/sap-training" element={<PageWrapper><SAPTraining /></PageWrapper>} />
            <Route path="/resources" element={<PageWrapper><Blog /></PageWrapper>} />
            <Route path="/resources/:id" element={<PageWrapper><BlogDetail /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/privacy-policy" element={<PageWrapper><PrivacyPolicy /></PageWrapper>} />
            <Route path="/terms-and-conditions" element={<PageWrapper><TermsConditions /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </Suspense>
      </Router>
      </Global3DEffect>
    </HelmetProvider>
  );
}

export default App;
