import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const MaskReveal = ({
  children,
  delay = 0,
  duration = 1,
  direction = 'up', // 'up', 'down', 'left', 'right', 'center'
  className = '',
  once = true,
}) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const getClipPath = () => {
    switch (direction) {
      case 'up':
        return 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)';
      case 'down':
        return 'polygon(0 0, 100% 0, 100% 0, 0 0)';
      case 'left':
        return 'polygon(0 0, 0 0, 0 100%, 0 100%)';
      case 'right':
        return 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)';
      case 'center':
        return 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)';
      default:
        return 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)';
    }
  };

  const getFinalClipPath = () => {
    return 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: getClipPath() }}
      whileInView={{ clipPath: getFinalClipPath() }}
      viewport={{ once, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
};

export default MaskReveal;
