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
      <div className="absolute inset-0 bg-black/20" />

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
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              {/* Extra large outer glow */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-200/50 via-purple-300/60 to-indigo-400/50 blur-4xl"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Primary glowing effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-300/50 via-purple-400/60 to-indigo-500/50 blur-3xl"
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
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-200/40 via-purple-400/40 to-indigo-600/40 blur-2xl"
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

              {/* Rotating border ring */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-4 border-purple-300/70"
                animate={{
                  rotate: 360,
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  boxShadow: "0 0 30px rgba(192, 132, 252, 0.6), inset 0 0 30px rgba(192, 132, 252, 0.3)"
                }}
              />

              {/* Inner rotating border ring */}
              <motion.div
                className="absolute inset-2 rounded-3xl border-2 border-purple-200/60"
                animate={{
                  rotate: -360,
                  scale: [1, 1.03, 1]
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Purple gradient overlay */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-300/25 via-purple-400/20 to-indigo-500/25" />

              {/* Main image */}
              <motion.img
                src="/images/home-hero.png"
                alt="BalaNex Technologies Digital Marketing"
                className="relative w-[500px] h-[400px] object-contain rounded-3xl border-4 border-purple-300 shadow-2xl"
                animate={{
                  y: [0, -25, 0],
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
                  rotate: 5,
                  boxShadow: "0 0 80px rgba(192, 132, 252, 0.8), 0 0 120px rgba(165, 180, 252, 0.5), 0 0 160px rgba(147, 51, 234, 0.3)"
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumHero;
