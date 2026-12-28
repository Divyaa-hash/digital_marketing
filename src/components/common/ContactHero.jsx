import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useState } from 'react';

const ContactHero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setMousePosition({
      x: (e.clientX - centerX) / 20,
      y: (e.clientY - centerY) / 20
    });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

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
          <div className="flex-1 text-center lg:text-left w-full">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">Let's Connect</h1>
            <p className="text-xl sm:text-2xl text-purple-300 mb-8">Get in Touch</p>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-8 max-w-3xl mx-auto lg:mx-0">
              We're here to help you achieve your goals. Reach out to us through any of these channels.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Link to="/">
                <MagneticButton className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all text-sm sm:text-base">
                  Back to Home
                  <ArrowRight className="inline ml-2" size={18} />
                </MagneticButton>
              </Link>
            </div>
          </div>

          {/* Right Content - Hero Image with Real-time 3D Effect */}
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative hidden lg:block">
            <motion.div
              className="relative"
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d'
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="relative p-8">
                {/* Static glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-300/20 via-purple-400/25 to-indigo-500/20 blur-2xl" />

                {/* Static border */}
                <div className="absolute inset-0 rounded-full border-3 border-purple-300/40" />

                {/* Main image with 3D effect */}
                <motion.img
                  src="/images/contact-hero.png"
                  alt="BalaNex Technologies Contact Us"
                  className="relative w-[360px] h-[360px] object-contain rounded-full border-4 border-purple-300 shadow-2xl"
                  style={{
                    transform: 'translateZ(50px)'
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

export default ContactHero;
