import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Search, BarChart3, Globe, TrendingUp, Target, Zap, MessageSquare, Users, Megaphone } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ServicesHero from '../components/common/ServicesHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';

import { services } from '../data/services';

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <ServicesHero />

      <Helmet>
        <title>Digital Marketing Services | BalaNex</title>
        <meta name="description" content="Comprehensive digital marketing services including SEO, social media marketing, performance marketing, branding, graphic design, website development, video editing, and creative ad shoots." />
        <meta name="keywords" content="Digital Marketing Services, SEO, Social Media Marketing, Performance Marketing, Branding, Graphic Design, Website Development, Video Editing, Creative Ad Shoots" />
      </Helmet>
      
      {/* Services Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="What We Do"
            title="Premium Digital Services"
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
            {services.map((service, index) => (
              <PremiumCard key={service.id} delay={index * 0.1} className="bg-black/60 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-yellow-400/30">
                <motion.div
                  className="relative h-48 overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-90`}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
                      <ArrowRight className="text-white" size={32} />
                    </div>
                  </div>
                </motion.div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-300 mb-4">{service.description}</p>
                  <Link to={service.route} className="text-yellow-400 font-semibold inline-flex items-center hover:gap-2 transition-all">
                    Learn More <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help you achieve your business goals.
            </p>
            <Link to="/contact">
              <motion.button
                className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-10 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(107, 33, 168, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
