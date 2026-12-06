import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, GraduationCap, Target, BookOpen, Users, Briefcase, TrendingUp, Award, Globe, MessageSquare, Zap, Database, Code, Users as UsersIcon, Building2, BarChart3, FileText, Play, Settings, Cloud, Lightbulb, Package, ShoppingCart, Warehouse } from 'lucide-react';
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
      title: 'SAP FICO Training in Chennai',
      subtitle: 'Learn SAP Financial Accounting and Controlling',
      icon: BarChart3,
      description: 'SAP FICO combines Financial Accounting (FI) and Controlling (CO) to support an organisation\'s financial management activities. It helps businesses record financial transactions, maintain accounting information, manage assets and analyse costs.',
      topics: ['Financial Accounting (FI)', 'General Ledger Accounting', 'Accounts Payable & Receivable', 'Asset Accounting', 'Financial document processing', 'Basic financial reporting', 'Controlling (CO)', 'Cost element accounting', 'Cost centre accounting', 'Internal orders', 'Profit centre accounting', 'Cost allocation concepts', 'Management reporting fundamentals', 'SAP S/4HANA Finance Coverage', 'Introduction to SAP S/4HANA Finance', 'Overview of the Universal Journal', 'Key differences between traditional FI and S/4HANA Finance', 'Introduction to SAP Fiori applications', 'Basic financial reporting concepts'],
      project: 'Configure a sample company structure and work through financial accounting scenarios involving general ledger postings, vendor invoices, customer payments and financial reporting.',
      suitable: 'Commerce graduates, finance professionals, accounting learners and freshers interested in SAP finance roles.'
    },
    {
      id: 'mm',
      title: 'SAP MM Training in Chennai',
      subtitle: 'Understand Materials Management and Procurement Processes',
      icon: Package,
      description: 'SAP MM (Materials Management) supports purchasing, procurement and inventory-related activities. Organisations use it to manage material records, purchase orders, goods movements and stock information.',
      topics: ['Introduction to SAP MM', 'Overview of procurement processes', 'Organisational structure in SAP MM', 'Material master concepts', 'Vendor master and Business Partner concepts', 'Purchase requisitions', 'Request for quotation', 'Purchase orders', 'Goods receipt and goods issue', 'Inventory management', 'Invoice verification', 'Stock overview and reporting', 'SAP S/4HANA Materials Management Coverage', 'Introduction to SAP S/4HANA logistics', 'Simplified procurement processes', 'Material management changes in S/4HANA', 'Business Partner overview', 'Introduction to Fiori-based procurement applications'],
      project: 'Work through a procurement cycle involving purchase requisition creation, purchase order processing, goods receipt, stock updates and invoice verification.',
      suitable: 'Graduates, procurement professionals, inventory staff and freshers interested in materials management.'
    },
    {
      id: 'sd',
      title: 'SAP SD Training in Chennai',
      subtitle: 'Learn Sales and Distribution Management',
      icon: ShoppingCart,
      description: 'SAP SD (Sales and Distribution) manages important sales-related business processes. It supports customer information, sales orders, delivery processing, shipping and billing.',
      topics: ['Introduction to SAP SD', 'Organisational structure in SAP SD', 'Customer master concepts', 'Material master integration', 'Sales document types', 'Inquiry and quotation', 'Sales order processing', 'Delivery processing', 'Shipping concepts', 'Billing and invoicing', 'Pricing concepts', 'Basic sales reporting', 'SAP S/4HANA Sales Coverage', 'Introduction to SAP S/4HANA Sales', 'Business Partner concepts', 'Changes in sales document processing', 'Simplified sales and logistics workflows', 'Introduction to SAP Fiori sales applications'],
      project: 'Process a sample order-to-cash scenario covering customer information, quotation, sales order, delivery, goods issue and billing.',
      suitable: 'Sales professionals, business graduates, order management professionals and freshers interested in SAP sales processes.'
    },
    {
      id: 'abap',
      title: 'SAP ABAP Training in Chennai',
      subtitle: 'Develop Your Technical Skills in SAP',
      icon: Code,
      description: 'SAP ABAP (Advanced Business Application Programming) is a programming language used to develop and extend applications in SAP environments. It is suitable for learners interested in software development and technical SAP roles.',
      topics: ['Introduction to SAP ABAP', 'ABAP development environment', 'Basic programming concepts', 'Data types and variables', 'Internal tables and structures', 'Control statements and loops', 'Modularisation techniques', 'Reports and basic development', 'Data Dictionary concepts', 'Open SQL fundamentals', 'Debugging fundamentals', 'Introduction to modern ABAP concepts'],
      project: 'Develop a basic ABAP report that retrieves and displays business records, applies selection criteria and demonstrates internal table processing.',
      suitable: 'Computer science graduates, IT professionals, programmers and learners interested in SAP technical roles.'
    },
    {
      id: 'hcm',
      title: 'SAP HCM Training in Chennai',
      subtitle: 'Understand Human Capital Management',
      icon: UsersIcon,
      description: 'SAP HCM (Human Capital Management) supports employee and workforce-related processes within an organisation. It helps businesses manage employee records, organisational structures, time management and payroll-related activities.',
      topics: ['Introduction to SAP HCM', 'Enterprise structure and personnel structure', 'Personnel Administration', 'Employee data management', 'Organisational Management', 'Time Management concepts', 'Payroll fundamentals', 'HR reporting concepts', 'Basic personnel administration processes'],
      project: 'Create a sample employee administration workflow covering organisational assignment, personnel information, employee data updates and basic HR reporting.',
      suitable: 'HR graduates, HR professionals, business administration students and freshers interested in HR technology.'
    },
    {
      id: 'successfactors',
      title: 'SAP SuccessFactors Training in Chennai',
      subtitle: 'Learn Cloud-Based Human Experience Management',
      icon: Cloud,
      description: 'SAP SuccessFactors is a cloud-based human experience management (HXM) solution that supports employee and talent management processes. Organisations use its applications to manage employee information, recruitment, performance, learning and other HR activities.',
      topics: ['Introduction to SAP SuccessFactors', 'Overview of cloud-based HR solutions', 'Employee Central fundamentals', 'Employee data and organisational information', 'Recruitment management concepts', 'Performance and Goals Management', 'Learning Management concepts', 'Compensation Management overview', 'HR processes and reporting fundamentals', 'HCM to SuccessFactors: Understanding the Transition', 'Traditional SAP HCM environments and SAP SuccessFactors serve related HR management needs through different technology approaches. Many organisations use cloud-based SuccessFactors applications as part of their HR transformation strategy. Learners should understand the differences between traditional HR administration processes and cloud-based HR management. Employee Central, talent management and integration concepts are useful starting points when exploring this transition.'],
      project: 'Work through a sample employee lifecycle scenario covering employee information, organisational assignments, recruitment concepts and performance management workflows.',
      suitable: 'HR professionals, HR graduates, recruiters and learners interested in cloud-based HR solutions.'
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
              className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed"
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
              <p className="text-gray-700 leading-relaxed mb-6">
                Whether you are interested in finance, manufacturing, procurement, sales, programming or HR technology, you can choose an SAP learning path that matches your background and career goals.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Start with the right SAP module and build your skills with BM Academy.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/contact"><Button size="sm">Book a Free Demo Class</Button></Link>
                <Link to="/contact"><Button variant="outline" size="sm">Download SAP Course Syllabus</Button></Link>
                <Link to="/contact"><Button variant="outline" size="sm">Talk to a Course Advisor</Button></Link>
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
            Why BM Academy?
          </motion.h2>
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-700 leading-relaxed mb-6">
                Choosing an SAP training institute is an important decision. You need a learning environment that provides clear course information, practical exposure and guidance throughout your training.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                BM Academy focuses on the following training elements:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Multiple SAP specialisations: Explore functional, technical and HR-focused SAP courses through one training provider.</li>
                <li>Defined module curriculum: Follow a structured syllabus covering essential concepts, configurations and business workflows.</li>
                <li>SAP system practice: Develop familiarity with SAP navigation and module-related activities through guided exercises.</li>
                <li>S/4HANA learning coverage: Understand relevant S/4HANA concepts in FICO, MM and SD.</li>
                <li>Project-oriented learning: Practise applying module knowledge through assignments and sample business scenarios.</li>
                <li>Career-focused preparation: Receive guidance on presenting your SAP skills, practical experience and project knowledge during interviews.</li>
                <li>Flexible learning options: Choose online or classroom training based on your preferred learning mode and available batches.</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-lightBg">
        <div className="container-custom">
          <motion.h2
            className="text course-sub-h3 md:text-course-sub-h3-tablet text-course-sub-h3-mobile font-bold text-midnight text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Training details at a glance
          </motion.h2>
          <div className="max-w-4xl mx-auto bg-white rounded-2xl card-padding shadow-lg">
            <table className="w-full">
              <tbody>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">SAP Modules</td>
                  <td className="py-4 text-gray-600">FICO, MM, SD, ABAP, HCM, SuccessFactors and additional modules</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Batch Size</td>
                  <td className="py-4 text-gray-600">Contact for details</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">SAP Lab Access</td>
                  <td className="py-4 text-gray-600">Contact for details</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Live Project Count</td>
                  <td className="py-4 text-gray-600">Contact for details</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Training Mode</td>
                  <td className="py-4 text-gray-600">Online and offline</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-midnight">Practical Training</td>
                  <td className="py-4 text-gray-600">Guided exercises and module-based projects</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-midnight">Career Support</td>
                  <td className="py-4 text-gray-600">Resume and interview preparation</td>
                </tr>
              </tbody>
            </table>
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
            SAP Course Highlights
          </motion.h2>
          <div className="max-w-4xl mx-auto bg-white rounded-2xl card-padding shadow-lg">
            <table className="w-full">
              <tbody>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">SAP Specialisations</td>
                  <td className="py-4 text-gray-600">FICO, MM, SD, ABAP, HCM and SuccessFactors</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Additional Courses</td>
                  <td className="py-4 text-gray-600">PP, WM, Basis, BTP and Analytics Cloud</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Training Level</td>
                  <td className="py-4 text-gray-600">Beginner to advanced, according to the selected module</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Suitable For</td>
                  <td className="py-4 text-gray-600">Freshers, graduates and working professionals</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Learning Method</td>
                  <td className="py-4 text-gray-600">Concept-based and practical training</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">SAP Versions</td>
                  <td className="py-4 text-gray-600">Relevant ECC and S/4HANA concepts</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Practical Learning</td>
                  <td className="py-4 text-gray-600">System exercises and business scenarios</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Project Training</td>
                  <td className="py-4 text-gray-600">Module-based practical projects</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 font-semibold text-midnight">Training Mode</td>
                  <td className="py-4 text-gray-600">Online and offline</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-midnight">Career Support</td>
                  <td className="py-4 text-gray-600">Resume preparation and interview guidance</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-midnight">Certification</td>
                  <td className="py-4 text-gray-600">Course completion certificate details available from the institute</td>
                </tr>
              </tbody>
            </table>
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
            Explore Our SAP Training Courses
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            BM Academy offers different SAP learning paths to help you specialise in a particular business function or technical area. Explore the available modules, understand their applications and select the course that matches your education and career interests.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile">
            {modules.map((module, index) => (
              <motion.div
                key={module.id}
                className="bg-lightBg rounded-2xl card-padding hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <module.icon className="text-accent mb-4" size={40} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2 group-hover:text-accent transition-colors">{module.title}</h3>
                <p className="text-accent font-medium text-small-desc mb-3">{module.subtitle}</p>
                <p className="text-gray-600 text-small-desc mb-4 line-clamp-2">{module.description}</p>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-midnight mb-2">Course Curriculum:</p>
                  <ul className="space-y-1 text-xs text-gray-600">
                    {module.topics.slice(0, 4).map((topic, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="text-accent mr-2 mt-0.5 flex-shrink-0" size={12} />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-gray-500 mb-2"><strong>Sample Project:</strong> {module.project}</p>
                <p className="text-sm text-gray-500 mb-4"><strong>Suitable For:</strong> {module.suitable}</p>
                <Link to="/contact">
                  <Button size="sm">Explore {module.id === 'successfactors' ? 'SAP SuccessFactors Training' : module.title.split('Training')[0]}: Learn more</Button>
                </Link>
              </motion.div>
            ))}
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
            More SAP Courses
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Along with our core SAP training programmes, BM Academy provides additional learning options for learners interested in production, warehouse operations, technical administration, cloud development and business analytics.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile">
            {additionalCourses.map((course, index) => (
              <motion.div
                key={course.title}
                className="bg-white rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <course.icon className="text-accent mb-4" size={32} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2">{course.title}</h3>
                <p className="text-gray-600 text-small-desc">{course.desc}</p>
                <Link to="/contact">
                  <Button size="sm">Learn more: {course.title}</Button>
                </Link>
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
            Which SAP Module Should You Choose?
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Not sure which SAP course is right for your career? Start by understanding the type of work involved in each module.
          </p>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg">
              <thead>
                <tr className="bg-midnight text-white">
                  <th className="py-3 px-4 text-left">SAP Module</th>
                  <th className="py-3 px-4 text-left">Main Learning Area</th>
                  <th className="py-3 px-4 text-left">Suitable Career Interest</th>
                </tr>
              </thead>
              <tbody>
                {moduleComparison.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4 font-medium text-midnight">{item.module}</td>
                    <td className="py-3 px-4 text-gray-600">{item.area}</td>
                    <td className="py-3 px-4 text-gray-600">{item.career}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mt-8">
            Your educational background, existing experience and career interests can help determine the right module. For example, commerce graduates can explore FICO, procurement professionals can consider MM, sales professionals can explore SD and IT graduates can consider ABAP or Basis. HR professionals can look at HCM and SuccessFactors.
          </p>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8">
            You can also speak with a course advisor to understand the syllabus and prerequisites before selecting a programme.
          </p>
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
            Our SAP Training Methodology
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Learning SAP requires more than understanding definitions and module features. You should become familiar with system navigation, business processes and practical activities.
          </p>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Our training methodology combines concept explanations, trainer demonstrations, guided practice and module-based assignments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile">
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
            Sample SAP Training Projects
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Practical projects help learners connect SAP concepts with business requirements. The following are sample project areas that can be included in module-based training.
          </p>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg">
              <thead>
                <tr className="bg-midnight text-white">
                  <th className="py-3 px-4 text-left">SAP Module</th>
                  <th className="py-3 px-4 text-left">Sample Project Area</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium text-midnight">SAP FICO</td>
                  <td className="py-3 px-4 text-gray-600">Financial postings, vendor payments and financial reporting</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium text-midnight">SAP MM</td>
                  <td className="py-3 px-4 text-gray-600">Procurement cycle and inventory management</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium text-midnight">SAP SD</td>
                  <td className="py-3 px-4 text-gray-600">Sales order, delivery and billing process</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium text-midnight">SAP ABAP</td>
                  <td className="py-3 px-4 text-gray-600">Custom reports and data processing</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium text-midnight">SAP HCM</td>
                  <td className="py-3 px-4 text-gray-600">Employee administration and organisational management</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-midnight">SAP SuccessFactors</td>
                  <td className="py-3 px-4 text-gray-600">Employee lifecycle and talent management</td>
                </tr>
              </tbody>
            </table>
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
            Who Can Join Our SAP Courses?
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Our SAP courses in Chennai are designed for learners from different educational and professional backgrounds.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile">
            {whoCanJoin.map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-white rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y:20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-2">{item.title}</h3>
                <p className="text-gray-600 text-small-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mt-8">
            You do not need an IT degree to explore every SAP module. Functional SAP courses focus on business processes, while technical programmes such as ABAP involve programming concepts.
          </p>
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
            Online and Offline SAP Training
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Choose a training mode that fits your schedule and learning preference. Both options focus on trainer-led learning and practical understanding.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile max-w-4xl mx-auto">
            <motion.div
              className="bg-lightBg rounded-2xl card-padding shadow-lg"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Online SAP Training</h3>
              <p className="text-gray-600 text-small-desc mb-4">Online SAP training is suitable for learners who prefer attending classes remotely.</p>
              <ul className="space-y-2 text-gray-600 text-small-desc">
                <li>• Instructor-led online sessions</li>
                <li>• Live concept explanations and demonstrations</li>
                <li>• Guided practical learning</li>
                <li>Assignments and exercises</li>
                <li>Trainer interaction and doubt support</li>
                <li>Weekday and weekend batch options, based on availability</li>
              </ul>
            </motion.div>
            <motion.div
              className="bg-lightBg rounded-2xl card-padding shadow-lg"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Offline SAP Training</h3>
              <p className="text-gray-600 text-small-desc mb-4">Classroom training provides opportunities for direct trainer interaction and structured learning.</p>
              <ul className="space-y-2 text-gray-600 text-small-desc">
                <li>• Classroom-based sessions</li>
                <li>Trainer-led explanations</li>
                <li>Practical system demonstrations</li>
                <li>Guided exercises and assignments</li>
                <li>Direct doubt-clearing support</li>
                <li>Classroom interaction and learning activities</li>
              </ul>
            </motion.div>
          </div>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mt-8">
            Choose your preferred learning mode and ask about the next available batch.
          </p>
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
            ECC vs S/4HANA: What Should SAP Learners Know?
          </motion.h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            SAP ECC and SAP S/4HANA are enterprise software platforms used to manage business operations. Understanding their differences helps learners recognise how SAP technology has evolved.
          </p>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg">
              <thead>
                <tr className="bg-midnight text-white">
                  <th className="py-3 px-4 text-left">Area</th>
                  <th className="py-3 px-4 text-left">SAP ECC</th>
                  <th className="py-3 px-4 text-left">SAP S/4HANA</th>
                </tr>
              </thead>
              <tbody>
                {eccVsS4Hana.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4 font-medium text-midnight">{item.area}</td>
                    <td className="py-3 px-4 text-gray-600">{item.ecc}</td>
                    <td className="py-3 px-4 text-gray-600">{item.s4hana}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 max-w-4xl mx-auto mt-8">
            <strong>What should learners focus on?</strong>
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 max-w-4xl mx-auto">
            <li>Understand the foundational business processes used in ECC.</li>
            <li>Learn how S/4HANA changes relevant business workflows.</li>
            <li>Explore S/4HANA Finance for FICO.</li>
            <li>Understand simplified procurement and inventory processes for MM.</li>
            <li>Explore S/4HANA Sales and logistics concepts for SD.</li>
            <li>Become familiar with SAP Fiori navigation and application basics.</li>
          </ul>
          <p className="text-gray-700 max-w-4xl mx-auto mt-6">
            Learning both foundational ERP concepts and relevant S/4HANA developments helps learners understand traditional and modern SAP environments.
          </p>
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
            Frequently Asked Questions About SAP Training in Chennai
          </motion.h2>
          <div className="max-w-4xl mx-auto">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-midnight via-secondary to-accent">
        <div className="container-custom text-center">
          <motion.h2
            className="text-hero-h1 md:text-hero-h1-tablet text-hero-h1-mobile font-bold text-white mb-6"
            initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Start Your SAP Learning Journey with BM Academy
          </motion.h2>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Choosing the right SAP module can help you develop specialised knowledge in finance, procurement, sales, programming, manufacturing or human resource management.
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Whether you are a fresher exploring SAP for the first time or a working professional looking to strengthen your enterprise software skills, BM Academy offers structured training with module-based learning, practical exercises and trainer guidance.
          </motion.p>
          <motion.p
            className="text-body md:text-body text-body-mobile text-gray-200 mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay:0.4 }}
          >
            Explore SAP FICO, SAP MM, SAP SD, SAP ABAP, SAP HCM and SAP SuccessFactors training in Chennai. Discuss your preferred module, understand the syllabus and select a learning schedule that matches your goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/contact">
              <Button size="lg">Book Your Free Demo Class</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SAPTraining;
