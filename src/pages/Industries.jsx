import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import ScrollTriggerSection from '../components/common/ScrollTriggerSection';
import AnimatedBackground from '../components/common/AnimatedBackground';

import { industries } from '../data/industries';

const Industries = () => {
  return (
    <AnimatedBackground backgroundType="industries">
      <div className="min-h-screen">
      <Helmet>
        <title>Digital Marketing Solutions for Industries | BalaNex</title>
        <meta name="description" content="Discover digital marketing strategies for e-commerce, education, healthcare, real estate, restaurants, startups, and professional businesses." />
        <meta name="keywords" content="Digital Marketing for Businesses, industry marketing, e-commerce marketing, education marketing, healthcare marketing, real estate marketing" />
      </Helmet>
      <Header />
      <CinematicHero
        title="Digital Marketing Solutions for Industries"
        subtitle="Industries We Serve"
        description="Discover digital marketing strategies for e-commerce, education, healthcare, real estate, restaurants, startups, and professional businesses."
        heroImage="/images/balanex-logo.png"
        heroLayout="side"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <SectionHeading
              subtitle="Industry-Focused Digital Marketing Strategies for Business Growth"
              title="Industries We Serve"
            />
          </ScrollTriggerSection>
          <ScrollTriggerSection direction="up" delay={0.3}>
            </ScrollTriggerSection>
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Every industry has its own audience, competition, customer behaviour, and marketing challenges. A strategy that works for an online store may not be suitable for a healthcare business or a real estate company. Successful digital marketing requires an understanding of how customers search, compare, interact, and make decisions within each industry.
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              At BalaNex, our digital marketing approach focuses on building relevant online visibility, creating meaningful brand communication, and developing strategies based on business objectives. By combining SEO, content marketing, social media, website optimization, and digital campaign planning, businesses can strengthen their online presence and connect with their target audience.
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile">
              Explore digital marketing opportunities across different industries and discover how online strategies can support your business.
            </p>
          </div>

          <SectionHeading
            subtitle="Industry Solutions"
            title="Digital Marketing for Businesses"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mb-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <TiltCard
                  key={industry.id}
                  delay={index * 0.1}
                  className="bg-lightBg rounded-2xl card-padding hover:shadow-xl transition-all duration-300 group"
                >
                  <Icon className="text-accent mb-4 group-hover:scale-110 transition-transform" size={40} />
                  <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-3">{industry.title}</h3>
                  <p className="text-gray-600 text-small-desc leading-relaxed">{industry.description}</p>
                </TiltCard>
              );
            })}
          </div>

          <motion.div
            variant="fadeUp" delay={0.3} className="prose prose-lg max-w-none mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Effective digital marketing begins with understanding your business, audience, goals, and competitive environment. The right combination of SEO, content, social media, and website optimization can create a stronger foundation for long-term digital growth.
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile">
              Whether you are launching a startup, improving an existing website, promoting services, or building brand awareness, the strategy should be based on your industry's needs rather than a one-size-fits-all approach.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-midnight via-deepPurple to-accent">
        <div className="container-custom text-center">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Your Industry Not Listed?
          </motion.h2>
          <motion.p
            className="text-body md:text-body text-body-mobile text-small-desc text-gray-200 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            We work with businesses across various sectors. Contact us to discuss how we can help your specific industry.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a href="/contact" className="inline-block bg-white text-midnight px-8 py-4 rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all">
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
      </div>
    </AnimatedBackground>
  );
};

export default Industries;
