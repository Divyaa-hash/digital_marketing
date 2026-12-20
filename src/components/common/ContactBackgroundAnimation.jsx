import { motion } from 'framer-motion';

const ContactBackgroundAnimation = () => {
  const nodes = [
    { top: '20%', left: '25%' },
    { top: '35%', left: '60%' },
    { top: '50%', left: '30%' },
    { top: '65%', left: '70%' },
    { top: '80%', left: '40%' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Connected Glowing Nodes */}
      {nodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-500/40"
          style={{
            width: 10,
            height: 10,
            top: node.top,
            left: node.left,
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)',
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4 + i * 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Moving Communication Light Trails */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <linearGradient id="commGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.circle
          r="3"
          fill="url(#commGradient)"
          animate={{
            cx: [25, 60, 30, 70, 40, 25],
            cy: [20, 35, 50, 65, 80, 20],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          r="2"
          fill="url(#commGradient)"
          animate={{
            cx: [30, 70, 40, 25, 60, 30],
            cy: [35, 50, 65, 80, 20, 35],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear', delay: 3 }}
        />
      </svg>

      {/* Subtle Pulsing Connection Points */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-purple-500/20"
          style={{
            width: 20,
            height: 20,
            top: `${15 + i * 13}%`,
            left: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        />
      ))}

      {/* Floating Particles */}
      {[...Array(18)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-violet-400/18"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -85 - Math.random() * 75],
            x: [0, (Math.random() - 0.5) * 45],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 11 + Math.random() * 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Gentle Ambient Glow */}
      <motion.div
        className="absolute top-[25%] left-[35%] w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, 70, 0],
          y: [0, 35, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[20%] right-[30%] w-48 h-48 bg-violet-500/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, -55, 0],
          y: [0, -28, 0],
          opacity: [0.1, 0.15, 0.1] 
        }}
        transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Smooth Floating Motion */}
      <motion.div
        className="absolute top-[40%] left-[20%] w-16 h-16 bg-purple-500/8 rounded-full blur-2xl"
        animate={{ 
          y: [0, -40, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default ContactBackgroundAnimation;
