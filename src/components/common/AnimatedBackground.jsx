import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import HomeBackgroundAnimation from './HomeBackgroundAnimation';
import AboutBackgroundAnimation from './AboutBackgroundAnimation';
import ServicesBackgroundAnimation from './ServicesBackgroundAnimation';
import IndustriesBackgroundAnimation from './IndustriesBackgroundAnimation';
import CaseStudiesBackgroundAnimation from './CaseStudiesBackgroundAnimation';
import AcademyBackgroundAnimation from './AcademyBackgroundAnimation';
import BlogBackgroundAnimation from './BlogBackgroundAnimation';
import ContactBackgroundAnimation from './ContactBackgroundAnimation';

const AnimatedBackground = ({
  backgroundType = 'default',
  backgroundImage = null,
  children,
  className = ''
}) => {
  const containerRef = useRef(null);

  const getBackgroundStyles = () => {
    const baseStyles = {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      overflow: 'hidden',
    };

    const typeStyles = {
      'home': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0d1b2a 100%)',
      },
      'about': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0a1a2a 100%)',
      },
      'services': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 50%, #0a0a2a 100%)',
      },
      'industries': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0a0a1a 0%, #1a1a2e 50%, #0a1a1a 100%)',
      },
      'case-studies': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0f0a1a 0%, #1a0a2e 50%, #0a0a1a 100%)',
      },
      'academy': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0a0a2a 0%, #1a0a3e 50%, #0a1a2a 100%)',
      },
      'blog': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0a0a1a 0%, #1a1a2e 50%, #0a0a1a 100%)',
      },
      'contact': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0a1a1a 100%)',
      },
      'default': {
        background: backgroundImage 
          ? `url(${backgroundImage}) center/cover no-repeat` 
          : 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0a0a1a 100%)',
      },
    };

    return { ...baseStyles, ...typeStyles[backgroundType] };
  };

  const getAnimationComponent = () => {
    const animations = {
      'home': <HomeBackgroundAnimation />,
      'about': <AboutBackgroundAnimation />,
      'services': <ServicesBackgroundAnimation />,
      'industries': <IndustriesBackgroundAnimation />,
      'case-studies': <CaseStudiesBackgroundAnimation />,
      'academy': <AcademyBackgroundAnimation />,
      'blog': <BlogBackgroundAnimation />,
      'contact': <ContactBackgroundAnimation />,
      'default': null,
    };

    return animations[backgroundType] || animations['default'];
  };

  return (
    <div ref={containerRef} className={className}>
      <div style={getBackgroundStyles()}>
        {/* Dark overlay for text readability */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.6)',
            pointerEvents: 'none',
          }}
        />
        {/* Page-specific animation layer */}
        {getAnimationComponent()}
      </div>
      {children}
    </div>
  );
};

export default AnimatedBackground;
