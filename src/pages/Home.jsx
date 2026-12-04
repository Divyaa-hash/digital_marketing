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
import MovingBackground from '../components/common/MovingBackground';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <CinematicHero
        title="INNOVATE • AUTOMATE • ELEVATE"
        subtitle="BALANEX TECHNOLOGIES"
        description="Building Digital Solutions. Empowering Future Careers. We help businesses grow through innovative digital marketing, website development, AI and automation solutions. We also empower students and professionals with practical skills, industry-oriented training and career development opportunities."
      />

      <MovingBackground className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="Why Choose BalaNex?"
            title="One Vision. Two Divisions. One Destination: Growth."
            description="BalaNex Technologies – Innovate • Automate • Elevate"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-6xl mx-auto mt-12">
            {[
              { icon: Sparkles, title: 'Two Specialized Divisions', desc: 'Business solutions and professional education under one brand.' },
              { icon: Zap, title: 'Innovation & Technology', desc: 'Modern technologies, AI tools and automation solutions.' },
              { icon: Target, title: 'Growth-Oriented Approach', desc: 'Practical strategies focused on business and career growth.' },
              { icon: BookOpen, title: 'Practical Learning', desc: 'Skill development, hands-on projects and career guidance.' }
            ].map((item, index) => (
              <TiltCard key={item.title} className="bg-lightBg rounded-xl card-padding hover:shadow-lg transition-all duration-300">
                <item.icon className="text-accent mb-4" size={32} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </TiltCard>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight">One Vision. Two Divisions. One Destination: Growth.</p>
            <p className="text-body md:text-body text-body-mobile md:text-body md:text-body text-body-mobile text-body md:text-body text-body-mobile-mobile text-accent mt-2">BalaNex Technologies – Innovate • Automate • Elevate</p>
            <p className="text-body md:text-body text-body-mobile md:text-body md:text-body text-body-mobile text-body md:text-body text-body-mobile-mobile text-accent">BM Academy – Learn • Build • Grow</p>
          </div>
        </div>
      </MovingBackground>

      <Footer />
    </div>
  );
};

export default Home;
