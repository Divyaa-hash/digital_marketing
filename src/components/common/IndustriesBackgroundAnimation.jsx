import { motion } from 'framer-motion';

const IndustriesBackgroundAnimation = () => {
  const industries = [
    { top: '15%', left: '20%', color: '#a855f7' },
    { top: '25%', left: '50%', color: '#7c3aed' },
    { top: '40%', left: '30%', color: '#8b5cf6' },
    { top: '55%', left: '60%', color: '#a855f7' },
    { top: '70%', left: '25%', color: '#7c3aed' },
    { top: '80%', left: '70%', color: '#8b5cf6' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Industry Nodes */}
      {industries.map((industry, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 12,
            height: 12,
            top: industry.top,
            left: industry.left,
            background: industry.color,
            boxShadow: `0 0 20px ${industry.color}40`,
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4 + i * 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        />
      ))}

      {/* Moving Light Paths */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.circle
          r="4"
          fill="url(#pathGradient)"
          animate={{
            cx: [20, 50, 30, 60, 25, 70, 20],
            cy: [15, 25, 40, 55, 70, 80, 15],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Subtle Animated Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        {[...Array(6)].map((_, i) => (
          <motion.line
            key={`h-${i}`}
            x1="0"
            y1={`${15 + i * 14}%`}
            x2="100%"
            y2={`${15 + i * 14}%`}
            stroke="#a855f7"
            strokeWidth="0.5"
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        {[...Array(6)].map((_, i) => (
          <motion.line
            key={`v-${i}`}
            x1={`${15 + i * 14}%`}
            y1="0"
            x2={`${15 + i * 14}%`}
            y2="100%"
            stroke="#a855f7"
            strokeWidth="0.5"
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </svg>

      {/* Floating Particles */}
      {[...Array(16)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-violet-400/15"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -90 - Math.random() * 70],
            x: [0, (Math.random() - 0.5) * 40],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 13 + Math.random() * 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Soft Ambient Glow */}
      <motion.div
        className="absolute top-[20%] left-[35%] w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, 60, 0],
          y: [0, 30, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[25%] right-[30%] w-48 h-48 bg-violet-500/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, -50, 0],
          y: [0, -25, 0],
          opacity: [0.1, 0.15, 0.1] 
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default IndustriesBackgroundAnimation;
