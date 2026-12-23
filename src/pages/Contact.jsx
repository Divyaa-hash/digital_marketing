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

      {/* LET'S CONNECT Section */}
      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            {/* Center Circle */}
            <div className="flex justify-center mb-12">
              <motion.div
                className="w-48 h-48 rounded-full border-4 border-yellow-400 flex flex-col items-center justify-center shadow-2xl bg-yellow-400/10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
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
                    animate={{ opacity: 1, x: 0 }}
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
                  { icon: SendIcon, label: 'Get in Touch' }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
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
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-black/40">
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
              <PremiumCard delay={0.2} className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-100">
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

              <PremiumCard delay={0.3} className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-100">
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
                    <p className="text-gray-200">+91 98765 43210</p>
                  </div>
                </div>
              </PremiumCard>

              <PremiumCard delay={0.4} className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-100">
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
            <PremiumCard delay={0.5} className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-purple-100">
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
