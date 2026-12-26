import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const AboutHero = () => {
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
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Who We Are</h1>
              <p className="text-2xl text-yellow-400 mb-8">Our Identity</p>

              <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto lg:mx-0">
                Building Digital Solutions & Empowering Careers through Technology and Education
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Link to="/contact">
                  <MagneticButton className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all">
                    Contact Us
                    <ArrowRight className="inline ml-2" size={20} />
                  </MagneticButton>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Hero Image with Effects */}
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              {/* Outer glow - Large pulsing effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-300/50 via-yellow-400/60 to-yellow-500/50 blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Secondary glow - Medium pulsing effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-200/40 via-yellow-400/40 to-yellow-600/40 blur-2xl"
                animate={{
                  scale: [1.1, 1.4, 1.1],
                  opacity: [0.4, 0.6, 0.4]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />

              {/* Outer rotating border ring - Thick and prominent */}
              <motion.div
                className="absolute inset-0 rounded-full border-6 border-yellow-400/70"
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  boxShadow: "0 0 20px rgba(250, 204, 21, 0.5), inset 0 0 20px rgba(250, 204, 21, 0.3)"
                }}
              />

              {/* Middle rotating border ring - Counter-rotating */}
              <motion.div
                className="absolute inset-2 rounded-full border-4 border-yellow-300/60"
                animate={{
                  rotate: -360
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Inner rotating border ring - Faster rotation */}
              <motion.div
                className="absolute inset-6 rounded-full border-3 border-yellow-200/50"
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Golden gradient overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400/25 via-yellow-500/20 to-yellow-600/25" />

              {/* Main image */}
              <motion.img
                src="/images/about-hero.png"
                alt="BalaNex Technologies About Us"
                className="relative w-[450px] h-[450px] object-contain rounded-full border-8 border-yellow-400 shadow-2xl"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 3, -3, 0]
                }}
                transition={{
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                whileHover={{
                  scale: 1.08,
                  rotate: 8,
                  boxShadow: "0 0 100px rgba(250, 204, 21, 0.9), 0 0 150px rgba(250, 204, 21, 0.5)"
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
