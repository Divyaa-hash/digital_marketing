import { motion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

// Reusable animation variants for different section types
export const sectionVariants = {
  // Smooth fade up with stagger
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  },
  
  // Staggered card entrance
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  },
  
  cardItem: {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  },
  
  // Text reveal with clipping
  textReveal: {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  },
  
  // Word-by-word reveal
  wordReveal: {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  },
  
  // Scale from center
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  },
  
  // Slide from left
  slideLeft: {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  },
  
  // Slide from right
  slideRight: {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }
};

// Animated section wrapper with viewport detection
export const AnimatedSection = ({ 
  children, 
  className = "", 
  variant = "fadeUp",
  delay = 0 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const currentVariant = typeof variant === 'string' ? sectionVariants[variant] : variant;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={currentVariant}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
};

// Animated text component with word-by-word reveal
export const AnimatedText = ({ 
  text, 
  className = "", 
  delay = 0,
  tag = "p" 
}) => {
  const words = text.split(' ');
  const Tag = tag;

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-1"
          variants={sectionVariants.wordReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: delay + index * 0.05 }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
};

// Animated heading component
export const AnimatedHeading = ({ 
  children, 
  className = "", 
  level = "h2",
  delay = 0 
}) => {
  const Heading = level;
  const text = typeof children === 'string' ? children : '';
  const words = text.split(' ');

  return (
    <Heading className={className}>
      {typeof children === 'string' ? (
        words.map((word, index) => (
          <motion.span
            key={index}
            className="inline-block mr-2"
            variants={sectionVariants.wordReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: delay + index * 0.08 }}
          >
            {word}
          </motion.span>
        ))
      ) : (
        <motion.div
          variants={sectionVariants.textReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay }}
        >
          {children}
        </motion.div>
      )}
    </Heading>
  );
};

// Animated counter for statistics
export const AnimatedCounter = ({ 
  end, 
  duration = 2, 
  className = "",
  suffix = "" 
}) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref} className={className}>
      {count}{suffix}
    </span>
  );
};

// Animated list items
export const AnimatedList = ({ 
  items, 
  className = "",
  itemClassName = "",
  delay = 0 
}) => {
  return (
    <motion.ul
      className={className}
      variants={sectionVariants.staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {items.map((item, index) => (
        <motion.li
          key={index}
          className={itemClassName}
          variants={sectionVariants.cardItem}
          transition={{ delay: delay + index * 0.1 }}
        >
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default AnimatedSection;
