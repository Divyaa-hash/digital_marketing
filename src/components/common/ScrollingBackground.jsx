import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ScrollingBackground = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll();

  // Parallax effect - background moves at different speed than content
  const y = useTransform(scrollY, [0, 2000], [0, 500]);
  const scale = useTransform(scrollY, [0, 2000], [1, 1.15]);
  const opacity = useTransform(scrollY, [0, 1000], [1, 0.9]);

  return (
    <motion.div
      ref={ref}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ y, scale, opacity }}
    >
      {/* Scrolling Background Image */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/global-background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat'
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 0%', '0% 0%']
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/50" />

      {/* Additional vignette for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/60" />
    </motion.div>
  );
};

export default ScrollingBackground;
