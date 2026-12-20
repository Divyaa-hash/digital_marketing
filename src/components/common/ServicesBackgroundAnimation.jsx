import { motion } from 'framer-motion';
import { Search, TrendingUp, Megaphone, BarChart3 } from 'lucide-react';

const ServicesBackgroundAnimation = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating Service Visuals */}
      <motion.div
        className="absolute top-[15%] left-[10%] text-purple-400/30"
        animate={{ 
          y: [0, -30, 0], 
          x: [0, 20, 0],
          rotate: [0, 15, 0] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Search size={50} />
      </motion.div>

      <motion.div
        className="absolute top-[25%] right-[15%] text-violet-400/30"
        animate={{ 
          y: [0, 35, 0], 
          x: [0, -25, 0],
          rotate: [0, -15, 0] 
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <TrendingUp size={55} />
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] left-[15%] text-purple-400/25"
        animate={{ 
          y: [0, -25, 0], 
          x: [0, 15, 0],
          rotate: [0, 20, 0] 
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Megaphone size={45} />
      </motion.div>

      <motion.div
        className="absolute bottom-[30%] right-[10%] text-violet-400/25"
        animate={{ 
          y: [0, 30, 0], 
          x: [0, -20, 0],
          rotate: [0, -20, 0] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BarChart3 size={50} />
      </motion.div>

      {/* Glowing Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-15">
        <defs>
          <linearGradient id="serviceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 100 200 Q 400 100 700 300"
          stroke="url(#serviceGradient)"
          strokeWidth="2"
          fill="none"
          animate={{ 
            d: ['M 100 200 Q 400 100 700 300', 'M 100 250 Q 400 150 700 350', 'M 100 200 Q 400 100 700 300']
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 800 600 Q 500 700 200 500"
          stroke="url(#serviceGradient)"
          strokeWidth="2"
          fill="none"
          animate={{ 
            d: ['M 800 600 Q 500 700 200 500', 'M 800 550 Q 500 650 200 450', 'M 800 600 Q 500 700 200 500']
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Animated Gradient Light Trails */}
      <motion.div
        className="absolute top-[20%] left-[20%] w-2 h-20 bg-gradient-to-b from-purple-500/40 to-transparent rounded-full"
        animate={{ 
          y: [0, 200],
          opacity: [0.4, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute top-[40%] right-[25%] w-2 h-24 bg-gradient-to-b from-violet-500/40 to-transparent rounded-full"
        animate={{ 
          y: [0, 250],
          opacity: [0.4, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeOut', delay: 1 }}
      />

      {/* Floating Particles */}
      {[...Array(18)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-500/20"
          style={{
            width: Math.random() * 5 + 2,
            height: Math.random() * 5 + 2,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -120 - Math.random() * 80],
            x: [0, (Math.random() - 0.5) * 60],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 11 + Math.random() * 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Ambient Glow */}
      <motion.div
        className="absolute top-[30%] left-[40%] w-36 h-36 bg-purple-500/10 rounded-full blur-3xl"
        animate={{ opacity: [0.1, 0.25, 0.1], scale: [1, 1.2, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default ServicesBackgroundAnimation;
