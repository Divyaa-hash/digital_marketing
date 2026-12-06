import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, Users, Target, BookOpen, Zap, ArrowRight, GraduationCap, TrendingUp, Award, Globe, MessageSquare, Video, Calendar, Briefcase, Lightbulb } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import FAQAccordion from '../components/common/FAQAccordion';


const DigitalMarketingCourse = () => {
  const highlights = [
    { icon: Clock, title: '100 Hours of Training', desc: 'Structured learning over 10 weeks' },
    { icon: Calendar, title: '2 Hours Per Day', desc: 'Regular instructor-led sessions' },
    { icon: Globe, title: 'Online and Offline Classes', desc: 'Choose the learning mode that suits you' },
    { icon: BookOpen, title: 'Beginner to Advanced', desc: 'Start with basics and progress to advanced topics' },
    { icon: Zap, title: '70% Practical-Oriented Training', desc: 'Learn through demonstrations, assignments and hands-on activities' },
    { icon: Target, title: '16 Learning Modules', desc: 'Cover the major areas of digital marketing' },
    { icon: Briefcase, title: 'Real-Time Projects and Case Studies', desc: 'Practise website development, SEO, advertising and automation' },
    { icon: Lightbulb, title: 'AI Tools and Marketing Automation', desc: 'Explore modern AI assistants and no-code automation tools' },
    { icon: Award, title: 'Career Support', desc: 'Get guidance with resume preparation, portfolio development and interview preparation' }
  ];

  const modules = [
    {
      number: '1',
      title: 'Digital Marketing Fundamentals',
      description: 'Start by understanding how digital marketing works and why businesses use online channels to reach customers.',
      topics: [
        'Introduction to marketing and digital marketing',
        'Traditional marketing vs digital marketing',
        'Major digital marketing channels',
        'Customer behaviour and target audience',
        'Marketing funnel and customer journey',
        'Competitor research',
        'Digital marketing strategy development'
      ]
    },
    {
      number: '2',
      title: 'Website Development Using WordPress',
      description: 'A website is an important part of a business\'s online presence. Learn how to plan, create and publish a professional business website using WordPress.',
      topics: [
        'Domain registration and web hosting',
        'WordPress installation and configuration',
        'Dashboard, themes, plugins and page builders',
        'Homepage, About, Services, Blog and Contact pages',
        'Header, footer and navigation design',
        'Contact forms and WhatsApp integration',
        'Mobile-responsive website design',
        'Website security, backup and maintenance',
        'Practical project: Develop and publish a complete business website'
      ]
    },
    {
      number: '3',
      title: 'Search Engine Optimization (SEO)',
      description: 'Learn how search engines discover, understand and display website pages. Understand how SEO helps improve organic visibility and attract relevant visitors.',
      topics: [
        'How search engines work',
        'Keyword research and competitor analysis',
        'On-page, off-page and technical SEO',
        'Local SEO and Google Business Profile',
        'SEO content optimisation',
        'Backlink analysis',
        'Google Search Console',
        'Website SEO audits and performance reporting',
        'Practical project: Perform SEO optimisation for a business website'
      ]
    },
    {
      number: '4',
      title: 'Content Marketing and Content Creation',
      description: 'Learn how to plan and create useful content for websites, blogs and social media platforms.',
      topics: [
        'Content marketing fundamentals',
        'Content strategy development',
        'Blog and article writing',
        'SEO-friendly content creation',
        'Keyword-based content planning',
        'Social media content development',
        'Content calendar preparation',
        'AI-assisted content creation',
        'Content performance analysis',
        'Practical project: Create a monthly content marketing plan'
      ]
    },
    {
      number: '5',
      title: 'Canva Designing and Video Editing',
      description: 'Visual content helps businesses communicate their messages and maintain a consistent brand identity. Learn the basics of creating marketing designs and short videos.',
      topics: [
        'Canva interface and features',
        'Brand kit and brand identity',
        'Social media poster and advertisement design',
        'YouTube thumbnail creation',
        'Instagram Stories and Reels',
        'Short video editing',
        'AI-assisted creative generation',
        'Social media branding',
        'Practical project: Create social media posters, advertisement creatives and promotional videos'
      ]
    },
    {
      number: '6',
      title: 'Social Media Marketing (SMM)',
      description: 'Understand how businesses use social media to build brand awareness, engage audiences and promote products or services.',
      topics: [
        'Facebook, Instagram, LinkedIn, YouTube and Pinterest marketing',
        'Social media page optimisation',
        'Content scheduling',
        'Audience engagement',
        'Analytics',
        'Online reputation management',
        'Practical project: Plan and manage a business social media campaign'
      ]
    },
    {
      number: '7',
      title: 'Google Ads and Search Engine Marketing',
      description: 'Learn how paid search advertising works and how businesses use Google Ads to reach people searching for relevant products or services.',
      topics: [
        'Account setup',
        'Search advertising',
        'Display advertising',
        'YouTube advertising',
        'Shopping Ads fundamentals',
        'Keyword planning',
        'Ad copywriting',
        'Audience targeting',
        'Campaign budgeting',
        'Bidding',
        'Conversion tracking',
        'Performance reporting',
        'Practical project: Create and optimize a sample Google Ads campaign'
      ]
    },
    {
      number: '8',
      title: 'Meta Ads – Facebook and Instagram Advertising',
      description: 'Learn how to plan advertising campaigns using Meta\'s advertising platform.',
      topics: [
        'Meta Business Suite',
        'Ads Manager',
        'Campaign objectives',
        'Audience targeting',
        'Lead generation',
        'Traffic and engagement campaigns',
        'Creative development',
        'Meta Pixel fundamentals',
        'Retargeting',
        'Budgeting',
        'Campaign performance analysis',
        'Practical project: Develop a Facebook and Instagram lead generation campaign'
      ]
    },
    {
      number: '9',
      title: 'Web Analytics and Tracking',
      description: 'Marketing performance becomes easier to understand when you can measure website traffic, user behaviour and conversions.',
      topics: [
        'Google Analytics 4',
        'Google Search Console',
        'Google Tag Manager',
        'Website traffic analysis',
        'User behaviour',
        'Conversion tracking',
        'Event tracking',
        'PageSpeed Insights',
        'Marketing performance reports',
        'Practical project: Prepare a website performance and analytics report'
      ]
    },
    {
      number: '10',
      title: 'Email Marketing and CRM',
      description: 'Understand how businesses communicate with potential and existing customers through email campaigns and customer relationship management.',
      topics: [
        'Email marketing fundamentals',
        'Campaign creation',
        'Mailchimp',
        'Email list management',
        'Audience segmentation',
        'Email automation',
        'Lead nurturing',
        'CRM fundamentals',
        'Zoho CRM',
        'Customer follow-up strategies',
        'Practical project: Create an email marketing campaign and lead management workflow'
      ]
    },
    {
      number: '11',
      title: 'AI-Powered Digital Marketing',
      description: 'Explore how artificial intelligence can support everyday marketing activities, from content creation to campaign planning and analysis.',
      topics: [
        'Generative AI fundamentals',
        'ChatGPT and Google Gemini for marketing',
        'AI-assisted content writing',
        'AI-based keyword research',
        'AI for SEO and competitor analysis',
        'AI image and creative generation',
        'AI video creation',
        'AI-powered ad copywriting',
        'AI for social media strategy',
        'AI-based marketing research',
        'AI-assisted analytics and reporting',
        'Practical project: Develop an AI-powered marketing campaign'
      ]
    },
    {
      number: '12',
      title: 'AI Automation and Chatbots',
      description: 'Learn how no-code automation can connect marketing tools and reduce repetitive tasks. Understand how businesses can organise lead collection, notifications and customer follow-ups.',
      topics: [
        'n8n, Make and Zapier fundamentals',
        'AI chatbots',
        'Website lead capture automation',
        'Google Sheets automation',
        'Email notifications',
        'CRM lead management',
        'AI agent fundamentals',
        'Workflow testing',
        'Practical project: Build an automated lead generation and customer follow-up workflow'
      ]
    },
    {
      number: '13',
      title: 'YouTube Marketing and Online Business',
      description: 'Understand how to create and promote content through YouTube while exploring different online business opportunities.',
      topics: [
        'YouTube channel creation',
        'YouTube SEO',
        'Video content strategy',
        'YouTube advertising fundamentals',
        'Affiliate marketing',
        'Dropshipping fundamentals',
        'Online business opportunities',
        'Personal branding'
      ]
    },
    {
      number: '14',
      title: 'Freelancing and Client Acquisition',
      description: 'Learn the fundamentals of offering digital marketing services independently and communicating with clients.',
      topics: [
        'Freelancing platforms such as Fiverr and Upwork',
        'Service selection',
        'Client communication',
        'Proposal preparation',
        'Pricing and quotations',
        'Client acquisition',
        'Project management',
        'Portfolio development'
      ]
    },
    {
      number: '15',
      title: 'Live Projects and Case Studies',
      description: 'Apply your learning through practical projects that bring different marketing skills together.',
      topics: [
        'Business website development',
        'Complete SEO implementation',
        'Social media marketing campaign',
        'Google Ads campaign planning',
        'Meta Ads campaign planning',
        'AI marketing project',
        'Marketing automation project',
        'Project documentation and final presentation'
      ]
    },
    {
      number: '16',
      title: 'Resume, Interview and Placement Assistance',
      description: 'Prepare for digital marketing job opportunities with guidance on professional presentation and career development.',
      topics: [
        'Digital marketing resume preparation',
        'LinkedIn profile optimisation',
        'Professional portfolio creation',
        'Technical and HR interview preparation',
        'Mock interviews',
        'Job portal guidance',
        'Job applications',
        'Freelancing career guidance'
      ]
    }
  ];

  const tools = [
    { category: 'AI Assistants', items: 'ChatGPT, Google Gemini and Claude' },
    { category: 'Website Development', items: 'WordPress, Elementor and relevant plugins' },
    { category: 'SEO Tools', items: 'Google Search Console, Google Keyword Planner, SEMrush and Ubersuggest' },
    { category: 'Advertising', items: 'Google Ads and Meta Ads Manager' },
    { category: 'Analytics', items: 'Google Analytics 4, Google Tag Manager and PageSpeed Insights' },
    { category: 'Design and Video', items: 'Canva and relevant AI creative tools' },
    { category: 'Automation', items: 'n8n, Make and Zapier' },
    { category: 'Email and CRM', items: 'Mailchimp and Zoho CRM' }
  ];

  const careers = [
    'Digital Marketing Executive',
    'SEO Executive',
    'SEO Analyst',
    'Social Media Marketing Executive',
    'Google Ads Executive',
    'Performance Marketing Executive',
    'Content Marketing Executive',
    'WordPress Website Developer',
    'Email Marketing Executive',
    'Marketing Automation Executive',
    'Freelance Digital Marketer'
  ];

  const whoCanJoin = [
    { title: 'College Students', desc: 'Develop practical skills alongside your academic studies' },
    { title: 'Fresh Graduates', desc: 'Explore digital marketing career opportunities' },
    { title: 'Job Seekers', desc: 'Build skills that can support your job search' },
    { title: 'Working Professionals', desc: 'Learn new marketing tools and expand your existing skills' },
    { title: 'Business Owners', desc: 'Understand how to promote your products and services online' },
    { title: 'Freelancers', desc: 'Learn different digital marketing services and client acquisition fundamentals' },
    { title: 'Beginners', desc: 'Start learning without prior digital marketing experience' }
  ];

  const faqs = [
    {
      question: 'Is this digital marketing course suitable for beginners?',
      answer: 'Yes. The course starts with digital marketing fundamentals and gradually introduces website development, SEO, advertising, analytics, AI and automation.'
    },
    {
      question: 'How long does the course take to complete?',
      answer: 'The programme includes 100 training hours over 10 weeks, with two-hour sessions scheduled five days a week.'
    },
    {
      question: 'Are online and offline classes available?',
      answer: 'Yes. BM Academy offers instructor-led online and offline classroom training. Both follow the same core curriculum.'
    },
    {
      question: 'Will I learn WordPress website development?',
      answer: 'Yes. You will learn WordPress installation, website structure, themes, plugins, page creation, responsive design and website publishing.'
    },
    {
      question: 'Does the course include AI tools?',
      answer: 'Yes. The curriculum covers ChatGPT, Google Gemini, Claude, AI-assisted content creation, keyword research, creative generation and marketing automation fundamentals.'
    },
    {
      question: 'Will I work on practical projects?',
      answer: 'Yes. Practical work includes website development, SEO optimisation, social media campaigns, Google Ads, Meta Ads, analytics and marketing automation.'
    },
    {
      question: 'Does BM Academy provide placement assistance?',
      answer: 'Yes. Career support includes resume preparation, LinkedIn profile optimisation, portfolio development, mock interviews and job application guidance. Placement assistance does not guarantee a job.'
    },
    {
      question: 'Can I start freelancing after completing the course?',
      answer: 'The course introduces freelancing platforms, service selection, proposal preparation, client communication and portfolio development to help you prepare for freelance opportunities.'
    },
    {
      question: 'Do I need coding knowledge to join?',
      answer: 'No. Prior coding knowledge is not required for the core digital marketing and WordPress training.'
    },
    {
      question: 'How can I enrol in the course?',
      answer: 'Contact BM Academy to enquire about course fees, upcoming batches, available training modes and admission procedures.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-midnight via-secondary to-accent pt-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-lightAccent rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="container-custom relative">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="text-lightAccent font-semibold text-small-desc uppercase tracking-wider mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              BM Academy by BalaNex
            </motion.p>
            <motion.h1
              className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Digital Marketing Course with AI & Automation
            </motion.h1>
            <motion.p
              className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Want to build a career in digital marketing or learn how to grow a business online? The Digital Marketing Course at BM Academy helps you develop practical skills in website creation, search engine optimisation, social media marketing, paid advertising, content creation, analytics and AI-powered marketing automation.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link to="/contact">
                <Button size="lg">Enquire Now</Button>
              </Link>
              <Link to="/academy">
                <Button variant="outline" size="lg">View All Courses</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-700 leading-relaxed mb-6">
                Digital marketing is more than posting on social media or running advertisements. Businesses need professionals who can build websites, improve search visibility, attract the right audience, generate leads and measure campaign performance. This course introduces you to these essential skills through structured lessons, practical exercises and real-world projects.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Whether you are a student, fresher, job seeker, working professional, business owner or aspiring freelancer, you can start with the fundamentals and gradually learn advanced digital marketing techniques.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Digital Marketing Course Highlights
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Learn important marketing concepts and apply them through practical training.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-white rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <item.icon className="text-accent mb-4" size={32} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why Choose BM Academy for Digital Marketing Training?
          </motion.h2>
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="prose prose-lg max-w-none mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-700 leading-relaxed mb-6">
                Learning digital marketing requires more than understanding definitions and watching demonstrations. You need opportunities to practise, work with marketing tools and understand how different channels support business growth.
              </p>
              <p className="text-gray-700 leading-relaxed">
                At BM Academy, the training combines digital marketing fundamentals with practical implementation. You learn how to create a website, plan content, improve search visibility, manage advertising campaigns and understand marketing data.
              </p>
            </motion.div>
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {[
                'Practical-Oriented Learning: Understand each topic through explanations, trainer demonstrations, practical exercises and assignments. This approach helps you apply what you learn instead of only memorising concepts.',
                'WordPress Website Development: Learn to create business websites using WordPress, themes, plugins and page builders. You will understand website structure, page creation, responsive design and publishing.',
                'SEO and Digital Marketing Tools: Get practical exposure to tools used for keyword research, website analysis, search performance, advertising, design and reporting.',
                'AI and Marketing Automation: Explore how tools such as ChatGPT, Google Gemini and Claude can support content creation, research and marketing tasks. You will also learn the fundamentals of no-code automation, chatbots and workflow development.',
                'Online and Offline Learning: Choose instructor-led online training or classroom-based learning. Both modes follow the same core curriculum and practical learning objectives.',
                'Career and Placement Assistance: Get guidance on resume preparation, LinkedIn profile optimisation, portfolio development, mock interviews and relevant job opportunities.'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 bg-lightBg rounded-xl card-padding"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                  <p className="text-gray-700">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Digital Marketing Course Curriculum
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            The course includes 16 modules designed to introduce you to different areas of digital marketing, from website development and SEO to AI automation and career preparation.
          </p>
          <div className="max-w-4xl mx-auto space-y-6">
            {modules.map((module, index) => (
              <motion.div
                key={module.number}
                className="bg-white rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold flex-shrink-0">
                    {module.number}
                  </div>
                  <div>
                    <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">{module.title}</h3>
                    <p className="text-gray-600 text-small-desc">{module.description}</p>
                  </div>
                </div>
                <ul className="space-y-2 ml-16">
                  {module.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start gap-2 text-gray-600 text-small-desc">
                      <CheckCircle className="text-accent flex-shrink-0 mt-1" size={16} />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Course Duration and Training Schedule
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            The programme is structured to help learners progress through the curriculum with regular lessons and practical activities.
          </p>
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="bg-lightBg rounded-xl card-padding shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-6">Training Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { label: 'Course duration', value: '10 weeks' },
                  { label: 'Total training hours', value: '100 hours' },
                  { label: 'Daily session', value: '2 hours' },
                  { label: 'Weekly schedule', value: '5 days' },
                  { label: 'Training mode', value: 'Online and offline' },
                  { label: 'Learning level', value: 'Beginner to advanced' },
                  { label: 'Training method', value: 'Practical and theory' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-lg p-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <p className="text-gray-500 text-small-desc mb-1">{item.label}</p>
                    <p className="text-midnight font-bold">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How Each Training Session Works
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Each two-hour session balances learning, demonstration and practice.
          </p>
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="bg-white rounded-xl card-padding shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-4">
                {[
                  { time: '20 minutes', activity: 'Concept explanation' },
                  { time: '20 minutes', activity: 'Trainer demonstration' },
                  { time: '60 minutes', activity: 'Practical training' },
                  { time: '20 minutes', activity: 'Assignment and doubt clearing' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-4 bg-lightBg rounded-lg p-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Clock className="text-accent" size={24} />
                    <div>
                      <p className="font-semibold text-midnight">{item.time}</p>
                      <p className="text-gray-600 text-small-desc">{item.activity}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.p
                className="text-gray-600 mt-6 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Students receive assignments and guidance throughout the programme to help reinforce their learning.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Learn with Industry-Relevant Digital Marketing and AI Tools
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Get exposure to tools used across different digital marketing activities.
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.category}
                  className="bg-lightBg rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">{tool.category}</h3>
                  <p className="text-gray-600 text-small-desc">{tool.items}</p>
                </motion.div>
              ))}
            </div>
            <motion.p
              className="text-gray-500 text-small-desc mt-6 text-center italic"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Tool features and availability may change. Training content can be updated to reflect relevant developments in digital marketing.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Online and Offline Digital Marketing Classes
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Choose the learning format that works best for your schedule.
          </p>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile">
            <motion.div
              className="bg-white rounded-xl card-padding shadow-lg"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Online Training</h3>
              <ul className="space-y-3">
                {[
                  'Live instructor-led sessions',
                  'Practical demonstrations through screen sharing',
                  'Guided assignments and project work',
                  'Doubt-clearing support',
                  'Learning based on the batch schedule'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              className="bg-white rounded-xl card-padding shadow-lg"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Offline Classroom Training</h3>
              <ul className="space-y-3">
                {[
                  'Trainer-led classroom sessions',
                  'Individual practical computer sessions',
                  'Hands-on website development',
                  'Live tool demonstrations',
                  'Group activities and project discussions',
                  'Direct trainer interaction'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          <motion.p
            className="text-gray-600 mt-8 text-center max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Both options follow the same core curriculum and practical learning objectives.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Career Opportunities After a Digital Marketing Course
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Digital marketing includes different specialisations, so you can explore career paths based on the skills you develop and the areas you enjoy.
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {careers.map((career, index) => (
                <motion.div
                  key={career}
                  className="bg-lightBg rounded-lg p-4 flex items-center gap-3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <TrendingUp className="text-accent" size={20} />
                  <span className="text-gray-700 font-medium">{career}</span>
                </motion.div>
              ))}
            </div>
            <motion.p
              className="text-gray-600 mt-6 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              The course also introduces freelancing and client acquisition, helping learners understand how to present their services and build a professional portfolio. Career opportunities depend on your skills, practical experience, portfolio and employer requirements.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Who Can Join This Digital Marketing Course?
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            This Digital Marketing Course for Beginners is designed for learners from different educational and professional backgrounds.
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {whoCanJoin.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="bg-white rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GraduationCap className="text-accent mb-3" size={32} />
                  <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-midnight mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-small-desc">{item.desc}</p>
                </motion.div>
              ))}
            </div>
            <motion.p
              className="text-gray-600 mt-8 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Prior coding knowledge is not required for the core WordPress and digital marketing training.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-midnight via-secondary to-accent">
        <div className="container-custom text-center">
          <motion.h2
            className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Start Learning Digital Marketing with BM Academy
          </motion.h2>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Digital marketing brings together creativity, technology, communication and data. Learning these skills can help you explore different career paths, support your own business or prepare to offer marketing services to clients.
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            With 16 learning modules, 100 hours of training, practical projects and exposure to AI-powered tools, BM Academy provides a structured learning path from digital marketing fundamentals to advanced topics.
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-accent mb-8 font-semibold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Learn the skills. Practice with projects. Build your portfolio. Prepare for your next opportunity.
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Contact BM Academy today to enquire about the Digital Marketing Course, upcoming batches and online or offline training options.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/contact">
              <Button size="lg">Enquire Now</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">Talk to Our Course Advisor</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="max-w-4xl mx-auto">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DigitalMarketingCourse;
