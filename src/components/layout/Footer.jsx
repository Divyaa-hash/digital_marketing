import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { navigation } from '../../data/navigation';
import { services } from '../../data/services';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-midnight via-secondary to-midnight text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-72 h-72 bg-lightAccent rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 30, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        className="container-custom py-16 relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
                <img
                  src="/images/balanex-logo.png"
                  alt="BalaNex Technologies Logo"
                  className="h-20 w-auto object-contain mx-auto mb-4"
                />
                <p className="text-center text-accent font-semibold text-footer tracking-widest uppercase mb-3">
                  INNOVATE | AUTOMATE | ELEVATE
                </p>
              </div>
              <p className="text-gray-300 text-footer leading-relaxed">
                Building Next-Gen Solutions for businesses through AI, automation, digital growth, and technology innovation.
              </p>
            </motion.div>
          </div>

          <div>
            <motion.h4
              className=" font-semibold text-card-h4 mb-6 relative inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Quick Links
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-accent to-lightAccent"></span>
            </motion.h4>
            <motion.ul
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {navigation.slice(0, 5).map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.route}
                    className="text-gray-400 hover:text-accent hover:translate-x-2 transition-all duration-300 inline-block text-footer"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </motion.ul>
          </div>

          <div>
            <motion.h4
              className=" font-semibold text-card-h4 mb-6 relative inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Services
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-accent to-lightAccent"></span>
            </motion.h4>
            <motion.ul
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.route}
                    className="text-gray-400 hover:text-accent hover:translate-x-2 transition-all duration-300 inline-block text-footer"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </motion.ul>
          </div>

          <div>
            <motion.h4
              className="font-semibold text-card-h4 md:text-card-h4-tablet text-card-h4-mobile mb-6 relative inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Contact
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-accent to-lightAccent"></span>
            </motion.h4>
            <motion.ul
              className="space-y-4 text-gray-400"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent text-footer">✉</span>
                </div>
                <div>
                  <span className="block text-label text-gray-500 mb-1">Email</span>
                  <a href="mailto:balanextechnologies@gmail.com" className="text-footer hover:text-accent transition-colors block">
                    balanextechnologies@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent text-footer">📞</span>
                </div>
                <div>
                  <span className="block text-label text-gray-500 mb-1">Phone</span>
                  <a href="tel:+919876543210" className="text-footer hover:text-accent transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent text-footer">📍</span>
                </div>
                <div>
                  <span className="block text-label text-gray-500 mb-1">Location</span>
                  <span className="text-footer hover:text-accent transition-colors">India</span>
                </div>
              </li>
            </motion.ul>
          </div>
        </div>

        <motion.div
          className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-gray-400 text-footer">
            © {currentYear} BalaNex Technologies. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              to="/privacy-policy"
              className="text-gray-400 hover:text-accent text-footer transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="text-gray-400 hover:text-accent text-footer transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
