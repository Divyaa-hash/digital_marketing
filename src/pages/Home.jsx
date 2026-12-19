import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Sparkles, Zap, Target, BookOpen } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import CinematicHero from '../components/common/CinematicHero';
import TiltCard from '../components/common/TiltCard';
import MagneticButton from '../components/common/MagneticButton';
import ScrollReveal from '../components/common/ScrollReveal';


const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <CinematicHero
        title="INNOVATE • AUTOMATE • ELEVATE"
        subtitle="BALANEX TECHNOLOGIES"
        subtitleClassName="text-xl md:text-2xl font-bold tracking-widest"
        description="Building Digital Solutions. Empowering Future Careers. We help businesses grow through Social Media Marketing, SEO, Google Ads, Meta Ads, Lead Generation, and Website Design & Development. We also empower students and professionals with practical skills, industry-oriented training and career development opportunities through BM Academy."
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal direction="up" delay={0.2}>
            <SectionHeading
              subtitle="Why Choose BalaNex?"
              title="One Vision. Two Divisions. One Destination: Growth."
              description="BalaNex Technologies – Innovate • Automate • Elevate"
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-6xl mx-auto mt-8">
            {[
              { icon: Sparkles, title: 'Two Specialized Divisions', desc: 'Business solutions and professional education under one brand.' },
              { icon: Zap, title: 'Innovation & Technology', desc: 'Modern technologies, AI tools and automation solutions.' },
              { icon: Target, title: 'Growth-Oriented Approach', desc: 'Practical strategies focused on business and career growth.' },
              { icon: BookOpen, title: 'Practical Learning', desc: 'Skill development, hands-on projects and career guidance.' }
            ].map((item, index) => (
              <ScrollReveal key={item.title} direction="up" delay={0.3 + index * 0.1}>
                <TiltCard delay={index * 0.15} className="bg-lightBg rounded-xl card-padding hover:shadow-lg transition-all duration-300">
                  <item.icon className="text-accent mb-4" size={32} />
                  <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-small-desc">{item.desc}</p>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal direction="up" delay={0.8}>
            <div className="text-center mt-8">
              <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight">One Vision. Two Divisions. One Destination: Growth.</p>
              <p className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-accent mt-3 tracking-wide">BALANEX TECHNOLOGIES – Innovate • Automate • Elevate</p>
              <p className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-secondary mt-2 tracking-wide">BM Academy by BalaNex – Learn • Build • Grow</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
