import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Sparkles, Zap, Target, BookOpen, TrendingUp, Users, BarChart3 } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import CinematicHero from '../components/common/CinematicHero';
import TiltCard from '../components/common/TiltCard';
import MagneticButton from '../components/common/MagneticButton';
import ScrollReveal from '../components/common/ScrollReveal';
import AnimatedCounter from '../components/common/AnimatedCounter';
import ScrollTriggerSection from '../components/common/ScrollTriggerSection';
import AnimatedBackground from '../components/common/AnimatedBackground';


const Home = () => {
  return (
    <AnimatedBackground backgroundType="home">
      <div className="min-h-screen">
        <Header />

        <CinematicHero
          title="INNOVATE • AUTOMATE • ELEVATE"
          subtitle="BALANEX TECHNOLOGIES"
          subtitleClassName="text-xl md:text-2xl font-bold tracking-widest text-secondary"
          titleClassName="text-4xl md:text-5xl lg:text-6xl"
          description="Building Digital Solutions. Empowering Future Careers. We help businesses grow through Social Media Marketing, SEO, Google Ads, Meta Ads, Lead Generation, and Website Design & Development. We also empower students and professionals with practical skills, industry-oriented training and career development opportunities through BM Academy."
          heroImage="/images/hero-digital-marketing-team.jpg"
          heroLayout="side"
        />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <SectionHeading
              subtitle="Why Choose BalaNex?"
              title="One Vision. Two Divisions. One Destination: Growth."
              description="BalaNex Technologies – Innovate • Automate • Elevate"
            />
          </ScrollTriggerSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-6xl mx-auto mt-8">
            {[
              { icon: Sparkles, title: 'Two Specialized Divisions', desc: 'Business solutions and professional education under one brand.' },
              { icon: Zap, title: 'Innovation & Technology', desc: 'Modern technologies, AI tools and automation solutions.' },
              { icon: Target, title: 'Growth-Oriented Approach', desc: 'Practical strategies focused on business and career growth.' },
              { icon: BookOpen, title: 'Practical Learning', desc: 'Skill development, hands-on projects and career guidance.' }
            ].map((item, index) => (
              <ScrollTriggerSection key={item.title} animation="fade-up" delay={0.3 + index * 0.1}>
                <TiltCard delay={index * 0.15} className="bg-lightBg rounded-xl card-padding hover:shadow-lg transition-all duration-300">
                  <item.icon className="text-accent mb-4" size={32} />
                  <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-small-desc">{item.desc}</p>
                </TiltCard>
              </ScrollTriggerSection>
            ))}
          </div>
          <ScrollTriggerSection animation="fade-up" delay={0.8}>
            <div className="text-center mt-8">
              <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight">One Vision. Two Divisions. One Destination: Growth.</p>
              <p className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-accent mt-3 tracking-wide">BALANEX TECHNOLOGIES – Innovate • Automate • Elevate</p>
              <p className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-secondary mt-2 tracking-wide">BM Academy by BalaNex – Learn • Build • Grow</p>
            </div>
          </ScrollTriggerSection>
        </div>
      </section>

      {/* Business Growth Visuals Section */}
      <section className="section-padding bg-gradient-to-br from-midnight via-secondary to-midnight">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-1">
                <SectionHeading
                  subtitle="Our Impact"
                  title="Business Growth & Results"
                  description="Real results driven by data, strategy, and continuous optimization."
                  className="text-white"
                />
              </div>
              <div className="flex-shrink-0">
                <img
                  src="/images/balanex-logo-official.png"
                  alt="BalaNex Technologies"
                  className="h-16 md:h-20 w-auto"
                />
              </div>
            </div>
          </ScrollTriggerSection>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            <ScrollTriggerSection animation="fade-up" delay={0.3}>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-lightAccent flex items-center justify-center">
                  <TrendingUp className="text-white" size={40} />
                </div>
                <AnimatedCounter end={500} suffix="+" className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-white mb-2" />
                <p className="text-gray-300 text-body md:text-body text-body-mobile">Campaigns Launched</p>
              </div>
            </ScrollTriggerSection>
            <ScrollTriggerSection animation="fade-up" delay={0.4}>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                  <Users className="text-white" size={40} />
                </div>
                <AnimatedCounter end={200} suffix="+" className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-white mb-2" />
                <p className="text-gray-300 text-body md:text-body text-body-mobile">Happy Clients</p>
              </div>
            </ScrollTriggerSection>
            <ScrollTriggerSection animation="fade-up" delay={0.5}>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-lightAccent to-accent flex items-center justify-center">
                  <BarChart3 className="text-white" size={40} />
                </div>
                <AnimatedCounter end={150} suffix="%" className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-white mb-2" />
                <p className="text-gray-300 text-body md:text-body text-body-mobile">Average ROI Increase</p>
              </div>
            </ScrollTriggerSection>
            <ScrollTriggerSection animation="fade-up" delay={0.6}>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Target className="text-white" size={40} />
                </div>
                <AnimatedCounter end={98} suffix="%" className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-white mb-2" />
                <p className="text-gray-300 text-body md:text-body text-body-mobile">Client Satisfaction</p>
              </div>
            </ScrollTriggerSection>
          </div>

          <ScrollTriggerSection animation="fade-up" delay={0.7}>
            <div className="mt-16 text-center">
              <Link to="/contact">
                <motion.button
                  className="bg-gradient-to-r from-accent to-lightAccent text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/30 hover:scale-105 transition-all inline-flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Your Growth Journey
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
            </div>
          </ScrollTriggerSection>
        </div>
      </section>

      <Footer />
      </div>
    </AnimatedBackground>
  );
};

export default Home;
