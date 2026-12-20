import { motion } from 'framer-motion';

const BlogBackgroundAnimation = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating Creative Media Panels */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-lg border border-purple-500/20 bg-purple-500/5"
          style={{
            width: 60 + Math.random() * 40,
            height: 40 + Math.random() * 30,
            top: `${15 + i * 20}%`,
            left: `${10 + (i % 2) * 35}%`,
          }}
          animate={{
            y: [0, -30 - Math.random() * 20, 0],
            rotate: [0, (Math.random() - 0.5) * 10, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Moving Image Highlights */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-purple-500/30 to-violet-500/30 blur-md"
          style={{
            width: 100,
            height: 100,
            top: `${25 + i * 25}%`,
            right: `${15 + i * 10}%`,
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Small Glowing Particles */}
      {[...Array(22)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-400/20"
          style={{
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -70 - Math.random() * 60],
            x: [0, (Math.random() - 0.5) * 40],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 10 + Math.random() * 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Smooth Background Transitions */}
      <motion.div
        className="absolute top-[20%] left-[30%] w-36 h-36 bg-purple-500/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, 80, 0],
          y: [0, 40, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[30%] right-[25%] w-44 h-44 bg-violet-500/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, -60, 0],
          y: [0, -30, 0],
          opacity: [0.1, 0.15, 0.1] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Gentle Parallax Movement */}
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #a855f7 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
};

export default BlogBackgroundAnimation;
