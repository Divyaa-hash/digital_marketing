import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const AnimatedBalanexLogo = ({ className = "", size = "normal" }) => {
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
      {/* Tech-inspired orbit animation */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: mounted ? 0.3 : 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <motion.div
          className="absolute -top-2 -right-2 w-20 h-20 border-2 border-accent/30 rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: { duration: 8, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        />
        <motion.div
          className="absolute -bottom-2 -left-2 w-16 h-16 border-2 border-lightAccent/20 rounded-full"
          animate={{
            rotate: -360,
            scale: [1, 0.9, 1]
          }}
          transition={{
            rotate: { duration: 6, repeat: Infinity, ease: "linear" },
            scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      </motion.div>

      {/* Main logo with subtle glow and reveal */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.8, 
          delay: 0.2,
          type: "spring",
          stiffness: 200,
          damping: 20
        }}
        whileHover={{ scale: 1.05 }}
        className="relative"
      >
        {/* Gradient light sweep effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            repeatDelay: 2,
            ease: "easeInOut" 
          }}
        />

        {/* Subtle purple glow */}
        <motion.div
          className="absolute inset-0 bg-accent/20 blur-xl rounded-full"
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <img
          src="/images/balanex-logo-official.png"
          alt="BalaNex Technologies"
          className={`${sizeClasses[size]} w-auto object-contain relative z-10`}
        />
      </motion.div>

      {/* Pixel particles tech effect */}
      {mounted && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent/40 rounded-sm"
              initial={{ 
                x: 0, 
                y: 0, 
                opacity: 0 
              }}
              animate={{
                x: [0, (i + 1) * 20, 0],
                y: [0, (i + 1) * -15, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
              style={{
                top: `${20 + i * 15}%`,
                left: `${10 + i * 10}%`
              }}
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default AnimatedBalanexLogo;
