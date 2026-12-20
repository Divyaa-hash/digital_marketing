import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollTriggerSection = ({ children, className = '', animation = 'fade-up', delay = 0 }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    let animationConfig = {};

    switch (animation) {
      case 'fade-up':
        animationConfig = {
          opacity: 0,
          y: 50,
        };
        break;
      case 'fade-down':
        animationConfig = {
          opacity: 0,
          y: -50,
        };
        break;
      case 'fade-left':
        animationConfig = {
          opacity: 0,
          x: -50,
        };
        break;
      case 'fade-right':
        animationConfig = {
          opacity: 0,
          x: 50,
        };
        break;
      case 'scale-up':
        animationConfig = {
          opacity: 0,
          scale: 0.8,
        };
        break;
      case 'scale-down':
        animationConfig = {
          opacity: 0,
          scale: 1.2,
        };
        break;
      case 'stagger-up':
        animationConfig = {
          opacity: 0,
          y: 30,
        };
        break;
      default:
        animationConfig = {
          opacity: 0,
          y: 50,
        };
    }

    gsap.fromTo(
      element,
      animationConfig,
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: 1,
        delay: delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [animation, delay]);

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
};

export default ScrollTriggerSection;
