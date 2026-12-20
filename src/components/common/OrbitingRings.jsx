import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const OrbitingRings = ({ children, className = '' }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`relative ${className}`}>
      {/* Outer Ring */}
      <motion.div
        className="absolute inset-0 border-2 border-accent/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Middle Ring */}
      <motion.div
        className="absolute inset-4 border border-secondary/30 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner Ring */}
      <motion.div
        className="absolute inset-8 border border-lightAccent/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Glowing dots on rings */}
      {[0, 90, 180, 270].map((deg, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-accent rounded-full shadow-lg shadow-accent/50"
          style={{
            top: '50%',
            left: '50%',
            transformOrigin: '0 0'
          }}
          animate={{
            rotate: deg + 360,
            x: -4,
            y: -4
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {children}
    </div>
  );
};

export default OrbitingRings;
