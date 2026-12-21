import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, BookOpen, Users, Award, Target } from 'lucide-react';
import MagneticButton from './MagneticButton';

const AcademyHero = () => {
  const academyIcons = [GraduationCap, BookOpen, Users, Award, Target];

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-lightAccent/20 via-primary/10 to-accent/20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundSize: '400% 400%'
        }}
      />
      
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Floating academy icons */}
      {academyIcons.map((Icon, index) => (
        <motion.div
          key={index}
          className="absolute text-lightAccent/20"
          animate={{
            y: [0, -35, 0],
            rotate: [0, 360, 0]
          }}
          transition={{
            duration: 7 + index,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.4
          }}
          style={{
            left: `${15 + (index * 15)}%`,
            top: `${20 + (index % 2) * 30}%`
          }}
        >
          <Icon size={55 + Math.random() * 20} />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-lightAccent via-primary to-accent bg-clip-text text-transparent">
              BM Academy
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Learn • Build • Grow - Practical Training for Digital Marketing & SAP
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <Link to="/contact">
              <MagneticButton className="bg-gradient-to-r from-lightAccent via-primary to-accent text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all">
                Start Learning
                <ArrowRight className="inline ml-2" size={20} />
              </MagneticButton>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AcademyHero;
