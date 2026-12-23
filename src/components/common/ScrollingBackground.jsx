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
      {/* Scrolling Background Image with Gold Overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/global-background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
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
      
      {/* Gold Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-yellow-500/10 to-yellow-600/20" />
      
      {/* Darker overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/50" />
      
      {/* Additional vignette for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/60" />
      
      {/* Gold glow particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-yellow-400/30"
          initial={{
            x: Math.random() * 100 + '%',
            y: Math.random() * 100 + '%',
            scale: 0
          }}
          animate={{
            y: [0, -100, 0],
            scale: [0, 1, 0],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Animated gold ornamental lines */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent"
        animate={{
          scaleX: [0.5, 1, 0.5],
          opacity: [0.4, 0.7, 0.4]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"
        animate={{
          scaleX: [0.5, 1, 0.5],
          opacity: [0.4, 0.7, 0.4]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      {/* Gold corner ornaments */}
      <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-yellow-400/40" />
      <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-yellow-500/40" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-yellow-600/40" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-yellow-400/40" />
    </motion.div>
  );
};

export default ScrollingBackground;
