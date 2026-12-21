import { motion } from 'framer-motion';

const GlowingBorder = ({ children, className = '', color = 'primary' }) => {
  const colors = {
    primary: 'from-primary via-accent to-secondary',
    accent: 'from-accent via-secondary to-lightAccent',
    secondary: 'from-secondary via-primary to-accent'
  };

  return (
    <div className={`relative group ${className}`}>
      {/* Glowing border effect */}
      <motion.div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${colors[color]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundSize: '200% 200%',
          filter: 'blur(2px)'
        }}
      />
      
      {/* Inner glow */}
      <motion.div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${colors[color]} opacity-0 group-hover:opacity-50 transition-opacity duration-500`}
        style={{
          filter: 'blur(8px)',
          transform: 'scale(0.95)'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

export default GlowingBorder;
