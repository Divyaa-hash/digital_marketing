import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import ScrollReveal from '../components/common/ScrollReveal';
import ScrollTriggerSection from '../components/common/ScrollTriggerSection';
import AnimatedBackground from '../components/common/AnimatedBackground';

import { services } from '../data/services';

const Services = () => {
  return (
    <AnimatedBackground backgroundType="services">
      <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="Our Services"
        subtitle="What We Do"
        description="Comprehensive digital solutions designed to help your business thrive in the modern digital landscape."
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <SectionHeading
              subtitle="Our Solutions"
              title="Everything You Need to Grow"
            />
          </ScrollTriggerSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-5xl mx-auto">
            {services.map((service, index) => (
              <ScrollTriggerSection key={service.id} animation="fade-up" delay={0.3 + index * 0.08}>
                <TiltCard
                  delay={index * 0.1}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-80 group-hover:opacity-60 transition-opacity`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30`}>
                        <ArrowRight className="text-white" size={32} />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-3">{service.title}</h3>
                    <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">{service.description}</p>
                    <Link to={service.route} className="text-accent font-medium inline-flex items-center group-hover:gap-2 transition-all">
                      Learn More <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </TiltCard>
              </ScrollTriggerSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom text-center">
          <ScrollTriggerSection animation="fade-up" delay={0.4}>
            <SectionHeading
              subtitle="Get Started"
              title="Ready to Transform Your Business?"
            />
          </ScrollTriggerSection>
          <ScrollTriggerSection animation="fade-up" delay={0.5}>
            <p className="text-gray-600 text-body md:text-body text-body-mobile max-w-2xl mx-auto mb-10">
              Let's discuss how our services can help you achieve your business goals. Contact us for a free consultation.
            </p>
            <Link to="/contact">
              <button className="bg-gradient-to-r from-secondary via-accent to-lightAccent text-white px-8 py-4 rounded-lg font-medium hover:shadow-lg hover:shadow-accent/30 hover:scale-105 transition-all">
                Get in Touch
              </button>
            </Link>
          </ScrollTriggerSection>
        </div>
      </section>

      <Footer />
      </div>
    </AnimatedBackground>
  );
};

export default Services;
