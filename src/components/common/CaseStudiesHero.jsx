import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const CaseStudiesHero = () => {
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
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Case Studies</h1>
              <p className="text-2xl text-purple-300 mb-8">Our Success Stories</p>

              <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto lg:mx-0">
                Real Results from Real Clients - See How We Help Businesses Grow
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Link to="/contact">
                  <MagneticButton className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all">
                    View Our Work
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
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-200/60 via-purple-300/70 to-indigo-400/60 blur-4xl"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Glowing effect - Multiple layers */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-300/50 via-purple-400/60 to-indigo-500/50 blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Secondary glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-200/40 via-purple-400/40 to-indigo-600/40 blur-2xl"
                animate={{
                  scale: [1.05, 1.15, 1.05],
                  opacity: [0.4, 0.6, 0.4]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />

              {/* Rotating border ring - Outer */}
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-purple-300/70"
                animate={{
                  rotate: 360,
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  boxShadow: "0 0 30px rgba(192, 132, 252, 0.7), inset 0 0 30px rgba(192, 132, 252, 0.3)"
                }}
              />

              {/* Rotating border ring - Inner */}
              <motion.div
                className="absolute inset-4 rounded-full border-2 border-purple-200/60"
                animate={{
                  rotate: -360,
                  scale: [1, 1.03, 1]
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Purple gradient overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-300/25 via-purple-400/20 to-indigo-500/25" />

              {/* Main image */}
              <motion.img
                src="/images/case-studies-hero.png"
                alt="BalaNex Technologies Case Studies"
                className="relative w-[450px] h-[450px] object-contain rounded-full border-6 border-purple-300 shadow-2xl"
                animate={{
                  y: [0, -25, 0],
                  rotate: [0, 4, -4, 0]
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
                  scale: 1.1,
                  rotate: 10,
                  boxShadow: "0 0 100px rgba(192, 132, 252, 0.9), 0 0 150px rgba(165, 180, 252, 0.6), 0 0 200px rgba(147, 51, 234, 0.3)"
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesHero;
