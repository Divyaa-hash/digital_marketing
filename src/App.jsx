import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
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
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/seo" element={<SEO />} />
            <Route path="/services/social-media-marketing" element={<SocialMediaMarketing />} />
            <Route path="/services/performance-marketing" element={<PerformanceMarketing />} />
            <Route path="/services/branding" element={<Branding />} />
            <Route path="/services/graphic-design" element={<GraphicDesign />} />
            <Route path="/services/website-development" element={<WebsiteDevelopment />} />
            <Route path="/services/video-editing" element={<VideoEditing />} />
            <Route path="/services/creative-ad-shoots" element={<CreativeAdShoots />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/academy/digital-marketing" element={<DigitalMarketingCourse />} />
            <Route path="/academy/sap-training" element={<SAPTraining />} />
            <Route path="/resources" element={<Blog />} />
            <Route path="/resources/:id" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsConditions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
      </Global3DEffect>
    </HelmetProvider>
  );
}

export default App;
