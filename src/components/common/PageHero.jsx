import { motion } from 'framer-motion';

const PageHero = ({ title, subtitle, description, className = '', children }) => {
  const titleWords = title.split(' ');

  return (
    <section className={`relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 ${className}`} style={{
      background: 'linear-gradient(135deg, #2C2C54 0%, #6A0DAD 50%, #8B5CF6 100%)'
    }}>
      {/* Elegant gradient layers */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            background: `
              radial-gradient(ellipse at 30% 20%, rgba(167, 139, 250, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, rgba(138, 92, 246, 0.12) 0%, transparent 50%)
            `,
            backgroundSize: '200% 200%',
          }}
        />
      </motion.div>

      {/* Subtle flowing light accent */}
      <motion.div
        className="absolute top-1/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{
          x: ['-100%', '100%'],
          opacity: [0, 0.5, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container-custom relative">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {children && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          )}
          {subtitle && (
            <motion.p
              className="text-lightAccent font-semibold text-label uppercase tracking-wider mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
            >
              {subtitle}
            </motion.p>
          )}
          
          {/* Word-by-word title reveal */}
          <motion.h1
            className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.3 }}
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mr-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5, ease: "easeOut" }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          
          {description && (
            <motion.p
              className="text-body md:text-body text-body-mobile text-small-desc text-gray-200 leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
            >
              {description}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
