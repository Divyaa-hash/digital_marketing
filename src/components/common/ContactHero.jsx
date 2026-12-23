import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, MessageSquare, Calendar, Mail, MapPin as Pin, Send as SendIcon, Headphones } from 'lucide-react';
import MagneticButton from './MagneticButton';

const ContactHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20"
        style={{
          backgroundSize: '400% 400%'
        }}
      />

      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative z-10 px-4 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content - Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">Let's Connect</h1>
              <p className="text-2xl text-yellow-400 mb-8">Get in Touch</p>

              <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto lg:mx-0">
                We're here to help you achieve your goals. Reach out to us through any of these channels.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Link to="/">
                  <MagneticButton className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all">
                    Back to Home
                    <ArrowRight className="inline ml-2" size={20} />
                  </MagneticButton>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Content - LET'S CONNECT */}
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative">
            <div className="w-full max-w-md">
              {/* Center Circle */}
              <div className="flex justify-center mb-8">
                <div className="w-32 h-32 rounded-full border-4 border-yellow-400 flex flex-col items-center justify-center shadow-2xl bg-yellow-400/10">
                  <Headphones className="text-yellow-400 mb-1" size={40} />
                  <h3 className="text-yellow-400 font-bold text-sm">CONTACT</h3>
                  <p className="text-yellow-400 text-[10px]">LET'S TALK</p>
                </div>
              </div>

              {/* Contact Options - Two Columns */}
              <div className="grid grid-cols-2 gap-4">
                {/* Left Column */}
                <div className="space-y-4">
                  {[
                    { icon: PhoneCall, label: 'Call Us' },
                    { icon: MessageSquare, label: 'WhatsApp' },
                    { icon: Calendar, label: 'Book a Meeting' }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/30"
                    >
                      <div className="w-12 h-12 rounded-full border-2 border-yellow-400 flex items-center justify-center bg-yellow-400/10 flex-shrink-0">
                        <item.icon className="text-yellow-400" size={24} />
                      </div>
                      <h3 className="text-white font-bold text-sm">{item.label}</h3>
                    </div>
                  ))}
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: 'Email Us' },
                    { icon: Pin, label: 'Our Location' },
                    { icon: SendIcon, label: 'Get in Touch' }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/30"
                    >
                      <div className="w-12 h-12 rounded-full border-2 border-yellow-400 flex items-center justify-center bg-yellow-400/10 flex-shrink-0">
                        <item.icon className="text-yellow-400" size={24} />
                      </div>
                      <h3 className="text-white font-bold text-sm">{item.label}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
