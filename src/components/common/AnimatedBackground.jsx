import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  const [scrollY, setScrollY] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReducedMotion]);

  const parallaxOffset = prefersReducedMotion ? 0 : scrollY * 0.5;
  const parallaxX = prefersReducedMotion ? 0 : scrollY * 0.1;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[-1] overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #2C2C54 50%, #1a1a2e 100%)',
      }}
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/balanex-background.png)',
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
          transform: prefersReducedMotion
            ? 'none'
            : `translateY(${parallaxOffset}px) translateX(${parallaxX}px)`,
        }}
        animate={
          prefersReducedMotion
            ? {}
            : {
                scale: [1, 1.05, 1],
                x: [0, 20, 0],
                y: [0, -10, 0],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Dark Navy Overlay for Readability */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.85) 0%, rgba(44, 44, 84, 0.8) 50%, rgba(26, 26, 46, 0.85) 100%)',
        }}
      />

      {/* Purple Glowing Light Waves - Top Edge */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-purple-600/20 to-transparent blur-3xl"
            animate={{
              opacity: [0.3, 0.5, 0.3],
              y: [0, 10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Purple Glowing Light Waves - Bottom Edge */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-600/20 to-transparent blur-3xl"
            animate={{
              opacity: [0.3, 0.5, 0.3],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
          />

          {/* Soft Moving Light Streaks */}
          <motion.div
            className="absolute top-1/4 left-0 w-96 h-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent blur-2xl"
            animate={{
              x: [-400, window.innerWidth + 400],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <motion.div
            className="absolute top-2/3 left-0 w-96 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent blur-2xl"
            animate={{
              x: [-400, window.innerWidth + 400],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'linear',
              delay: 5,
            }}
          />

          {/* Gentle Glowing Particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-purple-400 rounded-full blur-sm"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
              }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.5, 1],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.8,
              }}
            />
          ))}

          {/* Subtle Pulsing Glow Around Center Area */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Slow Ambient Light Movement */}
          <motion.div
            className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <motion.div
            className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 3,
            }}
          />
        </>
      )}
    </div>
  );
};

export default AnimatedBackground;
