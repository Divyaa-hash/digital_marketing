import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { TrendingUp, Target, CheckCircle, ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';


const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      industry: 'E-commerce',
      title: 'Digital Marketing Campaign for Online Retailer',
      subtitle: 'Client Draft Data - Not Yet Verified',
      challenge: 'The client needed to increase online sales and improve ROI from advertising spend.',
      objective: 'Achieve high return on ad spend while acquiring quality customers.',
      strategy: 'Implemented targeted Google Ads and Meta Ads campaigns with optimized landing pages.',
      execution: 'Created ad creatives, set up conversion tracking, and continuously optimized campaigns based on performance data.',
      results: 'Draft figures provided by client show positive performance. Metrics pending verification and evidence.',
      learnings: 'Continuous optimization and data-driven decisions are key to campaign success.',
      status: 'draft'
    },
    {
      id: 2,
      industry: 'Education',
      title: 'Lead Generation for Educational Institution',
      subtitle: 'Client Draft Data - Not Yet Verified',
      challenge: 'The institution needed to increase student enrollments for their programs.',
      objective: 'Generate qualified leads at a sustainable cost per acquisition.',
      strategy: 'Developed multi-channel lead generation strategy using Google Ads and social media marketing.',
      execution: 'Set up targeted campaigns, created compelling ad copy, and implemented lead nurturing workflows.',
      results: 'Draft figures provided by client show improved lead generation. Metrics pending verification and evidence.',
      learnings: 'Targeted messaging and proper lead qualification improve conversion rates.',
      status: 'draft'
    },
    {
      id: 3,
      industry: 'Local Business',
      title: 'Local SEO and Google Ads Campaign',
      subtitle: 'Client Draft Data - Not Yet Verified',
      challenge: 'A local business needed to increase visibility and attract more customers in their area.',
      objective: 'Improve local search presence and drive foot traffic to the business.',
      strategy: 'Implemented local SEO optimization and targeted Google Ads campaigns for the local area.',
      execution: 'Optimized Google Business Profile, created location-based ad campaigns, and tracked conversions.',
      results: 'Draft figures provided by client show strong performance. Metrics pending verification and evidence.',
      learnings: 'Local targeting combined with organic optimization yields best results for local businesses.',
      status: 'draft'
    }
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Digital Marketing Case Studies | SEO & Marketing Portfolio</title>
        <meta name="description" content="Explore digital marketing projects featuring SEO strategy, website optimization, social media marketing, content creation, and digital campaign planning." />
        <meta name="keywords" content="Digital Marketing Case Studies, SEO projects, social media marketing, website optimization, digital marketing portfolio" />
      </Helmet>
      <Header />
      <CinematicHero
        title="Digital Marketing Case Studies"
        subtitle="SEO & Marketing Portfolio"
        description="Explore digital marketing projects featuring SEO strategy, website optimization, social media marketing, content creation, and digital campaign planning."
        heroImage="/images/hero-digital-marketing-team.jpg"
        heroLayout="side"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            subtitle="Digital Marketing Projects Showcasing Strategy, Creativity & SEO"
            title="Digital Marketing Case Studies"
          />
          <motion.div
            className="prose prose-lg max-w-none mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Welcome to our digital marketing portfolio, where strategy meets creativity and data-driven thinking. This page showcases digital marketing projects, marketing strategies, website optimization activities, and creative work designed to build a stronger online presence.
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Our approach to digital marketing starts with understanding the target audience, analyzing the market, identifying opportunities, and developing strategies that align with business objectives. From search engine optimization and content marketing to social media campaigns and website improvements, every activity plays a role in building a meaningful digital presence.
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Explore our work to understand how digital marketing techniques can be applied to different business goals, platforms, and audiences.
            </p>
          </motion.div>

          <SectionHeading
            subtitle="Our Expertise"
            title="What We Do"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mb-8">
            <TiltCard delay={0} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Search Engine Optimization Projects</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                SEO is an essential part of improving a website's visibility in organic search results. Our SEO approach focuses on understanding search intent, researching relevant keywords, optimizing website content, and improving the overall structure of web pages.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                SEO activities include keyword research, competitor analysis, on-page SEO, title tag optimization, meta description writing, heading structure, image optimization, internal linking, and content planning.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                The objective is to create useful website content that aligns with what users are searching for while making it easier for search engines to understand the website.
              </p>
              <p className="text-accent font-semibold text-body md:text-body text-body-mobile">Focus Areas: Keyword Research | On-Page SEO | Website Audit | Content Optimization | Organic Search Visibility</p>
            </TiltCard>
            <TiltCard delay={0.1} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Social Media Marketing Projects</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                Social media marketing helps businesses communicate with their target audience, develop brand identity, and share relevant content across digital platforms.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                Our social media approach includes content planning, creative concepts, post design, caption writing, hashtag research, audience engagement, and platform-specific content strategies.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                A consistent social media presence can help businesses communicate their value, showcase their products or services, and create stronger connections with potential customers.
              </p>
              <p className="text-accent font-semibold text-body md:text-body text-body-mobile">Focus Areas: Social Media Strategy | Content Creation | Creative Design | Instagram Marketing | Audience Engagement</p>
            </TiltCard>
            <TiltCard delay={0.2} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Website & Content Optimization</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                A website should provide clear information, a smooth user experience, and relevant content that helps visitors understand a business.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                Website optimization involves reviewing page structure, content readability, keyword relevance, website navigation, mobile usability, and conversion opportunities.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                SEO-friendly website content is developed around relevant search terms while maintaining natural language and a helpful experience for visitors. The goal is to make website pages informative, accessible, and relevant to their intended audience.
              </p>
              <p className="text-accent font-semibold text-body md:text-body text-body-mobile">Focus Areas: Website Content | SEO Copywriting | Landing Pages | Heading Optimization | User Experience</p>
            </TiltCard>
            <TiltCard delay={0.3} className="bg-lightBg rounded-xl card-padding">
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Digital Marketing Campaign Planning</h3>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                Digital marketing campaigns require a clear objective, a defined audience, suitable platforms, and relevant messaging.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile mb-4">
                Campaign planning involves understanding audience interests, identifying marketing opportunities, creating promotional content, selecting digital channels, and reviewing performance.
              </p>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                A well-planned campaign helps maintain consistent communication and allows marketing activities to be evaluated against their objectives.
              </p>
              <p className="text-accent font-semibold text-body md:text-body text-body-mobile">Focus Areas: Campaign Strategy | Audience Research | Content Planning | Digital Advertising | Performance Analysis</p>
            </TiltCard>
          </div>

          <SectionHeading
            subtitle="Our Process"
            title="My Digital Marketing Process"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mb-8">
            <TiltCard delay={0} className="bg-white rounded-xl card-padding shadow-sm">
              <div className="text-accent font-bold text-section-h2 md:text-section-h2-tablet text-section-h2-mobile mb-3">01</div>
              <h4 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">Research & Analysis</h4>
              <p className="text-gray-600 text-small-desc">Understand the business, audience, competitors, industry, and current digital presence.</p>
            </TiltCard>
            <TiltCard delay={0.1} className="bg-white rounded-xl card-padding shadow-sm">
              <div className="text-accent font-bold text-section-h2 md:text-section-h2-tablet text-section-h2-mobile mb-3">02</div>
              <h4 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">Strategy Development</h4>
              <p className="text-gray-600 text-small-desc">Identify opportunities, prioritize marketing objectives, research keywords, and plan suitable channels.</p>
            </TiltCard>
            <TiltCard delay={0.2} className="bg-white rounded-xl card-padding shadow-sm">
              <div className="text-accent font-bold text-section-h2 md:text-section-h2-tablet text-section-h2-mobile mb-3">03</div>
              <h4 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">Content & Execution</h4>
              <p className="text-gray-600 text-small-desc">Create optimized content, develop creatives, implement website improvements, and execute the marketing plan.</p>
            </TiltCard>
            <TiltCard delay={0.3} className="bg-white rounded-xl card-padding shadow-sm">
              <div className="text-accent font-bold text-section-h2 md:text-section-h2-tablet text-section-h2-mobile mb-3">04</div>
              <h4 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">Monitoring & Optimization</h4>
              <p className="text-gray-600 text-small-desc">Review available performance data, identify improvement opportunities, and refine strategies based on insights.</p>
            </TiltCard>
          </div>

          <SectionHeading
            subtitle="Portfolio"
            title="Explore My Work"
          />
          <motion.div
            delay={0.5} className="prose prose-lg max-w-none mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
              Each project in our portfolio reflects the process of researching, planning, creating, and optimizing digital marketing activities. Explore individual projects to discover the objectives, strategies, tools, and work involved.
            </p>
            <p className="text-gray-700 text-body md:text-body text-body-mobile">
              Whether it is SEO, social media marketing, website optimization, or content strategy, our focus is on creating relevant digital experiences and continuously improving marketing performance.
            </p>
          </motion.div>

          <SectionHeading
            subtitle="Our Work"
            title="Selected Case Studies"
          />
          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                className="bg-lightBg rounded-2xl card-padding lg:p-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  {study.status === 'draft' && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-label font-medium rounded-full">
                      Draft - Pending Verification
                    </span>
                  )}
                </div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile  font-bold text-midnight mb-2">{study.title}</h3>
                <p className="text-accent font-medium mb-6">{study.industry}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile">
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-midnight mb-2 flex items-center">
                        <Target className="mr-2 text-accent" size={20} />
                        Challenge
                      </h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-midnight mb-2 flex items-center">
                        <TrendingUp className="mr-2 text-accent" size={20} />
                        Objective
                      </h4>
                      <p className="text-gray-600">{study.objective}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-midnight mb-2 flex items-center">
                        <CheckCircle className="mr-2 text-accent" size={20} />
                        Strategy
                      </h4>
                      <p className="text-gray-600">{study.strategy}</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-midnight mb-2">Execution</h4>
                      <p className="text-gray-600">{study.execution}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-midnight mb-2">Results</h4>
                      <p className="text-gray-600">{study.results}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-midnight mb-2">Key Learnings</h4>
                      <p className="text-gray-600">{study.learnings}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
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
            Want Results Like These?
          </motion.h2>
          <motion.p
            className="text-body md:text-body text-body-mobile text-small-desc text-gray-200 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Let's discuss how we can help you achieve your business goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/contact">
              <button className="bg-gradient-to-r from-secondary via-accent to-lightAccent text-white px-8 py-4 rounded-lg font-medium hover:shadow-lg hover:shadow-accent/30 hover:scale-105 transition-all">
                Get in Touch
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
