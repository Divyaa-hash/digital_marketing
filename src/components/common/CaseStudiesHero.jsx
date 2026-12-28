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
      <div className="absolute inset-0 bg-black/40" />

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
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative hidden lg:block">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              {/* Container with proper padding for effects */}
              <div className="relative p-8">
                {/* Subtle glow contained within container */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-300/20 via-purple-400/25 to-indigo-500/20 blur-2xl"
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.3, 0.4, 0.3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                {/* Rotating border ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-3 border-purple-300/40"
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />

                {/* Main image */}
                <motion.img
                  src="/images/case-studies-hero.png"
                  alt="BalaNex Technologies Case Studies"
                  className="relative w-[450px] h-[450px] object-contain rounded-full border-4 border-purple-300 shadow-2xl"
                  animate={{
                    y: [0, -6, 0],
                    rotate: [0, 0.5, -0.5, 0]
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
                    scale: 1.02,
                    boxShadow: "0 0 30px rgba(192, 132, 252, 0.4), 0 0 50px rgba(165, 180, 252, 0.2)"
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesHero;
