import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { navigation } from '../../data/navigation';
import { services } from '../../data/services';
import { Mail, Phone, MapPin, ArrowRight, MessageSquare } from 'lucide-react';
import AnimatedBalanexLogo from '../common/AnimatedBalanexLogo';
import AnimatedBMAcademyLogo from '../common/AnimatedBMAcademyLogo';

const Footer = () => {
  const location = useLocation();
  const currentYear = new Date().getFullYear();
  const isAcademyPage = location.pathname.startsWith('/academy');

  return (
    <footer className="relative bg-dark backdrop-blur-md text-white overflow-hidden border-t border-white/10 z-50">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-primary to-dark opacity-95"></div>
      
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20"
          animate={{
            x: [0, 40, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-15"
          animate={{
            x: [0, -30, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        className="container-custom section-padding relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Tagline */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6">
                {isAcademyPage ? (
                  <AnimatedBMAcademyLogo size="large" className="mb-4" />
                ) : (
                  <AnimatedBalanexLogo size="large" className="mb-4" />
                )}
                <p className="text-accent font-bold text-lg tracking-widest uppercase mb-4">
                  {isAcademyPage ? 'LEARN • BUILD • GROW' : 'INNOVATE • AUTOMATE • ELEVATE'}
                </p>
              </div>
              <p className="text-gray-300 text-body md:text-body text-body-mobile leading-relaxed mb-6">
                Building Next-Gen Solutions for businesses through AI, automation, digital growth, and technology innovation.
              </p>
              <div className="flex items-center gap-2 text-accent">
                <ArrowRight size={20} />
                <span className="font-semibold">Get Started</span>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h4
              className="font-bold text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Quick Links
            </motion.h4>
            <motion.ul
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {navigation.slice(0, 5).map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.route}
                    className="text-gray-300 hover:text-accent hover:translate-x-2 transition-all duration-300 inline-block text-body md:text-body text-body-mobile flex items-center gap-2"
                  >
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Services */}
          <div>
            <motion.h4
              className="font-bold text-2xl mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Services
            </motion.h4>
            <motion.ul
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.route}
                    className="text-gray-300 hover:text-accent hover:translate-x-2 transition-all duration-300 inline-block text-body md:text-body text-body-mobile flex items-center gap-2"
                  >
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Contact */}
          <div>
            <motion.h4
              className="font-bold text-2xl mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Contact
            </motion.h4>
            <motion.ul
              className="space-y-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-accent" size={20} />
                </div>
                <div>
                  <span className="block text-small-desc text-gray-400 mb-1">Email</span>
                  <a href="mailto:balanextechnologies@gmail.com" className="text-body md:text-body text-body-mobile text-white hover:text-accent transition-colors block">
                    balanextechnologies@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-accent" size={20} />
                </div>
                <div>
                  <span className="block text-small-desc text-gray-400 mb-1">Phone</span>
                  <a href="tel:+918778221369" className="text-body md:text-body text-body-mobile text-white hover:text-accent transition-colors">
                    +91 8778221369
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="text-green-400" size={20} />
                </div>
                <div>
                  <span className="block text-small-desc text-gray-400 mb-1">WhatsApp</span>
                  <a href="https://wa.me/918778221369" target="_blank" rel="noopener noreferrer" className="text-body md:text-body text-body-mobile text-green-400 hover:text-green-300 transition-colors">
                    +91 8778221369
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <span className="block text-small-desc text-gray-400 mb-1">Location</span>
                  <span className="text-body md:text-body text-body-mobile text-white">India</span>
                </div>
              </li>
            </motion.ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/20 pt-8 pb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-body md:text-body text-body-mobile">
              © {currentYear} BalaNex Technologies. All rights reserved.
            </p>
            <div className="flex gap-8">
              <Link
                to="/privacy-policy"
                className="text-gray-400 hover:text-accent text-body md:text-body text-body-mobile transition-colors font-medium"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-and-conditions"
                className="text-gray-400 hover:text-accent text-body md:text-body text-body-mobile transition-colors font-medium"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
