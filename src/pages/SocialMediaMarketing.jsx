import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, Users, CheckCircle, ArrowRight, TrendingUp, Camera, BarChart3, GraduationCap, Palette, Video, Layers, Smartphone, Share2 } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/forms/EnquiryForm';
import FAQAccordion from '../components/common/FAQAccordion';
import MagneticButton from '../components/common/MagneticButton';
import TiltCard from '../components/common/TiltCard';
import Button from '../components/common/Button';
import { useRef } from 'react';


const SocialMediaMarketing = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const services = [
    { title: 'Instagram Marketing', desc: 'We help create Instagram content such as posts, reels, stories, promotional creatives and informative captions. We also support profile presentation and content planning.' },
    { title: 'Facebook Marketing', desc: 'We help manage business page content, plan promotional posts and develop campaigns according to your marketing objectives.' },
    { title: 'Social Media Account Management', desc: 'We help businesses organise their profiles, prepare content and maintain consistent communication based on the agreed service package.' },
    { title: 'Creative Post Design', desc: 'We create promotional posters, product creatives, festival designs, service highlights and informative graphics that follow your brand identity.' },
    { title: 'Reels and Short-Form Video Content', desc: 'We help develop reel ideas, hooks, scripts and creative directions that suit your audience and platform.' },
    { title: 'Meta Ads Management', desc: 'We help plan and manage Facebook and Instagram advertising campaigns based on your budget, audience and objectives, including audience selection, creative planning, campaign setup, monitoring and optimisation.' },
    { title: 'Content Calendar and Planning', desc: 'We prepare content calendars to organise topics, formats and publishing schedules, helping your business maintain a more consistent presence.' }
  ];

  const benefits = [
    'Increase brand awareness',
    'Reach audiences relevant to your business',
    'Showcase products and services',
    'Share offers and business updates',
    'Build customer relationships',
    'Encourage enquiries and conversations',
    'Support paid advertising campaigns'
  ];

  const process = [
    { step: '1', title: 'Business Discussion', desc: 'We understand your services, goals and preferred audience.' },
    { step: '2', title: 'Profile Review', desc: 'We check your existing social media profiles and identify improvement opportunities.' },
    { step: '3', title: 'Strategy Development', desc: 'We plan content themes, communication style and suitable platforms.' },
    { step: '4', title: 'Content Creation', desc: 'We prepare creatives, captions, reels ideas and other agreed content.' },
    { step: '5', title: 'Publishing and Campaign Support', desc: 'We support regular posting and advertising activities according to the selected package.' },
    { step: '6', title: 'Performance Review', desc: 'We review available insights, engagement and campaign performance to identify improvements.' }
  ];

  const industries = [
    'Real estate and construction companies',
    'Retail and clothing shops',
    'Restaurants and food businesses',
    'Clinics and healthcare providers',
    'Schools and educational institutions',
    'Manufacturers and service providers',
    'Startups and personal brands'
  ];

  const faqs = [
    {
      question: 'Which social media platforms should my business use?',
      answer: 'It depends on your audience and industry. Instagram and Facebook are useful for many businesses, while LinkedIn or YouTube may be more suitable for certain goals.'
    },
    {
      question: 'How often should I post on social media?',
      answer: 'The right schedule depends on your content resources and audience. Consistency and content quality are more important than posting excessively.'
    },
    {
      question: 'Do you create Instagram reels?',
      answer: 'Yes. We can support reel planning and video content creation based on the selected service.'
    },
    {
      question: 'Can social media marketing generate leads?',
      answer: 'Yes. Organic content and paid campaigns can encourage enquiries, but actual results depend on the offer, audience, creative and follow-up process.'
    },
    {
      question: 'Do you manage Facebook and Instagram ads?',
      answer: 'Yes. We offer Meta Ads support based on your campaign requirements and selected package.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="Social Media Marketing in Kallakurichi"
        subtitle="Make Your Business More Visible on Social Media!"
        description="At BalaNex Technologies, we provide social media marketing services in Kallakurichi to help businesses build their online presence, communicate with customers and promote their products and services."
      />

      {/* SMM Circular Diagram Section */}
      <section ref={sectionRef} className="py-20 relative overflow-hidden">
        <motion.div style={{ y }} className="container-custom">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content - Text */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Social Media Marketing</h2>
                <p className="text-2xl text-yellow-400 mb-8">SMM Hub</p>

                <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto lg:mx-0">
                  Comprehensive social media marketing services to help your business grow online
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                  <Link to="/contact">
                    <MagneticButton className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all">
                      Get Started
                      <ArrowRight className="inline ml-2" size={20} />
                    </MagneticButton>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Content - Circular Diagram with Orbit Animation */}
            <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-20 relative">
              <div className="relative w-[400px] h-[400px]">
                {/* Center - SMM HUB with Icon */}
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400/50 to-yellow-600/50 border-4 border-yellow-400 shadow-2xl flex flex-col items-center justify-center">
                    <GraduationCap className="text-yellow-400" size={28} />
                    <h3 className="text-yellow-400 font-bold text-[10px] text-center mt-1 leading-tight">SMM<br/>HUB</h3>
                  </div>
                </motion.div>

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

                {/* Circular Orbit Path - Dashed Line with Rotation */}
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full border-2 border-dashed border-yellow-400/30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />

                {/* Circular Orbit Items - with Floating Animation */}
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                  {[
                    { icon: Smartphone, label: 'Instagram', sublabel: 'Marketing' },
                    { icon: Share2, label: 'Facebook', sublabel: 'Marketing' },
                    { icon: Camera, label: 'Content', sublabel: 'Creation' },
                    { icon: Palette, label: 'Creative', sublabel: 'Design' },
                    { icon: Video, label: 'Reels', sublabel: 'Video' },
                    { icon: Layers, label: 'Strategy', sublabel: 'Planning' }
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
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      >
                        <div className="text-center">
                          <motion.div
                            className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400/30 to-yellow-600/30 border-3 border-yellow-400 flex items-center justify-center shadow-2xl mx-auto mb-2"
                            whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(250, 204, 21, 0.6)" }}
                            transition={{ duration: 0.3 }}
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                          >
                            <item.icon className="text-yellow-400" size={32} />
                          </motion.div>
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
        </motion.div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="About SMM"
            title="What is Social Media Marketing?"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-200 leading-relaxed mb-6">
                Today, customers often visit social media before deciding whether to contact a business. They look at photos, videos, customer feedback, offers and the way a company communicates online. This makes social media an important part of business marketing.
              </p>
              <p className="text-gray-200 leading-relaxed">
                Whether you are a small shop owner, startup, service provider or established company, we help you use social media with a clear plan instead of posting randomly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="Why Social Media"
            title="Why Does Your Business Need Social Media Marketing?"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                className="flex items-start bg-black/60 backdrop-blur-sm rounded-xl p-4 shadow-md"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CheckCircle className="text-primary mr-3 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-200">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Services"
            title="Our Social Media Marketing Services"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {services.map((service, index) => (
              <TiltCard
                key={service.title}
                delay={index * 0.1}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-purple-500/30"
              >
                <MessageSquare className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-200 text-sm">{service.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Process"
            title="Our Social Media Marketing Process"
          />
          <div className="max-w-4xl mx-auto mt-12 space-y-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-500/30"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-200 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="Industries"
            title="Which Businesses Can Benefit?"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
            {industries.map((industry, index) => (
              <TiltCard
                key={industry}
                delay={index * 0.1}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-4 shadow-md border border-purple-500/30"
              >
                <CheckCircle className="text-primary mb-3" size={24} />
                <h3 className="font-semibold text-white">{industry}</h3>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom text-center">
          <SectionHeading
            subtitle="Get Started"
            title="Let's Make Your Social Media Work for Your Business!"
          />
          <motion.p
            className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Your customers are spending time online. Give them a reason to discover your business, follow your updates and connect with you.
          </motion.p>
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/contact">
              <Button size="lg">Contact BalaNex Technologies</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="FAQ"
            title="Frequently Asked Questions"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading
                subtitle="Enquiry"
                title="Ready to Discuss Your Social Media Strategy?"
              />
              <motion.p
                className="text-gray-200 mt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Contact BalaNex Technologies for social media marketing services in Kallakurichi.
              </motion.p>
              <div className="mt-8">
                <Link to="/contact" className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all">
                  Contact Us <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
            <EnquiryForm title="Social Media Enquiry" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SocialMediaMarketing;
