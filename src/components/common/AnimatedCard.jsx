import { motion } from 'framer-motion';

const AnimatedCard = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up': return { y: 50, opacity: 0 };
      case 'down': return { y: -50, opacity: 0 };
      case 'left': return { x: 50, opacity: 0 };
      case 'right': return { x: -50, opacity: 0 };
      case 'scale': return { scale: 0.9, opacity: 0 };
      default: return { y: 30, opacity: 0 };
    }
  };

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 ${className}`}
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
