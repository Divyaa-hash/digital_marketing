import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, Briefcase, ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AcademyHero from '../components/common/AcademyHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';
import { courses } from '../data/courses';

const Academy = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <AcademyHero />

      {/* Academy Section */}
      <section className="section-padding bg-black/20 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="BM Academy"
            title="Learn • Build • Grow"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-2xl font-bold text-white text-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Practical Training for Digital Marketing & SAP
            </motion.p>
            <motion.p
              className="text-lg text-gray-200 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Practical training in Digital Marketing and SAP that prepares you for real-world challenges. Develop skills through hands-on projects, expert guidance, and industry-relevant curriculum.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="section-padding bg-black/20 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Courses"
            title="Premium Training Programs"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {courses.map((course, index) => (
              <PremiumCard key={course.id} delay={index * 0.1} className="bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-purple-100">
                <div className="p-8">
                  <motion.div
                    className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <GraduationCap className="text-white" size={32} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-primary font-semibold mb-3">{course.tagline}</p>
                  <p className="text-gray-700 mb-6">{course.description}</p>
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-3">Course Modules:</h4>
                    <ul className="space-y-2">
                      {course.modules.slice(0, 5).map((module, idx) => (
                        <li key={idx} className="text-gray-700 flex items-start gap-2">
                          <ArrowRight size={16} className="text-primary mt-1 flex-shrink-0" />
                          {module}
                        </li>
                      ))}
                      {course.modules.length > 5 && (
                        <li className="text-gray-600 italic">+ {course.modules.length - 5} more modules</li>
                      )}
                    </ul>
                  </div>
                  <Link to={course.route} className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
                    View Course Details <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-black/20 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Why Choose Us"
            title="Learning Excellence"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
            <PremiumCard delay={0.2} className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-100">
              <motion.div
                className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <BookOpen className="text-white" size={32} />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Practical Learning</h3>
              <p className="text-gray-700">Hands-on training with real-world projects and case studies.</p>
            </PremiumCard>
            <PremiumCard delay={0.4} className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-100">
              <motion.div
                className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-xl"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Users className="text-white" size={32} />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Guidance</h3>
              <p className="text-gray-700">Learn from experienced instructors with industry knowledge.</p>
            </PremiumCard>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Academy;
