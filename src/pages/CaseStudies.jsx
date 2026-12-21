import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle, TrendingUp, Target, ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CaseStudiesHero from '../components/common/CaseStudiesHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';

const CaseStudies = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <CaseStudiesHero />
      
      <Helmet>
        <title>Digital Marketing Case Studies | Real Results & Business Growth</title>
        <meta name="description" content="Discover how our digital marketing strategies help businesses generate quality leads, improve online visibility, and increase sales." />
        <meta name="keywords" content="Digital Marketing Case Studies, Industrial Lead Generation, Meta Ads Coimbatore, Photography Lead Generation, Google Business Profile Optimization, Social Media Marketing Results" />
      </Helmet>
      
      {/* Case Studies Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Work"
            title="Success Stories"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-2xl font-bold text-white text-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Real Results from Real Clients - See Our Success Stories
            </motion.p>
            <motion.p
              className="text-lg text-gray-200 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Discover how our digital marketing strategies help businesses generate quality leads, improve online visibility, and increase sales. From Meta Ads lead generation to Google Business Profile optimization, we deliver result-oriented digital marketing solutions.
            </motion.p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
