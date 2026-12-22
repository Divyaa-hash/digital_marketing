import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, BarChart3, Zap, Target, Globe, Sparkles, Briefcase, GraduationCap } from 'lucide-react';
import MagneticButton from './MagneticButton';

const PremiumHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20"
        style={{
          backgroundSize: '400% 400%'
        }}
      />
      
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Floating elements */}
      <div
        className="absolute top-20 left-10 text-primary/20"
      >
        <Globe size={80} />
      </div>

      <div
        className="absolute top-40 right-20 text-accent/20"
      >
        <TrendingUp size={60} />
      </div>

      <div
        className="absolute bottom-40 left-20 text-secondary/20"
      >
        <BarChart3 size={70} />
      </div>

      <div
        className="absolute bottom-20 right-10 text-lightAccent/20"
      >
        <Users size={65} />
      </div>

      {/* Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/30"
          style={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: 0
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 px-4 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content - Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Company Name */}
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-4"
            >
              BalaNex Technologies
            </h2>

            <h1
              className="text-5xl md:text-7xl font-bold text-white mb-6"
            >
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                INNOVATE • AUTOMATE • ELEVATE
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto lg:mx-0"
            >
              Building Digital Solutions. Empowering Future Careers.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <Link to="/contact">
                <MagneticButton className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all">
                  Get Started
                  <ArrowRight className="inline ml-2" size={20} />
                </MagneticButton>
              </Link>
              <Link to="/academy">
                <MagneticButton className="border-2 border-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary hover:text-white transition-all">
                  Explore Academy
                </MagneticButton>
              </Link>
            </div>
          </div>

          {/* Right Content - Circular Diagram */}
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative">
            <div className="relative w-[400px] h-[400px]">
              {/* Center - DIGITAL GROWTH HUB with Icon */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <div
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400/50 to-yellow-600/50 border-4 border-yellow-400 shadow-2xl flex flex-col items-center justify-center"
                >
                  <GraduationCap className="text-yellow-400" size={28} />
                  <h3 className="text-yellow-400 font-bold text-[10px] text-center mt-1 leading-tight">DIGITAL<br/>GROWTH HUB</h3>
                </div>
              </div>

              {/* Rotating Container */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px]"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                {/* Connection Lines */}
                {[...Array(6)].map((_, i) => {
                  const angle = (i * 60) * (Math.PI / 180);
                  const radius = 160;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;

                  return (
                    <div
                      key={i}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        width: '2px',
                        height: `${radius}px`,
                        background: 'linear-gradient(to bottom, transparent, rgba(250, 204, 21, 0.5), transparent)',
                        transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-${radius / 2}px)`,
                        transformOrigin: 'center'
                      }}
                    >
                      {/* Dots on the line */}
                      {[...Array(3)].map((_, dotIndex) => (
                        <div
                          key={dotIndex}
                          className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-yellow-400"
                          style={{
                            top: `${25 + dotIndex * 25}%`,
                            boxShadow: '0 0 8px rgba(250, 204, 21, 0.8)'
                          }}
                        />
                      ))}
                    </div>
                  );
                })}

                {/* Circular Orbit Path - Dashed Line */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full border-2 border-dashed border-yellow-400/30"
                />

                {/* Circular Orbit Items */}
                {[
                  { icon: Users, label: 'Who We Are', sublabel: 'About Us' },
                  { icon: Target, label: 'Our Mission', sublabel: 'Purpose' },
                  { icon: Sparkles, label: 'Our Vision', sublabel: 'Future' },
                  { icon: TrendingUp, label: 'Brand Awareness', sublabel: 'Marketing' },
                  { icon: BarChart3, label: 'Audience Growth', sublabel: 'Expansion' },
                  { icon: Zap, label: 'Keyword Research', sublabel: 'SEO' }
                ].map((item, index) => {
                  const angle = (index * 60) * (Math.PI / 180);
                  const radius = 160;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;

                  return (
                    <motion.div
                      key={item.label}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`
                      }}
                      animate={{ rotate: -360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    >
                      <div
                        className="text-center"
                      >
                        <div
                          className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400/30 to-yellow-600/30 border-3 border-yellow-400 flex items-center justify-center shadow-2xl mx-auto mb-2"
                        >
                          <item.icon className="text-yellow-400" size={32} />
                        </div>
                        <h3 className="text-yellow-400 font-bold text-xs mb-1">{item.label}</h3>
                        <p className="text-gray-300 text-[10px]">{item.sublabel}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumHero;
