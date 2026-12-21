import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ScrollingBackground = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  
  // Parallax effect - background moves at different speed than content
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.8]);

  return (
    <motion.div
      ref={ref}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ y, scale, opacity }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/global-background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      {/* Modern Classical Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-white/30 to-secondary/5" />
      
      {/* Elegant vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20" />
      
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(107, 33, 168, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(124, 58, 237, 0.3) 0%, transparent 50%)
        `
      }} />
      
      {/* Animated classical ornamental lines */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        animate={{
          scaleX: [0.5, 1, 0.5],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary/30 to-transparent"
        animate={{
          scaleX: [0.5, 1, 0.5],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      {/* Classical corner ornaments */}
      <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-primary/20" />
      <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-secondary/20" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-accent/20" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-lightAccent/20" />
    </motion.div>
  );
};

export default ScrollingBackground;
