import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const PremiumHero = () => {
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
            {/* Company Name */}
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-4"
            >
              BalaNex Technologies
            </h2>

            <h1
              className="text-lg md:text-2xl font-bold text-white mb-6"
            >
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                INNOVATE • AUTOMATE • ELEVATE
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto lg:mx-0"
            >
              Building Digital Solutions. Empowering Future Careers.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <Link to="/contact">
                <MagneticButton className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all">
                  Get Started
                  <ArrowRight className="inline ml-2" size={20} />
                </MagneticButton>
              </Link>
              <Link to="/academy">
                <MagneticButton className="border-2 border-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary hover:text-white transition-all">
                  Explore Academy
                </MagneticButton>
              </Link>
            </div>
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
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-300/15 via-purple-400/20 to-indigo-500/15 blur-2xl"
                  animate={{
                    scale: [1, 1.03, 1],
                    opacity: [0.25, 0.35, 0.25]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                {/* Rotating border ring */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-purple-300/30"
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
                  src="/images/home-hero.png"
                  alt="BalaNex Technologies Digital Marketing"
                  className="relative w-[500px] h-[400px] object-contain rounded-3xl border-3 border-purple-300 shadow-2xl"
                  animate={{
                    y: [0, -5, 0],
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
                    boxShadow: "0 0 25px rgba(192, 132, 252, 0.3), 0 0 40px rgba(165, 180, 252, 0.15)"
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

export default PremiumHero;
