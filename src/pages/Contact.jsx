import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, PhoneCall, MessageSquare, Calendar, MapPin as Pin, Send as SendIcon, Headphones } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ContactHero from '../components/common/ContactHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/forms/EnquiryForm';

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <ContactHero />

      {/* Contact Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Get in Touch"
            title="Let's Talk"
          />
          <div className="max-w-4xl mx-auto mt-8 mb-12">
            <motion.p
              className="text-2xl font-bold text-white text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Let's discuss how we can help you achieve your goals
            </motion.p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <PremiumCard delay={0.2} className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-500/30">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg flex-shrink-0"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Mail className="text-white" size={24} />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Email</h3>
                    <p className="text-gray-200">balanextechnologies@gmail.com</p>
                  </div>
                </div>
              </PremiumCard>

              <PremiumCard delay={0.3} className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-500/30">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-lg flex-shrink-0"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Phone className="text-white" size={24} />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Phone</h3>
                    <p className="text-gray-200">+91 8778221369</p>
                  </div>
                </div>
              </PremiumCard>

              <PremiumCard delay={0.35} className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-500/30">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg flex-shrink-0"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <MessageSquare className="text-white" size={24} />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white mb-1">WhatsApp</h3>
                    <a href="https://wa.me/918778221369" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors">
                      +91 8778221369
                    </a>
                  </div>
                </div>
              </PremiumCard>

              <PremiumCard delay={0.4} className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-500/30">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-lg flex-shrink-0"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <MapPin className="text-white" size={24} />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Location</h3>
                    <p className="text-gray-200">India</p>
                  </div>
                </div>
              </PremiumCard>
            </div>

            {/* Contact Form */}
            <PremiumCard delay={0.5} className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-purple-500/30">
              <EnquiryForm />
            </PremiumCard>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
