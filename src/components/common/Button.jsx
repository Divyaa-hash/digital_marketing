import { motion } from 'framer-motion';
import { forwardRef } from 'react';

const Button = forwardRef(({ children, variant = 'primary', size = 'md', className = '', ...props }, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 relative overflow-hidden';

  const variants = {
    primary: 'bg-gradient-to-r from-primary via-secondary to-accent text-white hover:shadow-xl hover:shadow-purple-500/40 focus:ring-2 focus:ring-primary focus:ring-offset-2',
    secondary: 'bg-white/10 text-primary border-2 border-primary hover:bg-primary/20 hover:text-white focus:ring-2 focus:ring-primary focus:ring-offset-2',
    outline: 'bg-transparent border-2 border-secondary text-secondary hover:bg-secondary/20 hover:text-white focus:ring-2 focus:ring-secondary focus:ring-offset-2',
    text: 'text-secondary hover:text-primary focus:ring-2 focus:ring-secondary focus:ring-offset-2'
  };

  const sizes = {
    sm: 'px-4 py-2 text-label',
    md: 'px-6 py-3 text-button',
    lg: 'px-8 py-4 text-button'
  };

  return (
    <motion.button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.03, y: -3, boxShadow: "0 10px 25px -5px rgba(107, 33, 168, 0.4)" }}
      whileTap={{ scale: 0.97, y: 0 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      {...props}
    >
      <motion.span
        className="relative z-10 flex items-center gap-2"
        whileHover={{ x: 3 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        {children}
      </motion.span>
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0"
          whileHover={{ opacity: 0.4 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;
