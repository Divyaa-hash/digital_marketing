import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const ScrollingBackground = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Parallax effect - background moves at different speed than content
  const y = useTransform(scrollY, [0, 2000], [0, 500]);
  const scale = useTransform(scrollY, [0, 2000], [1, 1.15]);
  const opacity = useTransform(scrollY, [0, 1000], [1, 0.9]);

  // 3D rotation based on scroll
  const rotateX = useTransform(scrollY, [0, 1000], [0, 5]);
  const rotateY = useTransform(scrollY, [0, 1000], [0, -5]);

  // Smooth mouse tracking for 3D perspective
  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setMousePosition({ x, y });
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      ref={ref}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ y, scale, opacity }}
      animate={{
        rotateX: mousePosition.y * 0.5,
        rotateY: mousePosition.x * 0.5,
      }}
      transition={{ type: "spring", stiffness: 100, damping: 30 }}
    >
      {/* Layer 1 - Deep background with slow movement */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/global-background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(0px)'
        }}
        animate={{
          backgroundPosition: ['0% 0%', '50% 30%', '100% 0%', '50% -30%', '0% 0%'],
          scale: [1, 1.01, 1]
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Layer 2 - Secondary background with faster movement */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/images/global-background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px)'
        }}
        animate={{
          backgroundPosition: ['100% 100%', '0% 50%', '100% 0%', '0% 50%', '100% 100%'],
          scale: [1.05, 1.08, 1.05]
        }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      />

      {/* Layer 3 - Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large circle */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-500/8 blur-3xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Medium circle */}
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-indigo-500/8 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 40, 0],
            scale: [1, 1.15, 1],
            opacity: [0.12, 0.22, 0.12]
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 8
          }}
        />

        {/* Small circle */}
        <motion.div
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-purple-400/8 blur-2xl"
          animate={{
            x: [0, 40, 0],
            y: [0, -25, 0],
            scale: [1, 1.2, 1],
            opacity: [0.08, 0.18, 0.08]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5
          }}
        />

        {/* Additional floating orbs */}
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-32 h-32 rounded-full bg-indigo-400/10 blur-2xl"
          animate={{
            x: [0, -25, 0],
            y: [0, 20, 0],
            scale: [1, 1.25, 1],
            opacity: [0.08, 0.15, 0.08]
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 10
          }}
        />
      </div>

      {/* Layer 4 - Dynamic gradient overlay with animation */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 30%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.12) 0%, transparent 50%), radial-gradient(circle at 30% 80%, rgba(99, 102, 241, 0.12) 0%, transparent 50%)',
            'radial-gradient(circle at 70% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 40% 60%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)'
          ]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Layer 5 - Moving light rays */}
      <motion.div
        className="absolute inset-0 opacity-12"
        style={{
          background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(139, 92, 246, 0.2) 60deg, transparent 120deg, rgba(99, 102, 241, 0.2) 180deg, transparent 240deg, rgba(139, 92, 246, 0.2) 300deg, transparent 360deg)'
        }}
        animate={{
          rotate: [0, 360]
        }}
        transition={{
          duration: 90,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/50" />

      {/* Additional vignette for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/60" />

      {/* 3D depth effect overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.3) 100%)'
        }}
        animate={{
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  );
};

export default ScrollingBackground;
