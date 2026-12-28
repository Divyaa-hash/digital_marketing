import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import TextReveal from './TextReveal';
import ParticleEffect from './ParticleEffect';
import MagneticButton from './MagneticButton';

const CinematicHero = ({ title, subtitle, description, className = '', subtitleClassName = '', titleClassName = '', heroImage = null, heroLayout = 'center', imageShape = 'circle' }) => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 300], [0, 30]);
  const y2 = useTransform(scrollY, [0, 300], [0, -30]);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setMousePosition({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5
      });
    }
  };

  const titleWords = title.split(' ');

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative min-h-[500px] md:min-h-[580px] flex items-center overflow-hidden ${className}`}
      style={{
        background: heroImage && heroLayout === 'center'
          ? 'linear-gradient(135deg, #1a1a2e 0%, #2C2C54 25%, #6A0DAD 50%, #2C2C54 75%, #1a1a2e 100%)'
          : 'transparent'
      }}
    >
      {/* Hero Image Background for center layout */}
      {heroImage && heroLayout === 'center' && (
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroImage}
            alt="Hero Background"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center center' }}
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-midnight/90 via-secondary/80 to-accent/90" />
        </div>
      )}

      {/* Subtle overlay for text readability when no hero image */}
      {!heroImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-midnight/60 via-secondary/40 to-midnight/60" />
      )}

      {/* Dynamic Aurora Background */}
      <div className="absolute inset-0 overflow-hidden z-10">
        {/* Particle Effects */}
        <ParticleEffect count={30} />
        
        {/* Layered aurora gradients */}
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            background: `
              radial-gradient(ellipse at 20% 30%, rgba(138, 92, 246, 0.25) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 70%, rgba(106, 13, 173, 0.25) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, rgba(167, 139, 250, 0.2) 0%, transparent 60%)
            `,
            backgroundSize: '200% 200%',
          }}
        />
        
        {/* Mouse-responsive depth layer */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at ${50 + mousePosition.x * 30}% ${50 + mousePosition.y * 30}%, rgba(138, 92, 246, 0.1) 0%, transparent 40%),
              radial-gradient(circle at ${50 - mousePosition.x * 20}% ${50 - mousePosition.y * 20}%, rgba(106, 13, 173, 0.08) 0%, transparent 40%)
            `,
          }}
        />
      </div>

      {/* Flowing SVG Light Trails */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
        <defs>
          <linearGradient id="trail1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trail2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6A0DAD" stopOpacity="0" />
            <stop offset="50%" stopColor="#6A0DAD" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        <motion.path
          d="M-100,200 Q400,100 800,300 T1600,200"
          stroke="url(#trail1)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          style={{ y: y1 }}
        />
        <motion.path
          d="M-100,400 Q400,500 800,300 T1600,450"
          stroke="url(#trail2)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.25 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
          style={{ y: y2 }}
        />
        <motion.path
          d="M-100,300 Q500,200 900,400 T1700,300"
          stroke="url(#trail1)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.2 }}
          transition={{ duration: 3, ease: "easeInOut", delay: 0.5 }}
        />
      </svg>

      {/* Subtle glowing accent spots */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          x: mousePosition.x * 20,
          y: mousePosition.y * 20
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{
          x: mousePosition.x * -15,
          y: mousePosition.y * -15
        }}
      />

      <div className="container-custom relative z-10 py-20 md:py-24">
        {heroLayout === 'side' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Side - Content with Animations */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              style={{ y: y1 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {/* Kinetic Typography - Subtitle */}
              {subtitle && (
                <motion.p
                  className={`text-lightAccent font-bold text-label uppercase tracking-[0.3em] mb-6 ${subtitleClassName}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
                >
                  {subtitle}
                </motion.p>
              )}

              {/* Kinetic Typography - Main Heading with word reveal */}
              <motion.h1
                className={`text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-8 leading-tight ${titleClassName}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <TextReveal text={title} type="word" delay={0.5} stagger={0.08} duration={0.6} />
              </motion.h1>

              {/* Description with smooth reveal */}
              {description && (
                <motion.p
                  className="text-body md:text-body text-body-mobile text-gray-200 leading-relaxed mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                >
                  {description}
                </motion.p>
              )}

              {/* Premium Button Interactions */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5, duration: 0.8 }}
              >
                <Link to="/contact">
                  <MagneticButton
                    className="group relative px-8 py-4 bg-gradient-to-r from-accent to-secondary text-white font-semibold rounded-lg overflow-hidden w-full sm:w-auto"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Get Started
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <ArrowRight size={18} />
                      </motion.span>
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-lightAccent to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </MagneticButton>
                </Link>
                <Link to="/about">
                  <MagneticButton
                    className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 w-full sm:w-auto"
                  >
                    Learn More
                  </MagneticButton>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Side - Hero Image with Animations and Effects */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="relative max-w-md mx-auto"
                style={{ y: y2 }}
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {imageShape === 'rounded-green' ? (
                  <>
                    {/* Rounded rectangle shape for SEO page - light purple theme, shows full content */}
                    {/* Extra large outer glow */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-200/60 via-purple-300/70 to-indigo-400/60 blur-4xl opacity-70"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.4, 0.8, 0.4]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Glowing effect */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-300/60 via-purple-400/70 to-indigo-500/60 blur-xl opacity-70"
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

                    {/* Rotating border */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl border-4 border-purple-300/70"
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

                    {/* Inner rotating border */}
                    <motion.div
                      className="absolute inset-2 rounded-3xl border-2 border-purple-200/60"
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

                    {/* Image container with rounded shape */}
                    <motion.div
                      className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-300"
                      whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0 0 80px rgba(192, 132, 252, 0.9), 0 0 120px rgba(165, 180, 252, 0.6)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.img
                        src={heroImage}
                        alt="Hero"
                        loading="eager"
                        className="w-full h-auto object-contain"
                        style={{ maxHeight: '500px' }}
                      />

                      {/* Purple gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-300/30 to-indigo-500/30 pointer-events-none" />
                    </motion.div>
                  </>
                ) : imageShape === 'rounded-gold' ? (
                  <>
                    {/* Rounded rectangle shape for Brand page - light purple theme, shows full content */}
                    {/* Extra large outer glow */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-200/60 via-purple-300/70 to-indigo-400/60 blur-4xl opacity-70"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.4, 0.8, 0.4]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Glowing effect */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-300/60 via-purple-400/70 to-indigo-500/60 blur-xl opacity-70"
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

                    {/* Rotating border */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl border-4 border-purple-300/70"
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

                    {/* Inner rotating border */}
                    <motion.div
                      className="absolute inset-2 rounded-3xl border-2 border-purple-200/60"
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

                    {/* Image container with rounded shape */}
                    <motion.div
                      className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-300"
                      whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0 0 80px rgba(192, 132, 252, 0.9), 0 0 120px rgba(165, 180, 252, 0.6)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.img
                        src={heroImage}
                        alt="Hero"
                        loading="eager"
                        className="w-full h-auto object-contain"
                        style={{ maxHeight: '500px' }}
                      />

                      {/* Purple gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-300/30 to-indigo-500/30 pointer-events-none" />
                    </motion.div>
                  </>
                ) : imageShape === 'rounded' ? (
                  <>
                    {/* Rounded rectangle shape for Creative Ad Shoots - light purple theme, shows full content */}
                    {/* Extra large outer glow */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-200/60 via-purple-300/70 to-indigo-400/60 blur-4xl opacity-70"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.4, 0.8, 0.4]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Glowing effect */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-300/60 via-purple-400/70 to-indigo-500/60 blur-xl opacity-70"
                      animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Rotating border */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl border-4 border-purple-300/70"
                      animate={{
                        rotate: 360,
                        scale: [1, 1.05, 1]
                      }}
                      transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      style={{
                        boxShadow: "0 0 30px rgba(192, 132, 252, 0.7), inset 0 0 30px rgba(192, 132, 252, 0.3)"
                      }}
                    />

                    {/* Inner rotating border */}
                    <motion.div
                      className="absolute inset-2 rounded-3xl border-2 border-purple-200/60"
                      animate={{
                        rotate: -360,
                        scale: [1, 1.03, 1]
                      }}
                      transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />

                    {/* Image container with rounded shape */}
                    <motion.div
                      className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-300"
                      whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0 0 80px rgba(192, 132, 252, 0.9), 0 0 120px rgba(165, 180, 252, 0.6)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.img
                        src={heroImage}
                        alt="Hero"
                        loading="eager"
                        className="w-full h-auto object-contain"
                        style={{ maxHeight: '500px' }}
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-300/30 to-indigo-500/30 pointer-events-none" />
                    </motion.div>
                  </>
                ) : (
                  <>
                    {/* Circular shape (default) */}
                    {/* Extra large outer glow */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-200/60 via-purple-300/70 to-indigo-400/60 blur-4xl opacity-60"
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

                    {/* Glowing ring effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-300/60 via-purple-400/70 to-indigo-500/60 blur-xl opacity-60"
                      animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Border ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-purple-300/70"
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
                        boxShadow: "0 0 30px rgba(192, 132, 252, 0.7), inset 0 0 30px rgba(192, 132, 252, 0.3)"
                      }}
                    />

                    {/* Inner rotating border ring */}
                    <motion.div
                      className="absolute inset-4 rounded-full border-2 border-purple-200/60"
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

                    {/* Image container with shape */}
                    <motion.div
                      className="relative rounded-full overflow-hidden shadow-2xl border-4 border-purple-300"
                      whileHover={{ scale: 1.1, rotate: 8, boxShadow: "0 0 80px rgba(192, 132, 252, 0.9), 0 0 120px rgba(165, 180, 252, 0.6), 0 0 160px rgba(147, 51, 234, 0.3)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.img
                        src={heroImage}
                        alt="Hero"
                        loading="eager"
                        className="w-full h-auto object-cover"
                        style={{ maxHeight: '500px' }}
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-300/25 to-indigo-500/25 pointer-events-none" />
                    </motion.div>
                  </>
                )}
              </motion.div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
          {/* Kinetic Typography - Subtitle */}
          {subtitle && (
            <motion.p
              className={`text-lightAccent font-bold text-label uppercase tracking-[0.3em] mb-6 ${subtitleClassName}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
            >
              {subtitle}
            </motion.p>
          )}

          {/* Kinetic Typography - Main Heading with word reveal */}
          <motion.h1
            className={`text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-8 leading-tight ${titleClassName}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <TextReveal text={title} type="word" delay={0.5} stagger={0.08} duration={0.6} />
          </motion.h1>

          {/* Gradient light sweep across heading */}
          <motion.div
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ delay: 1.5, duration: 1.5, ease: "easeInOut" }}
          >
            <motion.div
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Description with smooth reveal */}
          {description && (
            <motion.p
              className="text-body md:text-body text-body-mobile text-gray-200 leading-relaxed mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              {description}
            </motion.p>
          )}

          {/* Premium Button Interactions */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <Link to="/contact">
              <motion.button
                className="group relative px-8 py-4 bg-gradient-to-r from-accent to-secondary text-white font-semibold rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowRight size={18} />
                  </motion.span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-lightAccent to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.button>
            </Link>
            <Link to="/about">
              <motion.button
                className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.5)' }}
                whileTap={{ scale: 0.98 }}
              >
                Learn More
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
        )}
      </div>
    </section>
  );
};

export default CinematicHero;
