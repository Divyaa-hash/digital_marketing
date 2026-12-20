import { motion } from 'framer-motion';

const CaseStudiesBackgroundAnimation = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated Graph Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-15">
        <defs>
          <linearGradient id="graphGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 0 300 Q 200 250 400 280 T 800 200 T 1200 220 T 1600 150"
          stroke="url(#graphGradient)"
          strokeWidth="3"
          fill="none"
          animate={{ 
            d: [
              'M 0 300 Q 200 250 400 280 T 800 200 T 1200 220 T 1600 150',
              'M 0 280 Q 200 300 400 250 T 800 220 T 1200 180 T 1600 170',
              'M 0 300 Q 200 250 400 280 T 800 200 T 1200 220 T 1600 150'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 0 400 Q 250 350 500 380 T 900 320 T 1300 350 T 1600 280"
          stroke="url(#graphGradient)"
          strokeWidth="2"
          fill="none"
          animate={{ 
            d: [
              'M 0 400 Q 250 350 500 380 T 900 320 T 1300 350 T 1600 280',
              'M 0 380 Q 250 400 500 350 T 900 350 T 1300 320 T 1600 300',
              'M 0 400 Q 250 350 500 380 T 900 320 T 1300 350 T 1600 280'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Data Particles */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-500/25"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -60 - Math.random() * 60],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Progress Indicators */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border-2 border-purple-500/30"
          style={{
            width: 80,
            height: 80,
            top: `${25 + i * 20}%`,
            right: `${10 + i * 5}%`,
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Moving Chart Highlights */}
      <motion.div
        className="absolute top-[30%] left-[30%] w-1 h-32 bg-gradient-to-b from-purple-500/50 to-transparent rounded-full"
        animate={{ 
          y: [0, 100],
          opacity: [0.5, 0]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute top-[50%] right-[35%] w-1 h-40 bg-gradient-to-b from-violet-500/50 to-transparent rounded-full"
        animate={{ 
          y: [0, 120],
          opacity: [0.5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeOut', delay: 1.5 }}
      />

      {/* Light Pulses */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-500/20"
          style={{
            width: 20,
            height: 20,
            top: `${20 + i * 20}%`,
            left: `${15 + i * 10}%`,
          }}
          animate={{
            scale: [1, 2, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeOut',
            delay: i * 1,
          }}
        />
      ))}

      {/* Ambient Glow */}
      <motion.div
        className="absolute top-[35%] left-[45%] w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default CaseStudiesBackgroundAnimation;
