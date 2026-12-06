import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import FAQAccordion from '../components/common/FAQAccordion';

const DigitalMarketingCourse = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="Digital Marketing Course"
        subtitle="BM Academy by BalaNex"
        description="Learn practical digital marketing skills through hands-on training and real-world projects."
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="Course Overview"
            title="Digital Marketing Training"
            description="For detailed course information, please contact us directly."
          />
          <div className="max-w-3xl mx-auto mt-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-body md:text-body text-body-mobile text-gray-700 mb-8">
                Our Digital Marketing course covers essential skills including SEO, social media marketing, content creation, paid advertising, and marketing automation.
              </p>
              <Link to="/contact">
                <Button size="lg">Enquire Now</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <SectionHeading
            subtitle="Course Topics"
            title="What You'll Learn"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-6xl mx-auto mt-12">
            {[
              { title: 'SEO', desc: 'Search Engine Optimization techniques' },
              { title: 'Social Media Marketing', desc: 'Facebook, Instagram, LinkedIn marketing' },
              { title: 'Google Ads', desc: 'Search and display advertising' },
              { title: 'Content Marketing', desc: 'Content strategy and creation' },
              { title: 'Email Marketing', desc: 'Campaign management and automation' },
              { title: 'Analytics', desc: 'Google Analytics and performance tracking' }
            ].map((item, index) => (
              <TiltCard key={item.title} delay={index * 0.1} className="bg-white rounded-xl card-padding hover:shadow-lg transition-all duration-300">
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-midnight via-secondary to-accent">
        <div className="container-custom text-center">
          <motion.h2
            className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Ready to Start Learning?
          </motion.h2>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Contact us to learn more about course details, fees, and upcoming batches.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/contact">
              <Button size="lg" className="bg-white text-midnight hover:bg-gray-100">Contact Us</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DigitalMarketingCourse;
