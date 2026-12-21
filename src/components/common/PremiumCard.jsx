import { motion } from 'framer-motion';

const PremiumCard = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      className={`relative group cursor-pointer ${className}`}
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.05, 
        rotateX: -5,
        rotateY: 5,
        boxShadow: "0 25px 50px -12px rgba(107, 33, 168, 0.5)"
      }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000
      }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        whileHover={{ opacity: 1 }}
      />
      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
};

export default PremiumCard;
