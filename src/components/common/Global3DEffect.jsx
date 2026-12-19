import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const Global3DEffect = ({ children }) => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    setMousePosition({
      x: (e.clientX - centerX) / centerX,
      y: (e.clientY - centerY) / centerY,
    });
  };

  useEffect(() => {
    if (prefersReducedMotion) return;

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  // Enhanced spring-based mouse movement
  const mouseX = useSpring(mousePosition.x, { stiffness: 100, damping: 15 });
  const mouseY = useSpring(mousePosition.y, { stiffness: 100, damping: 15 });

  // Stronger 3D transforms based on mouse position
  const rotateX = useTransform(mouseY, [-1, 1], [8, -8]);
  const rotateY = useTransform(mouseX, [-1, 1], [-8, 8]);

  // Enhanced scroll-based 3D effect
  const scrollRotateX = useTransform(scrollY, [0, 2000], [0, 5]);
  const scrollScale = useTransform(scrollY, [0, 2000], [1, 0.98]);
  const scrollTranslateZ = useTransform(scrollY, [0, 2000], [0, -50]);

  // Dynamic lighting effect
  const lightX = useTransform(mouseX, [-1, 1], [40, 60]);
  const lightY = useTransform(mouseY, [-1, 1], [40, 60]);

  if (prefersReducedMotion) {
    return <div ref={containerRef}>{children}</div>;
  }

  return (
    <motion.div
      ref={containerRef}
      style={{
        perspective: '1500px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Dynamic lighting overlay */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-50"
        style={{
          background: `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(139, 92, 246, 0.03) 0%, transparent 50%)`,
        }}
      />
      
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale: scrollScale,
          translateZ: scrollTranslateZ,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.1s ease-out',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default Global3DEffect;
