import { motion } from 'framer-motion';

const AboutBackgroundAnimation = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Network Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Horizontal Lines */}
        {[...Array(5)].map((_, i) => (
          <motion.line
            key={`h-${i}`}
            x1="0"
            y1={`${20 + i * 15}%`}
            x2="100%"
            y2={`${20 + i * 15}%`}
            stroke="url(#lineGradient)"
            strokeWidth="1"
            animate={{ x2: [0, 100, 0] }}
            transition={{ duration: 15 + i * 2, repeat: Infinity, ease: 'linear' }}
          />
        ))}
        {/* Vertical Lines */}
        {[...Array(5)].map((_, i) => (
          <motion.line
            key={`v-${i}`}
            x1={`${15 + i * 17.5}%`}
            y1="0"
            x2={`${15 + i * 17.5}%`}
            y2="100%"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            animate={{ y2: [0, 100, 0] }}
            transition={{ duration: 18 + i * 2, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </svg>

      {/* Network Nodes */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-500/30"
          style={{
            width: 8,
            height: 8,
            top: `${10 + (i % 4) * 25}%`,
            left: `${10 + Math.floor(i / 4) * 30}%`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Floating Particles */}
      {[...Array(15)].map((_, i) => (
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
            y: [0, -80 - Math.random() * 80],
            x: [0, (Math.random() - 0.5) * 50],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: 12 + Math.random() * 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 4,
          }}
        />
      ))}

      {/* Ambient Light Movement */}
      <motion.div
        className="absolute top-[10%] left-[30%] w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[15%] right-[20%] w-56 h-56 bg-violet-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, -40, 0],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default AboutBackgroundAnimation;
