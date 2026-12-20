import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, MonitorPlay, Award } from 'lucide-react';

const AcademyBackgroundAnimation = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Graduation Cap Orbiting */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="text-violet-400/30"
          style={{
            transform: 'translateX(200px)',
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        >
          <GraduationCap size={60} />
        </motion.div>
      </motion.div>

      {/* Floating Education Icons */}
      <motion.div
        className="absolute top-[20%] left-[15%] text-purple-400/30"
        animate={{ 
          y: [0, -25, 0], 
          rotate: [0, 10, 0] 
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BookOpen size={50} />
      </motion.div>

      <motion.div
        className="absolute top-[35%] right-[20%] text-violet-400/30"
        animate={{ 
          y: [0, 30, 0], 
          rotate: [0, -10, 0] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <MonitorPlay size={55} />
      </motion.div>

      <motion.div
        className="absolute bottom-[25%] left-[20%] text-purple-400/25"
        animate={{ 
          y: [0, -20, 0], 
          rotate: [0, 15, 0] 
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Award size={45} />
      </motion.div>

      {/* Glowing Circular Rings */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-purple-500/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-violet-500/25"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      />

      {/* Animated Learning Connection Paths */}
      <svg className="absolute inset-0 w-full h-full opacity-15">
        <defs>
          <linearGradient id="learnGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 150 150 Q 400 200 650 150"
          stroke="url(#learnGradient)"
          strokeWidth="2"
          fill="none"
          animate={{ 
            d: ['M 150 150 Q 400 200 650 150', 'M 150 180 Q 400 230 650 180', 'M 150 150 Q 400 200 650 150']
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 650 650 Q 400 600 150 650"
          stroke="url(#learnGradient)"
          strokeWidth="2"
          fill="none"
          animate={{ 
            d: ['M 650 650 Q 400 600 150 650', 'M 650 620 Q 400 570 150 620', 'M 650 650 Q 400 600 150 650']
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Moving Classroom Light */}
      <motion.div
        className="absolute top-[15%] left-[25%] w-3 h-3 bg-yellow-400/40 rounded-full blur-sm"
        animate={{ 
          x: [0, 200, 0],
          y: [0, 50, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-violet-400/20"
          style={{
            width: Math.random() * 5 + 2,
            height: Math.random() * 5 + 2,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100 - Math.random() * 80],
            x: [0, (Math.random() - 0.5) * 50],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{
            duration: 12 + Math.random() * 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 4,
          }}
        />
      ))}

      {/* Ambient Glow */}
      <motion.div
        className="absolute top-[25%] left-[40%] w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
        animate={{ opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default AcademyBackgroundAnimation;
