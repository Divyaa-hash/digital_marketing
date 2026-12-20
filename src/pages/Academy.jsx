import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import TiltCard from '../components/common/TiltCard';
import ScrollTriggerSection from '../components/common/ScrollTriggerSection';
import AnimatedBackground from '../components/common/AnimatedBackground';

import { courses } from '../data/courses';

const Academy = () => {
  const learningJourney = ['Learn', 'Practice', 'Build', 'Gain Experience', 'Grow'];

  const features = [
    { icon: BookOpen, title: 'Practical Learning', desc: 'Hands-on training with real-world projects and case studies.' },
    { icon: Users, title: 'Expert Guidance', desc: 'Learn from experienced instructors with industry knowledge.' },
    { icon: Briefcase, title: 'Career Support', desc: 'Guidance on building portfolios and finding opportunities.' },
    { icon: CheckCircle, title: 'Industry Relevant', desc: 'Curriculum updated to match current industry requirements.' }
  ];

  return (
    <AnimatedBackground backgroundType="academy">
      <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="Learn • Build • Grow"
        subtitle="BM Academy by BalaNex"
        subtitleClassName="text-2xl md:text-3xl font-bold tracking-widest"
        description="Practical training in Digital Marketing and SAP that prepares you for real-world challenges. Develop skills through hands-on projects, expert guidance, and industry-relevant curriculum."
        heroImage="/images/bm-academy-logo.jpg"
        heroLayout="side"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="About BM Academy"
            title="Practical Learning for Real Careers"
            description="BM Academy is the learning and career development division of BalaNex. We help students, freshers, job seekers and aspiring professionals develop skills that are useful in today's workplace through practical knowledge, hands-on projects and career guidance."
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.div
              className="flex flex-col items-center text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="/images/bm-academy-logo-official.png"
                alt="BM Academy Logo"
                loading="lazy"
                className="h-24 w-auto mb-6"
              />
            </motion.div>
            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
                At BM Academy, we believe learning becomes more valuable when people get the chance to practise what they learn. That's why our focus goes beyond theory, with an emphasis on practical knowledge, hands-on projects and career guidance.
              </p>
              <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
                Our training programs are designed to help you develop skills that employers need today. Whether you're looking to start a career in digital marketing, specialize in SAP, or enhance your existing skills, we provide the training and support you need to succeed.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Learning Journey */}
      <section className="section-padding bg-gradient-to-br from-secondary via-midnight to-secondary">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <SectionHeading
              subtitle="Your Path to Success"
              title="Learning Journey"
              description="Follow the path from learning to gaining real experience and growing your career."
              className="text-white"
            />
          </ScrollTriggerSection>
          
          <div className="mt-12 relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-accent via-secondary to-accent"></div>
            <div className="space-y-8">
              {learningJourney.map((step, index) => (
                <ScrollTriggerSection key={step} direction="up" delay={0.3 + index * 0.1}>
                  <div className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className="flex-1 w-full">
                      <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'} border border-white/20`}>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-lightAccent flex items-center justify-center text-white font-bold text-xl shrink-0">
                            {index + 1}
                          </div>
                          <h3 className="text-2xl font-bold text-white">{step}</h3>
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:flex w-12 h-12 rounded-full bg-accent items-center justify-center z-10 shrink-0">
                      <ArrowRight className="text-white" size={24} />
                    </div>
                    <div className="flex-1"></div>
                  </div>
                </ScrollTriggerSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <SectionHeading
            subtitle="Who Can Join"
            title="Training Programs for Everyone"
            description="Our courses are designed for learners from different educational and professional backgrounds."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-6xl mx-auto mt-8">
            {[
              { icon: '🎓', title: 'College Students', desc: 'Develop practical skills alongside your academic studies to strengthen your resume.' },
              { icon: '📚', title: 'Fresh Graduates', desc: 'Explore career opportunities in digital marketing and SAP with industry-ready training.' },
              { icon: '💼', title: 'Job Seekers', desc: 'Build skills that can support your job search and help you stand out to employers.' },
              { icon: '👔', title: 'Working Professionals', desc: 'Learn new tools and expand your existing skills to advance your career.' },
              { icon: '🏪', title: 'Business Owners', desc: 'Understand how to promote your products and services online effectively.' },
              { icon: '💻', title: 'Freelancers', desc: 'Learn different services and client acquisition fundamentals to grow your freelance business.' }
            ].map((item, index) => (
              <TiltCard key={item.title} delay={index * 0.1} className="bg-white rounded-xl card-padding hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <SectionHeading
              subtitle="Our Courses"
              title="Available Training Programs"
            />
          </ScrollTriggerSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-4xl mx-auto mt-8">
            {courses.map((course, index) => (
              <ScrollTriggerSection key={course.id} direction="up" delay={0.3 + index * 0.1}>
                <TiltCard
                  delay={index * 0.1}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className="text-white text-small-desc font-medium bg-accent/90 px-3 py-1 rounded-full">
                        {course.modules.length} Modules
                      </span>
                    </div>
                  </div>
                  <div className="card-padding">
                    <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2 group-hover:text-accent transition-colors">{course.title}</h3>
                    <p className="text-accent font-medium text-small-desc mb-3">{course.tagline}</p>
                    <p className="text-gray-600 text-small-desc mb-4 line-clamp-2">{course.description}</p>
                    <Link to={course.route} className="text-accent font-medium inline-flex items-center group-hover:gap-2 transition-all">
                      View Course <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </TiltCard>
              </ScrollTriggerSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <SectionHeading
              subtitle="Why Choose Us"
              title="Academy Features"
            />
          </ScrollTriggerSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-8">
            {features.map((feature, index) => (
              <ScrollTriggerSection key={feature.title} direction="up" delay={0.3 + index * 0.1}>
                <TiltCard delay={index * 0.1} className="bg-white rounded-xl card-padding hover:shadow-lg transition-all duration-300">
                  <feature.icon className="text-accent mb-4" size={32} />
                  <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-small-desc">{feature.desc}</p>
                </TiltCard>
              </ScrollTriggerSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-midnight via-secondary to-accent">
        <div className="container-custom text-center">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <h2 className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-2xl mx-auto">
              Explore our courses and take the first step towards building practical skills.
            </p>
            <a href="#courses" className="inline-block bg-white text-midnight px-8 py-4 rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all">
              Browse Courses
            </a>
          </ScrollTriggerSection>
        </div>
      </section>

      <Footer />
      </div>
    </AnimatedBackground>
  );
};

export default Academy;
