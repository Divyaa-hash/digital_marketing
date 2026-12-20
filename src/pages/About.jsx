import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Users, Zap, Heart, Eye, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import TiltCard from '../components/common/TiltCard';
import ScrollTriggerSection from '../components/common/ScrollTriggerSection';
import AnimatedBackground from '../components/common/AnimatedBackground';

const About = () => {
  return (
    <AnimatedBackground backgroundType="about">
      <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="One Vision. Two Divisions. Endless Opportunities to Grow."
        subtitle="Innovate • Guide • Grow • Succeed"
        description="At BalaNex, we believe growth comes from the right ideas, the right technology and the willingness to keep learning."
        heroLayout="center"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
                  At BalaNex, we believe growth comes from the right ideas, the right technology and the willingness to keep learning.
                  We bring together digital marketing, technology solutions, AI-powered automation and practical education under one vision — helping businesses move forward and helping individuals build skills for their future.
                </p>
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
                  Through our two divisions, BalaNex Technologies and BM Academy by BalaNex, we work towards two important goals: supporting business growth and developing future-ready professionals.
                </p>
              </div>
            </div>
          </ScrollTriggerSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Leadership"
            title="Balamurugan M. - Founder & Managing Director"
          />
          <div className="max-w-4xl mx-auto">
            <TiltCard
              className="bg-lightBg rounded-2xl card-padding shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="w-full md:w-1/3 flex justify-center md:justify-start">
                  <div className="w-40 h-40 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                    <Users className="text-white" size={72} />
                  </div>
                </div>
                <div className="w-full md:w-2/3">
                  <p className="text-gray-700 text-body md:text-body text-body-mobile mb-5">
                    BalaNex is led by Balamurugan M., Founder & Managing Director, with hands-on experience in Digital Marketing, Performance Marketing, SEO, AI Marketing, Lead Generation and Marketing Analytics.
                  </p>
                  <p className="text-gray-700 text-body md:text-body text-body-mobile mb-5">
                    Over the course of his professional journey, he has worked with 30+ brands across different industries, including Real Estate, Education, Healthcare, Construction, Retail, Engineering, Travel and other service-based businesses. This experience has shaped his approach to understanding business needs and creating marketing strategies around real goals.
                  </p>
                  <p className="text-gray-700 text-body md:text-body text-body-mobile mb-5">
                    His professional portfolio features selected campaign results, including a best reported ROAS of 134X, a lowest reported cost per lead of ₹19.90 and campaign revenue reported up to ₹1.20 crore.
                  </p>
                  <p className="text-gray-700 text-body md:text-body text-body-mobile mb-5">
                    He has also trained 13+ students and guided 10+ career mentees, helping them improve their digital marketing knowledge, prepare for interviews and understand practical industry requirements.
                  </p>
                  <p className="text-gray-700 text-body md:text-body text-body-mobile">
                    With an M.E. in Artificial Intelligence & Machine Learning and a B.E. in Computer Science & Engineering, he brings together a technical background and practical experience in digital marketing.
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Approach"
            title="We don't believe in one-size-fits-all solutions."
            description="Every business has different goals, and every learner has a different starting point. We take the time to understand those needs and focus on steady, meaningful progress."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-4xl mx-auto mt-8">
            <TiltCard className="bg-white rounded-xl card-padding shadow-lg">
              <h4 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">For Businesses</h4>
              <p className="text-gray-600 text-body md:text-body text-body-mobile font-semibold">Research → Strategy → Execute → Measure → Optimize → Scale</p>
            </TiltCard>
            <TiltCard className="bg-white rounded-xl card-padding shadow-lg">
              <h4 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">For Learners</h4>
              <p className="text-gray-600 text-body md:text-body text-body-mobile font-semibold">Learn → Practice → Build → Gain Experience → Grow</p>
            </TiltCard>
          </div>
          <div className="max-w-4xl mx-auto mt-10">
            <p className="text-gray-700 text-body md:text-body text-body-mobile text-center">
              Whether we're helping a business improve its digital performance or supporting someone who is starting a career, our focus remains on practical work, continuous improvement and long-term growth.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Vision & Mission"
            title="Let's Build Something That Moves You Forward!"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-4xl mx-auto mt-8">
            <TiltCard className="bg-lightBg rounded-xl card-padding shadow-lg">
              <Eye className="text-accent mb-4" size={40} />
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Our Vision</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                To build a trusted brand that brings together digital innovation, business growth and professional education — creating better opportunities for businesses and individuals.
              </p>
            </TiltCard>
            <TiltCard className="bg-lightBg rounded-xl card-padding shadow-lg">
              <Target className="text-secondary mb-4" size={40} />
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Our Mission</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                To help businesses grow through effective digital and technology solutions, while preparing individuals with practical skills, industry knowledge and the confidence to pursue their career goals.
              </p>
            </TiltCard>
          </div>
        </div>
      </section>

      <section className="section-padding bg-midnight">
        <div className="container-custom text-center">
          <motion.h2
            className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            BalaNex
          </motion.h2>
          <motion.p
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile text-lightAccent mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Innovate • Guide • Grow • Succeed
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Building Digital Solutions. Empowering Future Careers.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/contact">
              <Button size="lg">Contact BalaNex</Button>
            </Link>
            <Link to="/academy">
              <Button variant="outline" size="lg">Explore BM Academy</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      </div>
    </AnimatedBackground>
  );
};

export default About;
