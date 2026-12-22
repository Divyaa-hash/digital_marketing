import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, BarChart3, Zap, Target, Globe, Sparkles, Briefcase, GraduationCap } from 'lucide-react';
import MagneticButton from './MagneticButton';

const PremiumHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundSize: '400% 400%'
        }}
      />
      
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Floating elements */}
      <motion.div
        className="absolute top-20 left-10 text-primary/20"
        animate={{ y: [0, -20, 0], rotate: [0, 360, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Globe size={80} />
      </motion.div>

      <motion.div
        className="absolute top-40 right-20 text-accent/20"
        animate={{ y: [0, 20, 0], rotate: [0, -360, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <TrendingUp size={60} />
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-20 text-secondary/20"
        animate={{ y: [0, -30, 0], rotate: [0, 360, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <BarChart3 size={70} />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-10 text-lightAccent/20"
        animate={{ y: [0, 30, 0], rotate: [0, -360, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <Users size={65} />
      </motion.div>

      {/* Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/30"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: 0
          }}
          animate={{
            y: [0, -100, 0],
            scale: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 px-4 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content - Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {/* Company Name */}
              <motion.h2
                className="text-3xl md:text-5xl font-bold text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                BalaNex Technologies
              </motion.h2>

              <motion.h1
                className="text-5xl md:text-7xl font-bold text-white mb-6"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  INNOVATE • AUTOMATE • ELEVATE
                </span>
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto lg:mx-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Building Digital Solutions. Empowering Future Careers.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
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
              </motion.div>
            </motion.div>
          </div>

          {/* Right Content - Circular Diagram */}
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative">
            <div className="relative w-[400px] h-[400px]">
              {/* Center - Golden Circle (Empty) */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {/* Circle around center - Golden background, no text */}
                <motion.div
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400/40 to-yellow-600/40 border-4 border-yellow-400/70 shadow-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              {/* Circular Orbit Path - Dashed Line */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full border-2 border-dashed border-yellow-400/30"
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Text on Circular Path - DIGITAL */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full"
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <motion.div
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  animate={{
                    rotate: -360
                  }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <h3 className="text-yellow-400 font-bold text-sm whitespace-nowrap">DIGITAL</h3>
                </motion.div>
              </motion.div>

              {/* Text on Circular Path - GROWTH HUB (Opposite) */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full"
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
                  animate={{
                    rotate: -360
                  }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <h3 className="text-yellow-400 font-bold text-sm whitespace-nowrap">GROWTH HUB</h3>
                </motion.div>
              </motion.div>

              {/* Orbiting Divisions - Clockwise */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  animationPlayState: 'running'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.animationPlayState = 'paused';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.animationPlayState = 'running';
                }}
              >
                {/* Left Division - Digital Marketing Agency */}
                <motion.div
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: 'translate(-50%, -50%) translateX(-130px)'
                  }}
                  animate={{
                    rotate: -360
                  }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <motion.div
                    className="text-center"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400/30 to-yellow-600/30 border-3 border-yellow-400 flex items-center justify-center shadow-2xl mx-auto mb-3"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Briefcase className="text-yellow-400" size={32} />
                    </motion.div>
                    <h3 className="text-yellow-400 font-bold text-sm mb-1">Digital Marketing</h3>
                    <p className="text-gray-300 text-xs">Agency</p>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Orbiting Divisions - Counter-Clockwise */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: -360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  animationPlayState: 'running'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.animationPlayState = 'paused';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.animationPlayState = 'running';
                }}
              >
                {/* Right Division - Course Academy */}
                <motion.div
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: 'translate(-50%, -50%) translateX(130px)'
                  }}
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <motion.div
                    className="text-center"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400/30 to-yellow-600/30 border-3 border-yellow-400 flex items-center justify-center shadow-2xl mx-auto mb-3"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <GraduationCap className="text-yellow-400" size={32} />
                    </motion.div>
                    <h3 className="text-yellow-400 font-bold text-sm mb-1">Course</h3>
                    <p className="text-gray-300 text-xs">Academy</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumHero;
