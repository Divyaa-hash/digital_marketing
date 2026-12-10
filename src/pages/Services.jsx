import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';

import { services } from '../data/services';

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="Our Services"
        subtitle="What We Do"
        description="Comprehensive digital solutions designed to help your business thrive in the modern digital landscape."
        heroImage="/images/hero-digital-marketing-team.jpg"
        heroLayout="side"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Solutions"
            title="Everything You Need to Grow"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-5xl mx-auto">
            {services.map((service, index) => (
              <TiltCard
                key={service.id}
                delay={index * 0.1}
                className="bg-gradient-to-br from-midnight to-secondary rounded-2xl card-padding text-white hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <ArrowRight className="text-white" size={32} />
                </div>
                <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold mb-4">{service.title}</h3>
                <p className="text-gray-300 text-body md:text-body text-body-mobile mb-6">{service.description}</p>
                <Link to={service.route} className="text-accent font-medium inline-flex items-center group-hover:gap-2 transition-all">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom text-center">
          <SectionHeading
            subtitle="Get Started"
            title="Ready to Transform Your Business?"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-gray-600 text-body md:text-body text-body-mobile max-w-2xl mx-auto mb-10">
              Let's discuss how our services can help you achieve your business goals. Contact us for a free consultation.
            </p>
            <Link to="/contact">
              <button className="bg-gradient-to-r from-secondary via-accent to-lightAccent text-white px-8 py-4 rounded-lg font-medium hover:shadow-lg hover:shadow-accent/30 hover:scale-105 transition-all">
                Get in Touch
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
