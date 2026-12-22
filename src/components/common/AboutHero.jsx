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
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Side - Who We Are */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Who We Are</h1>
              <p className="text-2xl text-yellow-400 mb-8">Our Identity</p>

              {/* Central Circle with Icon */}
              <div className="flex justify-center lg:justify-start mb-8">
                <motion.div
                  className="w-48 h-48 rounded-full border-4 border-yellow-400 flex items-center justify-center shadow-2xl bg-yellow-400/10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Users className="text-yellow-400" size={80} />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Two Columns with Rotation Animation */}
          <div className="flex-1 w-full">
            <motion.div
              className="grid grid-cols-2 gap-6"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {/* Left Column */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, rotate: -360 }}
                  transition={{ delay: 0.2, duration: 30, repeat: Infinity, ease: "linear" }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center mx-auto mb-3 bg-yellow-400/10">
                    <Target className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="text-white font-bold mb-1">Our Mission</h3>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, rotate: -360 }}
                  transition={{ delay: 0.3, duration: 30, repeat: Infinity, ease: "linear" }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center mx-auto mb-3 bg-yellow-400/10">
                    <Lightbulb className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="text-white font-bold mb-1">Our Expertise</h3>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, rotate: -360 }}
                  transition={{ delay: 0.4, duration: 30, repeat: Infinity, ease: "linear" }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center mx-auto mb-3 bg-yellow-400/10">
                    <Briefcase className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="text-white font-bold mb-1">Agency Solutions</h3>
                </motion.div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, rotate: -360 }}
                  transition={{ delay: 0.5, duration: 30, repeat: Infinity, ease: "linear" }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center mx-auto mb-3 bg-yellow-400/10">
                    <Eye className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="text-white font-bold mb-1">Our Vision</h3>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, rotate: -360 }}
                  transition={{ delay: 0.6, duration: 30, repeat: Infinity, ease: "linear" }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center mx-auto mb-3 bg-yellow-400/10">
                    <Handshake className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="text-white font-bold mb-1">Our Values</h3>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, rotate: -360 }}
                  transition={{ delay: 0.7, duration: 30, repeat: Infinity, ease: "linear" }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center mx-auto mb-3 bg-yellow-400/10">
                    <GraduationCap className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="text-white font-bold mb-1">Academy & Learning</h3>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
