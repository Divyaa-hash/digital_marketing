import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, Search, TrendingUp, Target } from 'lucide-react';

const FloatingIcons = ({ className = '' }) => {
  const icons = [
    { icon: MessageSquare, delay: 0, x: -20, y: -30 },
    { icon: MessageSquare, delay: 0.5, x: 20, y: -20 },
    { icon: Search, delay: 1, x: -30, y: 20 },
    { icon: TrendingUp, delay: 1.5, x: 30, y: 30 },
    { icon: Mail, delay: 2, x: -10, y: 40 },
    { icon: Target, delay: 2.5, x: 10, y: -40 },
  ];

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `calc(50% + ${item.x}px)`,
            top: `calc(50% + ${item.y}px)`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0.8],
            scale: [0, 1, 1],
            y: [0, -10, 0],
          }}
          transition={{
            delay: item.delay,
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeInOut"
          }}
        >
          <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
            <item.icon className="text-accent" size={20} />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;
