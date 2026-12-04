import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, GraduationCap, Target, BookOpen, Users, Briefcase, TrendingUp, Award, Globe, MessageSquare, Zap, Database, Code, Users as UsersIcon, Building2, BarChart3, FileText, Play, Settings, Cloud, Lightbulb } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import FAQAccordion from '../components/common/FAQAccordion';

const SAPTraining = () => {
  const highlights = [
    { icon: Target, title: 'Module-Focused Learning Paths', desc: 'Choose from FICO, MM, SD, ABAP, HCM and SuccessFactors' },
    { icon: Database, title: 'Practical SAP System Training', desc: 'Hands-on exercises and business scenario practice' },
    { icon: TrendingUp, title: 'ECC and S/4HANA Learning', desc: 'Coverage of both traditional and modern SAP concepts' },
    { icon: Briefcase, title: 'Business Scenario-Based Learning', desc: 'Connect concepts with real organisational activities' },
    { icon: Users, title: 'Trainer Guidance', desc: 'Interactive sessions with doubt support' },
    { icon: BookOpen, title: 'Structured Project Practice', desc: 'Module-based assignments and sample projects' },
    { icon: Award, title: 'Career Preparation Support', desc: 'Resume and interview preparation guidance' }
  ];

  const modules = [
    {
      id: 'fico',
      title: 'SAP FICO Training',
      subtitle: 'Learn SAP Financial Accounting and Controlling',
      icon: BarChart3,
      description: 'SAP FICO combines Financial Accounting (FI) and Controlling (CO) to support an organisation\'s financial management activities.',
      topics: ['Financial Accounting (FI)', 'General Ledger Accounting', 'Accounts Payable & Receivable', 'Asset Accounting', 'Controlling (CO)', 'Cost element accounting', 'Cost centre accounting', 'S/4HANA Finance Coverage'],
      project: 'Configure a sample company structure and work through financial accounting scenarios',
      suitable: 'Commerce graduates, finance professionals, accounting learners'
    },
    {
      id: 'mm',
      title: 'SAP MM Training',
      subtitle: 'Understand Materials Management and Procurement Processes',
      icon: Package,
      description: 'SAP MM supports purchasing, procurement and inventory-related activities. Organisations use it to manage material records, purchase orders and stock information.',
      topics: ['Introduction to SAP MM', 'Material master concepts', 'Vendor master & Business Partner', 'Purchase requisitions & orders', 'Goods receipt & issue', 'Inventory management', 'Invoice verification', 'S/4HANA Materials Management'],
      project: 'Work through a procurement cycle involving purchase requisition to invoice verification',
      suitable: 'Graduates, procurement professionals, inventory staff'
    },
    {
      id: 'sd',
      title: 'SAP SD Training',
      subtitle: 'Learn Sales and Distribution Management',
      icon: ShoppingCart,
      description: 'SAP SD manages important sales-related business processes. It supports customer information, sales orders, delivery processing, shipping and billing.',
      topics: ['Introduction to SAP SD', 'Customer master concepts', 'Sales document types', 'Sales order processing', 'Delivery processing', 'Shipping concepts', 'Billing and invoicing', 'Pricing concepts', 'S/4HANA Sales Coverage'],
      project: 'Process a sample order-to-cash scenario covering quotation to billing',
      suitable: 'Sales professionals, business graduates, order management professionals'
    },
    {
      id: 'abap',
      title: 'SAP ABAP Training',
      subtitle: 'Develop Your Technical Skills in SAP',
      icon: Code,
      description: 'SAP ABAP is a programming language used to develop and extend applications in SAP environments. It is suitable for learners interested in software development.',
      topics: ['Introduction to SAP ABAP', 'ABAP development environment', 'Data types and variables', 'Internal tables and structures', 'Control statements and loops', 'Modularisation techniques', 'Data Dictionary concepts', 'Open SQL fundamentals', 'Debugging fundamentals'],
      project: 'Develop a basic ABAP report that retrieves and displays business records',
      suitable: 'Computer science graduates, IT professionals, programmers'
    },
    {
      id: 'hcm',
      title: 'SAP HCM Training',
      subtitle: 'Understand Human Capital Management',
      icon: UsersIcon,
      description: 'SAP HCM supports employee and workforce-related processes within an organisation. It helps businesses manage employee records, organisational structures and payroll.',
      topics: ['Introduction to SAP HCM', 'Enterprise & personnel structure', 'Personnel Administration', 'Employee data management', 'Organisational Management', 'Time Management concepts', 'Payroll fundamentals', 'HR reporting concepts'],
      project: 'Create a sample employee administration workflow',
      suitable: 'HR graduates, HR professionals, business administration students'
    },
    {
      id: 'successfactors',
      title: 'SAP SuccessFactors Training',
      subtitle: 'Learn Cloud-Based Human Experience Management',
      icon: Cloud,
      description: 'SAP SuccessFactors is a cloud-based HXM solution that supports employee and talent management processes.',
      topics: ['Introduction to SAP SuccessFactors', 'Employee Central fundamentals', 'Recruitment management concepts', 'Performance and Goals Management', 'Learning Management concepts', 'Compensation Management overview', 'HCM to SuccessFactors transition'],
      project: 'Work through a sample employee lifecycle scenario',
      suitable: 'HR professionals, HR graduates, recruiters'
    }
  ];

  const additionalCourses = [
    { title: 'SAP PP Training', desc: 'Learn Production Planning', icon: Building2 },
    { title: 'SAP WM Training', desc: 'Understand Warehouse Management', icon: Warehouse },
    { title: 'SAP Basis Training', desc: 'Learn SAP System Administration', icon: Settings },
    { title: 'SAP BTP Training', desc: 'Explore SAP Business Technology Platform', icon: Cloud },
    { title: 'SAP Analytics Cloud Training', desc: 'Develop Business Analytics Skills', icon: BarChart3 }
  ];

  const moduleComparison = [
    { module: 'SAP FICO', area: 'Financial accounting and controlling', career: 'Finance and accounting' },
    { module: 'SAP MM', area: 'Procurement and inventory management', career: 'Materials and purchasing' },
    { module: 'SAP SD', area: 'Sales and distribution', career: 'Sales and order management' },
    { module: 'SAP ABAP', area: 'SAP programming and development', career: 'Software development and IT' },
    { module: 'SAP HCM', area: 'Human resource management', career: 'HR operations' },
    { module: 'SAP SuccessFactors', area: 'Cloud-based HR management', career: 'HR technology and talent management' },
    { module: 'SAP PP', area: 'Production planning', career: 'Manufacturing' },
    { module: 'SAP WM', area: 'Warehouse management', career: 'Warehousing and logistics' },
    { module: 'SAP Basis', area: 'SAP technical administration', career: 'System administration' },
    { module: 'SAP BTP', area: 'Cloud development and integration', career: 'Cloud and application development' },
    { module: 'SAP Analytics Cloud', area: 'Reporting, planning and analytics', career: 'Business intelligence and analytics' }
  ];

  const methodology = [
    { icon: BookOpen, title: 'Concept-Based Learning', desc: 'Understand the purpose of your selected SAP module, its important features and the business processes it supports' },
    { icon: Play, title: 'Trainer Demonstrations', desc: 'Follow practical demonstrations to understand how different business activities are performed within the SAP environment' },
    { icon: Database, title: 'Hands-On System Practice', desc: 'Practise module-related activities through guided system exercises to become familiar with SAP navigation' },
    { icon: FileText, title: 'Practical Assignments', desc: 'Complete topic-based exercises to reinforce what you have learned and improve your understanding' },
    { icon: Briefcase, title: 'Project-Based Learning', desc: 'Apply your knowledge through module-based practical projects and business scenarios' },
    { icon: MessageSquare, title: 'Doubt-Clearing Support', desc: 'Discuss questions and difficulties with the trainer during the learning process' }
  ];

  const whoCanJoin = [
    { title: 'College students', desc: 'Develop an understanding of enterprise software before entering the job market' },
    { title: 'Fresh graduates', desc: 'Build SAP-related knowledge and explore specialised career paths' },
    { title: 'Working professionals', desc: 'Improve your understanding of SAP processes relevant to your current role' },
    { title: 'Career switchers', desc: 'Explore functional or technical SAP modules as a new career direction' },
    { title: 'Finance professionals', desc: 'Learn SAP FICO to understand financial accounting and controlling processes' },
    { title: 'HR professionals', desc: 'Explore SAP HCM and SuccessFactors for HR technology-related skills' },
    { title: 'IT professionals', desc: 'Develop technical knowledge through SAP ABAP, Basis or BTP training' },
    { title: 'Manufacturing professionals', desc: 'Explore SAP MM and PP to understand procurement and production processes' }
  ];

  const eccVsS4Hana = [
    { area: 'Platform', ecc: 'Traditional SAP ERP suite', s4hana: 'Next-generation SAP ERP' },
    { area: 'Database', ecc: 'Supports different compatible databases', s4hana: 'Designed for SAP HANA' },
    { area: 'User Experience', ecc: 'Traditional SAP GUI', s4hana: 'SAP Fiori and SAP GUI options' },
    { area: 'Data Model', ecc: 'Traditional ERP data structures', s4hana: 'Simplified data model' },
    { area: 'Finance', ecc: 'Traditional FI and CO architecture', s4hana: 'S/4HANA Finance with Universal Journal' },
    { area: 'Logistics', ecc: 'Traditional logistics processes', s4hana: 'Simplified logistics processes' },
    { area: 'Analytics', ecc: 'Traditional reporting capabilities', s4hana: 'Enhanced real-time analytics capabilities' }
  ];

  const faqs = [
    {
      question: 'Which SAP course is best for beginners?',
      answer: 'The right SAP course depends on your educational background and career interests. SAP FICO suits learners interested in finance and accounting, SAP MM focuses on procurement and inventory, and SAP SD covers sales processes. Learners interested in programming can explore SAP ABAP, while HR-focused learners can consider SAP HCM or SuccessFactors.'
    },
    {
      question: 'Can freshers join SAP training?',
      answer: 'Yes. Freshers and graduates can join SAP training to develop knowledge of enterprise software and business processes. Beginners can start with foundational concepts and gradually learn module-specific activities through guided practice.'
    },
    {
      question: 'Do I need coding knowledge to learn SAP?',
      answer: 'Coding knowledge is not required for every SAP module. Functional modules such as FICO, MM and SD focus mainly on business processes and configurations. SAP ABAP is a technical programming course, so familiarity with programming fundamentals is useful.'
    },
    {
      question: 'What is the difference between SAP HCM and SAP SuccessFactors?',
      answer: 'SAP HCM is associated with traditional SAP human resource management processes, including personnel administration, organisational management and payroll. SAP SuccessFactors is a cloud-based HXM solution covering areas such as Employee Central, recruitment, performance and learning management.'
    },
    {
      question: 'Does BM Academy provide online SAP training?',
      answer: 'Yes. BM Academy provides online SAP training with trainer-led sessions, concept explanations and practical learning. Contact the team to confirm the available modules and batch schedules.'
    },
    {
      question: 'Is offline SAP training available?',
      answer: 'Yes. Classroom-based SAP training is available through BM Academy. Contact the training team for the centre address, classroom timings and upcoming batch details.'
    },
    {
      question: 'Will I get practical SAP system experience?',
      answer: 'The training methodology includes SAP system demonstrations, guided exercises and module-based practical assignments. Ask the course advisor about your selected module\'s lab access hours, system availability and project coverage.'
    },
    {
      question: 'Does SAP training include placement assistance?',
      answer: 'BM Academy provides career preparation support, including resume guidance, interview practice and job application assistance. These services help learners prepare for SAP-related opportunities.'
    },
    {
      question: 'What is the difference between an SAP certification and a course completion certificate?',
      answer: 'An SAP certification is a professional credential awarded through SAP\'s official certification process. A course completion certificate is issued by a training institute to acknowledge completion of its training programme. They are different credentials.'
    },
    {
      question: 'What is the difference between SAP S/4HANA and SAP ECC?',
      answer: 'SAP ECC is a traditional SAP ERP platform, while SAP S/4HANA is SAP\'s next-generation ERP suite designed for the SAP HANA database. S/4HANA includes a simplified data model, updated business processes and SAP Fiori-based user experiences.'
    },
    {
      question: 'Can someone from a non-IT background learn SAP?',
      answer: 'Yes. Learners from commerce, finance, business administration, HR and other non-IT backgrounds can explore functional SAP modules. FICO is relevant to finance learners, MM to procurement and inventory, SD to sales operations, and HCM or SuccessFactors to HR professionals.'
    },
    {
      question: 'How do I choose between SAP FICO, MM, SD, ABAP, HCM and SuccessFactors?',
      answer: 'Consider your education, work experience and preferred career area. Finance learners can explore FICO, procurement-focused learners can consider MM, sales professionals can explore SD, IT learners can consider ABAP, and HR professionals can look at HCM or SuccessFactors.'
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
              className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile  font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              SAP Training in Chennai – FICO, MM, SD, ABAP, HCM & SuccessFactors
            </motion.h1>
            <motion.p
              className="text-body md:text-body text-body-mobile md:text-body md:text-body text-body-mobile text-body md:text-body text-body-mobile-mobile text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Build Your SAP Career with Practical, Industry-Oriented Training at BM Academy. Choose from popular SAP modules including SAP FICO, SAP MM, SAP SD, SAP ABAP, SAP HCM and SAP SuccessFactors.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link to="/contact">
                <Button size="lg">Book a Free Demo Class</Button>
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
                Looking for professional SAP training in Chennai to develop your enterprise software skills and prepare for new career opportunities? BM Academy offers structured SAP training for freshers, graduates, working professionals and career switchers.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Our training focuses on how organisations use SAP to manage financial operations, procurement, inventory, sales, human resources and enterprise processes. You will build an understanding of functional and technical workflows while developing practical knowledge relevant to different business environments.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Whether you are interested in finance, manufacturing, procurement, sales, programming or HR technology, you can choose an SAP learning path that matches your background and career goals.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why Choose BM Academy for SAP Training?
          </motion.h2>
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
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile  font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Explore Our SAP Training Courses
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-12">
            {modules.map((module, index) => (
              <motion.div
                key={module.id}
                className="bg-lightBg rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <module.icon className="text-accent mb-4" size={32} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile  font-bold text-midnight mb-2">{module.title}</h3>
                <p className="text-accent text-small-desc font-semibold mb-3">{module.subtitle}</p>
                <p className="text-gray-600 text-small-desc mb-4">{module.description}</p>
                <div className="mb-4">
                  <p className="text-label text-gray-500 mb-2">Key Topics:</p>
                  <div className="flex flex-wrap gap-2">
                    {module.topics.slice(0, 3).map((topic, i) => (
                      <span key={i} className="bg-white px-2 py-1 rounded text-label text-gray-600">{topic}</span>
                    ))}
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-label text-gray-500 mb-1">Sample Project:</p>
                  <p className="text-label text-gray-600">{module.project}</p>
                </div>
                <div>
                  <p className="text-label text-gray-500 mb-1">Suitable For:</p>
                  <p className="text-label text-gray-600">{module.suitable}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            More SAP Courses
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gacard-padding mt-12">
            {additionalCourses.map((course, index) => (
              <motion.div
                key={course.title}
                className="bg-white rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <course.icon className="text-accent mb-4" size={32} />
                <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile  font-bold text-midnight mb-2">{course.title}</h3>
                <p className="text-gray-600 text-small-desc">{course.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Which SAP Module Should You Choose?
          </motion.h2>
          <div className="max-w-5xl mx-auto mt-12">
            <motion.div
              className="overflow-x-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <table className="w-full bg-lightBg rounded-xl overflow-hidden shadow-lg">
                <thead className="bg-midnight text-white">
                  <tr>
                    <th className="px-6 py-4 text-left  font-bold">SAP Module</th>
                    <th className="px-6 py-4 text-left  font-bold">Main Learning Area</th>
                    <th className="px-6 py-4 text-left  font-bold">Suitable Career Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {moduleComparison.map((row, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="px-6 py-4 text-gray-700 font-semibold">{row.module}</td>
                      <td className="px-6 py-4 text-gray-600 text-small-desc">{row.area}</td>
                      <td className="px-6 py-4 text-gray-600 text-small-desc">{row.career}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our SAP Training Methodology
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-12">
            {methodology.map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-white rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <item.icon className="text-accent mb-4" size={32} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile  font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Who Can Join Our SAP Courses?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gacard-padding mt-12">
            {whoCanJoin.map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-lightBg rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GraduationCap className="text-accent mb-3" size={32} />
                <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile  font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Online and Offline SAP Training
          </motion.h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-12">
            <motion.div
              className="bg-white rounded-xl card-padding shadow-lg"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile  font-bold text-midnight mb-4">Online SAP Training</h3>
              <ul className="space-y-3">
                {[
                  'Instructor-led online sessions',
                  'Live concept explanations and demonstrations',
                  'Guided practical learning',
                  'Assignments and exercises',
                  'Trainer interaction and doubt support',
                  'Weekday and weekend batch options'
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
              <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile  font-bold text-midnight mb-4">Offline SAP Training</h3>
              <ul className="space-y-3">
                {[
                  'Classroom-based sessions',
                  'Trainer-led explanations',
                  'Practical system demonstrations',
                  'Guided exercises and assignments',
                  'Direct doubt-clearing support',
                  'Classroom interaction and learning activities'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            ECC vs S/4HANA: What Should SAP Learners Know?
          </motion.h2>
          <div className="max-w-5xl mx-auto mt-12">
            <motion.div
              className="overflow-x-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <table className="w-full bg-lightBg rounded-xl overflow-hidden shadow-lg">
                <thead className="bg-midnight text-white">
                  <tr>
                    <th className="px-6 py-4 text-left  font-bold">Area</th>
                    <th className="px-6 py-4 text-left  font-bold">SAP ECC</th>
                    <th className="px-6 py-4 text-left  font-bold">SAP S/4HANA</th>
                  </tr>
                </thead>
                <tbody>
                  {eccVsS4Hana.map((row, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="px-6 py-4 text-gray-700 font-semibold">{row.area}</td>
                      <td className="px-6 py-4 text-gray-600 text-small-desc">{row.ecc}</td>
                      <td className="px-6 py-4 text-gray-600 text-small-desc">{row.s4hana}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-midnight">
        <div className="container-custom text-center">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Start Your SAP Learning Journey with BM Academy
          </motion.h2>
          <motion.p
            className="text-body md:text-body text-body-mobile md:text-body md:text-body text-body-mobile text-body md:text-body text-body-mobile-mobile text-gray-200 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Whether you are a fresher exploring SAP for the first time or a working professional looking to strengthen your enterprise software skills, BM Academy offers structured training with module-based learning, practical exercises and trainer guidance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact">
              <Button size="lg">Contact BM Academy</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile  font-bold text-midnight text-center mb-12"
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

export default SAPTraining;
