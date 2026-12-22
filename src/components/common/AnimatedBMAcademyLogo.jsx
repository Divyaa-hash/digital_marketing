import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const AnimatedBMAcademyLogo = ({ className = "", size = "normal" }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sizeClasses = {
    small: "h-10",
    normal: "h-14",
    large: "h-20",
    xl: "h-28"
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: mounted ? 1 : 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Education-inspired flowing curves */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: mounted ? 0.3 : 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <motion.div
          className="absolute -top-3 -right-3 w-24 h-24 border-2 border-secondary/20 rounded-full"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 15, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-3 -left-3 w-20 h-20 border-2 border-accent/20 rounded-full"
          animate={{
            scale: [1, 0.85, 1],
            rotate: [0, -15, 0]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Main logo with elegant reveal */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, rotateY: -15 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ 
          duration: 0.8, 
          delay: 0.2,
          type: "spring",
          stiffness: 150,
          damping: 25
        }}
        whileHover={{ scale: 1.03, rotateY: 5 }}
        className="relative"
      >
        {/* Elegant light sweep */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            repeatDelay: 3,
            ease: "easeInOut" 
          }}
        />

        {/* Subtle warm glow */}
        <motion.div
          className="absolute inset-0 bg-secondary/15 blur-xl rounded-full"
          animate={{
            opacity: [0.15, 0.3, 0.15],
            scale: [1, 1.08, 1]
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <img
          src="/images/bm-academy-logo-official.png"
          alt="BM Academy by BalaNex"
          className={`${sizeClasses[size]} w-auto object-contain relative z-10`}
        />
      </motion.div>

      {/* Graduation cap float effect */}
      {mounted && (
        <motion.div
          className="absolute -top-4 right-0 pointer-events-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <motion.div
            className="w-3 h-3 bg-accent/60 rounded-full"
            animate={{
              y: [0, -8, 0],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      )}

      {/* Book pages turning effect */}
      {mounted && (
        <motion.div
          className="absolute -bottom-2 left-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-lightAccent/50 rounded-sm"
              initial={{ 
                opacity: 0,
                rotate: 0
              }}
              animate={{
                opacity: [0, 0.8, 0],
                rotate: [0, i % 2 === 0 ? 45 : -45, 0]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut"
              }}
              style={{
                left: `${i * 8}px`
              }}
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default AnimatedBMAcademyLogo;
