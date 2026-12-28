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
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 px-4 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content - Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Who We Are</h1>
              <p className="text-2xl text-purple-300 mb-8">Our Identity</p>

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
              {/* Extra large outer glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-200/40 via-purple-300/50 to-indigo-400/40 blur-4xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Outer glow - Large pulsing effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-300/40 via-purple-400/50 to-indigo-500/40 blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.6, 0.4]
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Secondary glow - Medium pulsing effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-200/35 via-purple-400/35 to-indigo-600/35 blur-2xl"
                animate={{
                  scale: [1.05, 1.15, 1.05],
                  opacity: [0.35, 0.5, 0.35]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />

              {/* Outer rotating border ring - Thick and prominent */}
              <motion.div
                className="absolute inset-0 rounded-full border-6 border-purple-300/55"
                animate={{
                  rotate: 360,
                  scale: [1, 1.03, 1]
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  boxShadow: "0 0 25px rgba(192, 132, 252, 0.4), inset 0 0 25px rgba(192, 132, 252, 0.2)"
                }}
              />

              {/* Middle rotating border ring - Counter-rotating */}
              <motion.div
                className="absolute inset-2 rounded-full border-4 border-purple-200/45"
                animate={{
                  rotate: -360,
                  scale: [1, 1.02, 1]
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Inner rotating border ring - Faster rotation */}
              <motion.div
                className="absolute inset-6 rounded-full border-3 border-purple-100/35"
                animate={{
                  rotate: 360,
                  scale: [1, 1.01, 1]
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Purple gradient overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-300/20 via-purple-400/15 to-indigo-500/20" />

              {/* Main image */}
              <motion.img
                src="/images/about-hero.png"
                alt="BalaNex Technologies About Us"
                className="relative w-[450px] h-[450px] object-contain rounded-full border-8 border-purple-300 shadow-2xl"
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{
                  y: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                whileHover={{
                  scale: 1.04,
                  rotate: 3,
                  boxShadow: "0 0 50px rgba(192, 132, 252, 0.5), 0 0 75px rgba(165, 180, 252, 0.3)"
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
