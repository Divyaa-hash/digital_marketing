import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, BarChart3, Zap, Target, Globe, Sparkles, Briefcase, GraduationCap, PhoneCall, MessageSquare, Calendar, Mail, MapPin as Pin, Send as SendIcon, Headphones } from 'lucide-react';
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

          {/* Right Content - LET'S CONNECT */}
          <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative">
            <div className="w-full max-w-md">
              {/* Center Circle */}
              <div className="flex justify-center mb-8">
                <div className="w-32 h-32 rounded-full border-4 border-yellow-400 flex flex-col items-center justify-center shadow-2xl bg-yellow-400/10">
                  <Headphones className="text-yellow-400 mb-1" size={40} />
                  <h3 className="text-yellow-400 font-bold text-sm">CONTACT</h3>
                  <p className="text-yellow-400 text-[10px]">LET'S TALK</p>
                </div>
              </div>

              {/* Contact Options - Two Columns */}
              <div className="grid grid-cols-2 gap-4">
                {/* Left Column */}
                <div className="space-y-4">
                  {[
                    { icon: PhoneCall, label: 'Call Us' },
                    { icon: MessageSquare, label: 'WhatsApp' },
                    { icon: Calendar, label: 'Book a Meeting' }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/30"
                    >
                      <div className="w-12 h-12 rounded-full border-2 border-yellow-400 flex items-center justify-center bg-yellow-400/10 flex-shrink-0">
                        <item.icon className="text-yellow-400" size={24} />
                      </div>
                      <h3 className="text-white font-bold text-sm">{item.label}</h3>
                    </div>
                  ))}
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: 'Email Us' },
                    { icon: Pin, label: 'Our Location' },
                    { icon: SendIcon, label: 'Get in Touch' }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/30"
                    >
                      <div className="w-12 h-12 rounded-full border-2 border-yellow-400 flex items-center justify-center bg-yellow-400/10 flex-shrink-0">
                        <item.icon className="text-yellow-400" size={24} />
                      </div>
                      <h3 className="text-white font-bold text-sm">{item.label}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumHero;
