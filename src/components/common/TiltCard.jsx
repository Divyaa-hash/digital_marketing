import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const TiltCard = ({ children, className = '', intensity = 20, delay = 0, selectable = false }) => {
  const ref = useRef(null);
  const [isSelected, setIsSelected] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) / intensity);
      y.set((e.clientY - centerY) / intensity);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleClick = () => {
    if (selectable) {
      setIsSelected(!isSelected);
    }
  };

  const rotateX = useTransform(x, [-1, 1], [-8, 8]);
  const rotateY = useTransform(y, [-1, 1], [8, -8]);

  return (
    <motion.div
      ref={ref}
      className={`relative cursor-pointer ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      style={{
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
      }}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px", amount: 0.3 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      whileHover={{
        scale: 1.02,
        y: -8,
        boxShadow: isHovered || isSelected ? '0 25px 50px rgba(139, 92, 246, 0.4)' : '0 10px 30px rgba(0, 0, 0, 0.1)'
      }}
      animate={{
        background: isSelected
          ? 'linear-gradient(135deg, #6A0DAD 0%, #8B5CF6 50%, #A78BFA 100%)'
          : isHovered
          ? 'linear-gradient(135deg, rgba(107, 33, 168, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%)'
          : '',
        borderColor: isSelected ? '#8B5CF6' : isHovered ? '#8B5CF6' : 'transparent',
        borderWidth: isSelected || isHovered ? '2px' : '0px',
        borderStyle: 'solid'
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut"
      }}
    >
      {/* Purple glow effect */}
      {(isHovered || isSelected) && (
        <motion.div
          className="absolute inset-0 rounded-inherit pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          style={{
            background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, 0.15) 0%, transparent 70%)'
          }}
        />
      )}

      {/* Animated gradient sweep */}
      {(isHovered || isSelected) && (
        <motion.div
          className="absolute inset-0 rounded-inherit pointer-events-none overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      )}

      {/* Content wrapper for color transitions */}
      <motion.div
        className="relative z-10 h-full"
        animate={{
          color: isSelected ? '#ffffff' : 'inherit'
        }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default TiltCard;
