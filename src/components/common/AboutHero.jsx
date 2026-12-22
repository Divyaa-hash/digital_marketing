import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Users, Lightbulb, Briefcase, Eye, Handshake, GraduationCap } from 'lucide-react';
import MagneticButton from './MagneticButton';

const AboutHero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Content */}
      <div className="relative z-10 px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Who We Are</h1>
            <p className="text-2xl text-yellow-400">Our Identity</p>
          </motion.div>

          {/* Central Circle with Icon */}
          <motion.div
            className="flex justify-center mb-16"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-40 h-40 rounded-full border-4 border-yellow-400 flex items-center justify-center shadow-2xl bg-yellow-400/10">
              <Users className="text-yellow-400" size={80} />
            </div>
          </motion.div>

          {/* Six Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Target, label: 'Our Mission' },
              { icon: Lightbulb, label: 'Our Expertise' },
              { icon: Briefcase, label: 'Agency Solutions' },
              { icon: Eye, label: 'Our Vision' },
              { icon: Handshake, label: 'Our Values' },
              { icon: GraduationCap, label: 'Academy & Learning' }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full border-2 border-yellow-400 flex items-center justify-center mx-auto mb-4 bg-yellow-400/10 shadow-lg">
                  <item.icon className="text-yellow-400" size={40} />
                </div>
                <h3 className="text-white font-bold text-lg">{item.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
