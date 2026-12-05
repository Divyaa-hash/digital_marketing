import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, description, className = '' }) => {
  const titleWords = title.split(' ');

  return (
    <motion.div
      className={`text-center mb-12 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Decorative Line */}
      <motion.div
        className="w-20 h-1 bg-gradient-to-r from-accent to-secondary mx-auto mb-4"
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 80, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
      />

      {subtitle && (
        <motion.p
          className="text-accent font-semibold text-label uppercase tracking-wider mb-2"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
        >
          {subtitle}
        </motion.p>
      )}
      
      {/* Word-by-word title reveal */}
      <motion.h2
        className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight mb-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.3 }}
      >
        {titleWords.map((word, index) => (
          <motion.span
            key={index}
            className="inline-block mr-2"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + index * 0.08, duration: 0.4, ease: "easeOut" }}
          >
            {word}
          </motion.span>
        ))}
      </motion.h2>
      
      {description && (
        <motion.p
          className="text-body md:text-body text-body-mobile text-small-desc text-gray-600 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
