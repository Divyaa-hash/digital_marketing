import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, BarChart3, Sparkles, Zap, Target, ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PremiumHero from '../components/common/PremiumHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCounter from '../components/common/AnimatedCounter';
import ParallaxWrapper from '../components/common/ParallaxWrapper';
import ParticleSystem from '../components/common/ParticleSystem';

const Home = () => {
  const features = [
    { icon: Sparkles, title: 'Digital Innovation', desc: 'Cutting-edge strategies for modern businesses', color: 'from-primary to-accent' },
    { icon: Zap, title: 'AI & Automation', desc: 'Smart solutions that work while you sleep', color: 'from-accent to-secondary' },
    { icon: Target, title: 'Growth Focused', desc: 'Results-driven marketing that converts', color: 'from-secondary to-primary' },
    { icon: Sparkles, title: 'Practical Learning', desc: 'Hands-on training for real-world skills', color: 'from-primary to-lightAccent' }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <PremiumHero />

      {/* Features Section */}
      <section className="section-padding bg-white/50 backdrop-blur-sm relative overflow-hidden">
        <ParticleSystem count={15} color="bg-primary" />
        <div className="container-custom relative z-10">
          <SectionHeading
            subtitle="Why Choose Us"
            title="Premium Digital Solutions"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {features.map((feature, index) => (
              <ParallaxWrapper key={feature.title} speed={0.2 + index * 0.1}>
                <PremiumCard delay={index * 0.1} className="bg-white rounded-2xl p-8 shadow-xl border border-purple-100">
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <feature.icon className="text-white" size={32} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </PremiumCard>
              </ParallaxWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white/60 backdrop-blur-sm relative overflow-hidden">
        <ParticleSystem count={12} color="bg-accent" />
        <div className="container-custom relative z-10">
          <SectionHeading
            subtitle="Our Impact"
            title="Numbers That Matter"
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            {[
              { icon: TrendingUp, end: 500, suffix: '+', label: 'Campaigns' },
              { icon: Users, end: 200, suffix: '+', label: 'Clients' },
              { icon: BarChart3, end: 150, suffix: '%', label: 'ROI' },
              { icon: Target, end: 98, suffix: '%', label: 'Satisfaction' }
            ].map((stat, index) => (
              <ParallaxWrapper key={stat.label} speed={0.15 + index * 0.05}>
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl"
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <stat.icon className="text-white" size={40} />
                  </motion.div>
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} className="text-4xl font-bold text-gray-900 mb-2" />
                  <p className="text-gray-600">{stat.label}</p>
                </motion.div>
              </ParallaxWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 backdrop-blur-sm relative overflow-hidden">
        <ParticleSystem count={10} color="bg-secondary" />
        <div className="container-custom text-center relative z-10">
          <ParallaxWrapper speed={0.3}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Transform Your Business?</h2>
              <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help you achieve your goals with innovative digital solutions.
              </p>
              <Link to="/contact">
                <motion.button
                  className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-10 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(107, 33, 168, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Your Journey
                  <ArrowRight className="inline ml-2" size={20} />
                </motion.button>
              </Link>
            </motion.div>
          </ParallaxWrapper>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
