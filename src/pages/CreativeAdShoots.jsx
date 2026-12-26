import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Camera, Aperture, CheckCircle, ArrowRight, Clock, Users, Sparkles } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/forms/EnquiryForm';
import FAQAccordion from '../components/common/FAQAccordion';
import Button from '../components/common/Button';
import TiltCard from '../components/common/TiltCard';


const CreativeAdShoots = () => {
  const services = [
    { title: 'Product Photography', desc: 'Professional product photography showcasing your products in the best light. Ideal for e-commerce, catalogs, and marketing materials.' },
    { title: 'Brand Video Shoots', desc: 'Creative brand videos that tell your company story and communicate your values to your target audience.' },
    { title: 'Commercial Photography', desc: 'High-quality commercial photography for advertisements, brochures, websites and promotional campaigns.' },
    { title: 'Model Photography', desc: 'Professional model photography for fashion, lifestyle, and product showcasing with professional models.' },
    { title: 'Location Shoots', desc: 'On-location photography at your business premises, outdoor locations, or custom settings to match your brand.' },
    { title: 'Studio Photography', desc: 'Professional studio photography with controlled lighting and backgrounds for consistent, high-quality results.' },
    { title: 'Creative Concept Development', desc: 'We help develop creative concepts, themes and visual directions for your advertising campaigns.' },
    { title: 'Post-Production & Editing', desc: 'Professional photo editing, retouching, color correction, and enhancement to deliver polished final images.' }
  ];

  const benefits = [
    'High-quality visual content',
    'Professional brand image',
    'Better product presentation',
    'Increased customer engagement',
    'Stronger marketing materials',
    'Competitive visual advantage'
  ];

  const process = [
    { step: '1', title: 'Concept Development', desc: 'We discuss your brand, products, target audience and creative goals.' },
    { step: '2', title: 'Planning & Pre-Production', desc: 'We plan the shoot locations, props, models, lighting and schedule.' },
    { step: '3', title: 'Photography Shoot', desc: 'We execute the professional photography session at the agreed location.' },
    { step: '4', title: 'Post-Production', desc: 'We edit, retouch and enhance the images to deliver polished final photos.' },
    { step: '5', title: 'Final Delivery', desc: 'We deliver the final images in agreed formats and resolutions for your use.' }
  ];

  const faqs = [
    {
      question: 'What types of products can you photograph?',
      answer: 'We can photograph a wide range of products including electronics, fashion, food, jewelry, furniture, cosmetics and more.'
    },
    {
      question: 'Do you provide on-location photography?',
      answer: 'Yes, we can shoot at your business location, outdoor locations, or custom settings based on your requirements.'
    },
    {
      question: 'How long does a photography shoot take?',
      answer: 'The timeline depends on the number of products, complexity of the shoot, and post-production requirements. We discuss the expected timeline before starting.'
    },
    {
      question: 'Do you provide models for the shoot?',
      answer: 'We can arrange professional models based on your requirements and budget, or you can provide your own models.'
    },
    {
      question: 'What file formats do you deliver?',
      answer: 'We deliver images in various formats including JPEG, PNG, TIFF, and other formats based on your requirements.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="Creative Ad Shoots in Kallakurichi"
        subtitle="Professional Photography & Ad Shoot Services"
        description="At BalaNex Technologies, we provide creative ad shoot services in Kallakurichi including product photography, brand videos, and commercial content creation."
        heroImage="/images/creative-ad-shoots-hero.png"
        heroLayout="side"
        imageShape="rounded"
      />

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-200 leading-relaxed">
                Professional photography and creative ad shoots help businesses present their products and services in the best possible light. Whether you need product photography for e-commerce, brand videos for marketing, or commercial photography for advertisements, high-quality visuals make a significant difference in how customers perceive your brand.
              </p>
              <p className="text-gray-200 leading-relaxed">
                At BalaNex Technologies, we provide creative ad shoot services in Kallakurichi with a focus on visual quality, creative direction and professional execution. From studio photography to on-location shoots, we help businesses create content that stands out and connects with their target audience.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Services"
            title="Our Creative Ad Shoot Services"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {services.map((service, index) => (
              <TiltCard
                key={service.title}
                delay={index * 0.1}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-purple-500/30"
              >
                <Camera className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-200 text-sm">{service.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Benefits"
            title="Why Choose Our Creative Ad Shoot Services?"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                className="flex items-start bg-black/60 backdrop-blur-sm rounded-xl p-4 shadow-md border border-purple-500/30"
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

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Process"
            title="Our Creative Ad Shoot Process"
          />
          <div className="max-w-4xl mx-auto mt-12 space-y-6">
            {process.map((item, index) => (
              <TiltCard
                key={item.step}
                delay={index * 0.1}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-purple-500/30"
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
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom text-center">
          <SectionHeading
            subtitle="Get Started"
            title="Ready to Create Your Visual Content?"
          />
          <motion.p
            className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Let's create professional photography and creative ad shoots that showcase your brand.
          </motion.p>
          <Link to="/contact">
            <Button size="lg">Contact BalaNex Technologies</Button>
          </Link>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="FAQ"
            title="Frequently Asked Questions"
          />
          <div className="max-w-4xl mx-auto mt-12">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Contact Form"
            title="Send Us a Message"
          />
          <div className="max-w-2xl mx-auto mt-12">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Services"
            title="Our Creative Ad Shoot Services"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-500/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Camera className="text-accent mb-4" size={32} />
                <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-200 text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Benefits"
            title="Benefits of Professional Photography"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gacard-padding max-w-4xl mx-auto mt-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                className="flex items-start bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CheckCircle className="text-accent mr-3 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-200">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Process"
            title="Our Photography Process"
          />
          <div className="max-w-4xl mx-auto mt-8 space-y-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-500/30"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-200 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom text-center">
          <SectionHeading
            subtitle="Get Started"
            title="Bring Your Brand to Life with Professional Photography"
            description="Contact BalaNex Technologies today for creative ad shoot services in Kallakurichi."
            className="text-white"
          />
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

      <section className="section-padding bg-black/40 backdrop-blur-sm">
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

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading
                subtitle="Enquiry"
                title="Ready to Discuss Your Photography Requirements?"
                description="Contact BalaNex Technologies for creative ad shoot services in Kallakurichi."
              />
              <div className="mt-8">
                <Link to="/contact" className="inline-flex items-center text-accent font-medium hover:gap-2 transition-all">
                  Contact Us <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
            <EnquiryForm title="Creative Ad Shoots Enquiry" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CreativeAdShoots;
