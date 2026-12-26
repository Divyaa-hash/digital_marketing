import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, BarChart3, Sparkles, Zap, Target, ArrowRight, PhoneCall, MessageSquare, Calendar, Mail, MapPin as Pin, Send as SendIcon, Headphones } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PremiumHero from '../components/common/PremiumHero';
import PremiumCard from '../components/common/PremiumCard';
import GlassCard from '../components/common/GlassCard';
import MagneticButton from '../components/common/MagneticButton';
import AnimatedText from '../components/common/AnimatedText';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCounter from '../components/common/AnimatedCounter';
import ParallaxWrapper from '../components/common/ParallaxWrapper';
import ParticleSystem from '../components/common/ParticleSystem';
import GlowingBorder from '../components/common/GlowingBorder';
import WhatsAppButton from '../components/common/WhatsAppButton';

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
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="container-custom relative z-10">
          <SectionHeading
            subtitle="Why Choose Us"
            title="Premium Digital Solutions"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {features.map((feature, index) => (
              <ParallaxWrapper key={feature.title} speed={0.2 + index * 0.1}>
                <GlowingBorder color="primary" className="h-full">
                  <GlassCard delay={index * 0.1} className="h-full p-8">
                    <motion.div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-xl`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <feature.icon className="text-white" size={32} />
                    </motion.div>
                    <AnimatedText text={feature.title} className="text-xl font-bold text-white mb-3" delay={index * 0.1} />
                    <p className="text-gray-200">{feature.desc}</p>
                  </GlassCard>
                </GlowingBorder>
              </ParallaxWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="container-custom relative z-10">
          <SectionHeading
            subtitle="Our Impact"
            title="Numbers That Matter"
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            {[
              { icon: TrendingUp, end: 500, suffix: '+', label: 'Campaigns' },
              { icon: Users, end: 100, suffix: '+', label: 'Clients' },
              { icon: BarChart3, end: 99, suffix: '%', label: 'ROI' },
              { icon: Target, end: 100, suffix: '%', label: 'Satisfaction' }
            ].map((stat, index) => (
              <ParallaxWrapper key={stat.label} speed={0.15 + index * 0.05}>
                <GlowingBorder color="accent" className="h-full">
                  <GlassCard delay={index * 0.1} className="h-full p-8 text-center">
                    <motion.div
                      className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl"
                      whileHover={{ scale: 1.1, rotate: 15 }}
                      transition={{ duration: 0.3 }}
                    >
                      <stat.icon className="text-white" size={40} />
                    </motion.div>
                    <p className="text-4xl font-bold text-white mb-2">{stat.end}{stat.suffix}</p>
                    <AnimatedText text={stat.label} className="text-gray-200" delay={index * 0.1} />
                  </GlassCard>
                </GlowingBorder>
              </ParallaxWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* LET'S CONNECT Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="container-custom relative z-10">
          <SectionHeading
            subtitle="Contact Us"
            title="Let's Connect"
          />
          <div className="max-w-6xl mx-auto mt-12">
            {/* Center Circle */}
            <div className="flex justify-center mb-12">
              <motion.div
                className="w-48 h-48 rounded-full border-4 border-yellow-400 flex flex-col items-center justify-center shadow-2xl bg-yellow-400/10"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Headphones className="text-yellow-400 mb-2" size={60} />
                <h3 className="text-yellow-400 font-bold text-lg">CONTACT</h3>
                <p className="text-yellow-400 text-sm">LET'S TALK</p>
              </motion.div>
            </div>

            {/* Contact Options - Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {[
                  { icon: PhoneCall, label: 'Call Us' },
                  { icon: MessageSquare, label: 'WhatsApp' },
                  { icon: Calendar, label: 'Book a Meeting' }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-4 bg-black/60 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/30"
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center bg-yellow-400/10">
                      <item.icon className="text-yellow-400" size={32} />
                    </div>
                    <h3 className="text-white font-bold text-xl">{item.label}</h3>
                  </motion.div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email Us' },
                  { icon: Pin, label: 'Our Location' },
                  { icon: SendIcon, label: 'Chat on WhatsApp' }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-4 bg-black/60 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/30"
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center bg-yellow-400/10">
                      <item.icon className="text-yellow-400" size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-xl mb-2">{item.label}</h3>
                      {item.label === 'Chat on WhatsApp' && (
                        <WhatsAppButton size="sm" className="w-full">
                          Chat Now
                        </WhatsAppButton>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="container-custom text-center relative z-10">
          <ParallaxWrapper speed={0.3}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <AnimatedText text="Ready to Transform Your Business?" className="text-4xl font-bold text-white mb-6" delay={0.2} />
              <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help you achieve your goals with innovative digital solutions.
              </p>
              <Link to="/contact">
                <MagneticButton className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-10 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all">
                  Start Your Journey
                  <ArrowRight className="inline ml-2" size={20} />
                </MagneticButton>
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
