import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/forms/EnquiryForm';
import TiltCard from '../components/common/TiltCard';
import ScrollTriggerSection from '../components/common/ScrollTriggerSection';
import AnimatedBackground from '../components/common/AnimatedBackground';


const Contact = () => {
  return (
    <AnimatedBackground backgroundType="contact">
      <div className="min-h-screen">
      <Helmet>
        <title>Contact BalaNex | Digital Marketing & SEO Enquiries</title>
        <meta name="description" content="Contact BalaNex to discuss SEO, digital marketing, website optimization, social media marketing, content strategy, and your business growth goals." />
        <meta name="keywords" content="Contact Digital Marketing Consultant, SEO consultation, digital marketing services, website optimization, social media marketing" />
      </Helmet>
      <Header />
      <CinematicHero
        title="Contact BalaNex"
        subtitle="Contact Us"
        description="Contact BalaNex to discuss SEO, digital marketing, website optimization, social media marketing, content strategy, and your business growth goals."
        heroImage="/images/whatsapp-contact.jpeg"
        heroLayout="side"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="Let's Connect and Grow Your Digital Presence"
            title="Contact Us"
          />
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Looking to improve your website's search visibility, build a stronger social media presence, or develop a digital marketing strategy for your business?
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              At BalaNex, we believe every successful digital project begins with understanding your goals. Whether you need SEO support, website content optimization, social media marketing, or help planning a digital campaign, we are ready to discuss your requirements and explore the right approach.
            </p>
          </div>

          <SectionHeading
            subtitle="Our Services"
            title="How Can We Help You?"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mb-8">
            <TiltCard delay={0} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Search Engine Optimization</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                Improve your website's search visibility through keyword research, on-page SEO, content optimization, and website analysis.
              </p>
            </TiltCard>
            <TiltCard delay={0.1} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Social Media Marketing</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                Build a consistent brand presence through content planning, social media creatives, audience engagement, and digital communication.
              </p>
            </TiltCard>
            <TiltCard delay={0.2} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Website & Content Strategy</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                Create relevant website content, improve page structure, optimize landing pages, and develop a user-friendly online experience.
              </p>
            </TiltCard>
            <TiltCard delay={0.3} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Digital Marketing Strategy</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                Identify marketing opportunities, understand your audience, plan campaigns, and select suitable channels for your business objectives.
              </p>
            </TiltCard>
          </div>

          <SectionHeading
            subtitle="Get In Touch"
            title="Tell Us About Your Project"
          />
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Have a project idea, business requirement, or digital marketing challenge? Share the details using our contact form. Providing information about your business, goals, and services required will help us understand your needs better.
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile">
              Contact Form Fields: Full Name, Email Address, Phone Number, Business Name, Service Required, Project Details
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-lightBg rounded-xl card-padding">
                <h4 className="font-semibold text-midnight mb-4 text-body md:text-body text-body-mobile">Contact Information</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="text-accent mt-1" size={20} />
                    <div>
                      <p className="font-medium text-midnight">Email</p>
                      <a href="mailto:balanextechnologies@gmail.com" className="text-gray-600 hover:text-accent transition-colors">balanextechnologies@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="text-accent mt-1" size={20} />
                    <div>
                      <p className="font-medium text-midnight">Phone</p>
                      <a href="tel:+919876543210" className="text-gray-600 hover:text-accent transition-colors">+91 98765 43210</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="text-accent mt-1" size={20} />
                    <div>
                      <p className="font-medium text-midnight">Location</p>
                      <p className="text-gray-600">India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Contact Image */}
              <motion.div
                className="rounded-xl overflow-hidden shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <img
                  src="/images/whatsapp-contact.jpeg"
                  alt="WhatsApp Contact"
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </div>

            <EnquiryForm title="Send Your Enquiry" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-midnight">
        <div className="container-custom text-center">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Start a Conversation
          </motion.h2>
          <motion.p
            className="text-body md:text-body text-body-mobile text-small-desc text-gray-200 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Whether you're a startup, small business, personal brand, or established organization, let's discuss how digital marketing can support your goals.
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-small-desc text-gray-200 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Get in touch to explore opportunities in SEO, social media marketing, content strategy, and website optimization.
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-small-desc text-gray-200 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Let's turn your ideas into a clear digital marketing plan.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/contact">
              <button className="bg-gradient-to-r from-secondary via-accent to-lightAccent text-white px-8 py-4 rounded-lg font-medium hover:shadow-lg hover:shadow-accent/30 hover:scale-105 transition-all">
                Contact Us Today
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      </div>
    </AnimatedBackground>
  );
};

export default Contact;
