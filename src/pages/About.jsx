import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Users, Zap, Heart, Eye, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AboutHero from '../components/common/AboutHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutHero />
      
      {/* About Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="About Us"
            title="One Vision. Two Divisions."
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-2xl font-bold text-white text-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Building Digital Solutions & Empowering Careers
            </motion.p>
            <motion.p
              className="text-lg text-gray-200 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              At BalaNex, we believe growth comes from the right ideas, the right technology and the willingness to keep learning.
              We bring together digital marketing, technology solutions, AI-powered automation and practical education under one vision.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Two Divisions */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Divisions"
            title="Technology & Education"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
            <PremiumCard delay={0.2} className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-100">
              <motion.div
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Zap className="text-white" size={40} />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">BalaNex Technologies</h3>
              <p className="text-gray-700 text-center mb-4">Digital Growth & Technology Solutions</p>
              <p className="text-gray-700">We help businesses build a stronger online presence, connect with the right audience and turn digital opportunities into meaningful results.</p>
            </PremiumCard>
            <PremiumCard delay={0.4} className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-100">
              <motion.div
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-xl"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Target className="text-white" size={40} />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">BM Academy</h3>
              <p className="text-gray-700 text-center mb-4">Practical Learning & Career Development</p>
              <p className="text-gray-700">BM Academy is the learning and career development division of BalaNex. We help students and professionals develop practical skills for today's workplace.</p>
            </PremiumCard>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
