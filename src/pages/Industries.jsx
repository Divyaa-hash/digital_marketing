import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import IndustriesHero from '../components/common/IndustriesHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';
import { Building2, GraduationCap, ShoppingCart, HeartPulse, Plane, Store, MapPin, Rocket, Briefcase, Building } from 'lucide-react';

import { industries } from '../data/industries';

const iconMap = {
  'Building2': Building2,
  'GraduationCap': GraduationCap,
  'ShoppingCart': ShoppingCart,
  'HeartPulse': HeartPulse,
  'Plane': Plane,
  'Store': Store,
  'MapPin': MapPin,
  'Rocket': Rocket,
  'Briefcase': Briefcase,
  'Building': Building
};

const Industries = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <IndustriesHero />

      <Helmet>
        <title>Digital Marketing Solutions for Industries | BalaNex</title>
        <meta name="description" content="Discover digital marketing strategies for e-commerce, education, healthcare, real estate, restaurants, startups, and professional businesses." />
        <meta name="keywords" content="Digital Marketing for Businesses, industry marketing, e-commerce marketing, education marketing, healthcare marketing, real estate marketing" />
      </Helmet>

      {/* Industries Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Industries We Serve"
            title="Industry-Specific Solutions"
          />
          <div className="max-w-4xl mx-auto mt-8 mb-12">
            <motion.p
              className="text-2xl font-bold text-white text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Industry-specific digital marketing solutions for every business
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {industries.map((industry, index) => {
              const IconComponent = iconMap[industry.icon] || Building;
              return (
                <PremiumCard key={industry.id} delay={index * 0.1} className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-purple-500/30">
                  <motion.div
                    className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <IconComponent className="text-white" size={32} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3">{industry.title}</h3>
                  <p className="text-gray-200">{industry.description}</p>
                </PremiumCard>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Industries;
