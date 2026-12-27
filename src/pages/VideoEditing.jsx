import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Video, Play, CheckCircle, ArrowRight, Camera, Clock, Users, TrendingUp, Sparkles, Target, Globe } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/forms/EnquiryForm';
import FAQAccordion from '../components/common/FAQAccordion';
import Button from '../components/common/Button';
import TiltCard from '../components/common/TiltCard';


const VideoEditing = () => {
  const shootingServices = [
    { title: 'Business and Corporate Video Shooting', desc: 'A corporate video gives customers, partners and potential employees a better understanding of your organisation. It can introduce your company, explain your services, present your team or show how your business operates.' },
    { title: 'Promotional and Advertisement Video Shooting', desc: 'Promotional videos help businesses introduce offers, announce new services and communicate important product benefits. A clear promotional video can capture attention and encourage viewers to take the next step.' },
    { title: 'Product and Brand Video Shooting', desc: 'Customers often want to see how a product looks, works and fits their needs before making a purchase. Product videos help answer these questions through demonstrations, close-up visuals and feature highlights.' },
    { title: 'Event and Function Video Coverage', desc: 'Business events, workshops, product launches, conferences and institutional functions create moments worth sharing. Video coverage helps preserve these occasions and gives you content to use after the event.' },
    { title: 'Interview and Testimonial Video Shooting', desc: 'People want to understand the experience behind a business, not just its promotional claims. Interviews and customer testimonials can help communicate real experiences, expert opinions and business values.' },
    { title: 'Social Media Reels and Short Video Shooting', desc: 'Short-form videos are useful for sharing product highlights, business updates, behind-the-scenes moments, tips and promotional messages. They can help brands communicate regularly without requiring every video to be a large production.' }
  ];

  const editingServices = [
    { title: 'Social Media Video Editing', desc: 'We edit social media videos by arranging clips, improving the flow, adding suitable text and preparing the final content for the intended platform. The result is designed to make your business message easier to follow.' },
    { title: 'YouTube Video Editing', desc: 'We can help with clip arrangement, unwanted-section removal, audio improvement, titles, transitions and other editing requirements based on the video style for educational videos, product demonstrations, business updates, interviews and long-form presentations.' },
    { title: 'Corporate and Promotional Video Editing', desc: 'We organise the footage, improve transitions, add relevant titles and include supporting visuals where required. The finished video can be prepared for business presentations, websites and digital marketing campaigns.' },
    { title: 'Reels and YouTube Shorts Editing', desc: 'Our Reels video editing and YouTube Shorts editing can include vertical formatting, captions, text overlays, clip selection and audio adjustments. We focus on keeping each video relevant to its audience rather than adding unnecessary effects.' },
    { title: 'Podcast and Interview Video Editing', desc: 'We can help remove unwanted pauses, arrange the conversation, improve audio clarity and prepare selected highlights for social media. This allows businesses and creators to use one recording across multiple content formats.' },
    { title: 'Colour Correction, Audio Enhancement and Motion Graphics', desc: 'Visual and audio quality influence how viewers experience a video. Colour correction helps maintain a consistent appearance, while audio enhancement makes speech easier to hear. Editing can also include motion graphics, animated titles, subtitles, logo placement and simple visual elements.' }
  ];

  const trends = [
    { title: 'Short-Form Videos for Reels and YouTube Shorts', desc: 'Short-form video remains an important format for discovery and brand communication. Businesses can use short videos to introduce products, answer common questions and share useful information.' },
    { title: 'AI-Assisted Video Editing and Production', desc: 'AI tools are becoming part of video production workflows. They can support tasks such as transcription, subtitle creation, basic editing assistance and content planning. However, human review remains important to check accuracy, timing, visual quality and brand suitability.' },
    { title: 'Authentic and Behind-the-Scenes Videos', desc: 'Audiences may connect more easily with content that feels natural and relatable. Team introductions, product preparation, workplace activities and real business processes can help customers understand the people behind a brand.' },
    { title: 'Regional Language Videos and Subtitles', desc: 'Regional language content can help businesses communicate with audiences more comfortably. Tamil videos, clear subtitles and suitable language versions can make business information easier to understand, particularly when serving local customers.' },
    { title: 'Vertical-First and Multi-Platform Formats', desc: 'A video created for YouTube may not work in the same way on Instagram Reels. Businesses should consider aspect ratio, framing, duration and text placement before publishing.' }
  ];

  const industries = [
    'Startups and small businesses',
    'Retail and e-commerce',
    'Restaurants and food businesses',
    'Real estate and construction',
    'Healthcare businesses',
    'Educational institutions',
    'Manufacturing and B2B companies'
  ];

  const locations = [
    { title: 'Video Shooting and Editing in Kallakurichi', desc: 'Businesses in Kallakurichi can use video content to introduce their services, promote products and connect with local customers. We help plan business videos, promotional content, social media Reels and other video requirements based on the project.' },
    { title: 'Video Production Services in Chennai', desc: 'For businesses in Chennai, video requirements can be discussed based on the type of production, location and project scope. Editing and digital video content requirements can also be planned for business promotions and online campaigns.' },
    { title: 'Video Editing Services in Coimbatore', desc: 'Businesses and brands in Coimbatore can approach us for video editing requirements, including promotional videos, corporate content, YouTube videos and short-form social media content. Existing footage can be reviewed to understand the editing requirements.' },
    { title: 'Video Production Services Across India', desc: 'Businesses outside these locations can discuss remote video editing and suitable production arrangements. For on-location shooting, availability and logistics can be confirmed based on the project location and requirements.' }
  ];

  const process = [
    { step: '1', title: 'Understanding Your Requirements', desc: 'We discuss your business, audience, video purpose, preferred platform and expected deliverables.' },
    { step: '2', title: 'Planning the Content', desc: 'We define the main message, video format, script or talking points and basic production requirements.' },
    { step: '3', title: 'Video Shooting', desc: 'The shooting plan is followed according to the agreed location, schedule and project scope.' },
    { step: '4', title: 'Editing and Enhancement', desc: 'Footage is arranged, unnecessary sections are removed and suitable audio, titles, subtitles and visual improvements are added.' },
    { step: '5', title: 'Review and Revisions', desc: 'You review the draft and share feedback within the agreed revision scope.' },
    { step: '6', title: 'Final Delivery', desc: 'The approved video is exported in the agreed format and aspect ratio for its intended use.' }
  ];

  const faqs = [
    {
      question: 'Do you provide video shooting and editing services in Kallakurichi?',
      answer: 'Yes. BalaNex Technologies supports business video requirements in Kallakurichi, including promotional videos, corporate content, product videos and social media videos. The exact shooting plan and deliverables can be discussed based on your project.'
    },
    {
      question: 'Do you provide video editing services without shooting?',
      answer: 'Yes. You can share your existing footage for editing requirements. The footage can be reviewed to understand its quality, duration, intended format and the type of editing needed.'
    },
    {
      question: 'Can you create Instagram Reels and YouTube Shorts?',
      answer: 'Yes. Short-form videos can be planned and edited for Instagram Reels and YouTube Shorts. Requirements may include vertical formatting, captions, text overlays, clip selection and audio adjustments.'
    },
    {
      question: 'Do you provide video production services in Chennai and Coimbatore?',
      answer: 'We support project discussions for clients in Chennai and Coimbatore. Video editing can be coordinated remotely, while on-location shooting arrangements depend on the project location, schedule and availability.'
    },
    {
      question: 'How much do video shooting and editing services cost?',
      answer: 'The cost depends on the type of video, shooting duration, location, editing complexity and number of final deliverables. Refer to the indicative price table or contact BalaNex Technologies for a project-specific quotation.'
    },
    {
      question: 'How long does video editing take?',
      answer: 'The turnaround time depends on video duration, footage quality, editing complexity and the number of revisions. A short social media video may require less time than a detailed corporate or promotional video. The expected timeline can be confirmed after reviewing the project.'
    },
    {
      question: 'Can you create Tamil-language business videos?',
      answer: 'Yes. Tamil-language content can be considered for business introductions, promotional videos, interviews and social media content. Language, subtitles and other requirements can be discussed during planning.'
    },
    {
      question: 'What should I share before starting a video project?',
      answer: 'Share your business details, video objective, target audience, preferred platform, available footage (if any), location and expected deliverables. These details help define the production or editing scope.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <CinematicHero
        title="Video Shooting and Editing Services in Kallakurichi"
        subtitle="Professional Video Production for Your Business"
        description="Looking for professional Video Shooting and Editing Services in Kallakurichi to promote your business, showcase your products or connect with more customers? BalaNex Technologies helps businesses create engaging videos through professional video shooting, creative editing and business-focused visual content."
        heroImage="/images/video-editing-hero.png"
        heroLayout="side"
        imageShape="circle"
      />

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-300 leading-relaxed mb-6">
                A good business video does more than show your products or services. It helps people understand what your business offers, builds trust and gives them a reason to connect with you. Whether you need a promotional video, corporate presentation, product showcase, customer testimonial or social media Reel, the right video can make your message easier to understand and remember.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We provide video shooting and editing solutions for businesses, brands and organisations in Kallakurichi, with project support for clients in Chennai, Coimbatore and across India. From planning the content to editing the final video, our focus is on creating clear, relevant and engaging content that supports your business goals.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="Professional Video Production"
            title="Professional Video Production for Your Business"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              People often prefer watching a short, informative video rather than reading lengthy descriptions. A well-planned video can introduce your business, demonstrate how a product works, explain a service or share a customer experience. However, simply recording a video is not enough. The content needs a clear message, suitable visuals, good audio and proper editing. These elements work together to create a professional result.
            </motion.p>
            <motion.p
              className="text-gray-300 leading-relaxed mt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              At BalaNex Technologies, we approach video production with your audience and purpose in mind. We help you identify what the video should communicate, choose a suitable format and shape the content for the platform where it will be published.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom">
          <SectionHeading
            subtitle="Shooting Services"
            title="Our Video Shooting and Production Services"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {shootingServices.map((service, index) => (
              <TiltCard
                key={service.title}
                delay={index * 0.1}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-yellow-400/30"
              >
                <Camera className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 text-sm">{service.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40">
        <div className="container-custom text-center">
          <SectionHeading
            subtitle="Get Started"
            title="Discuss Your Video Requirements"
          />
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Contact BalaNex Technologies to discuss your video shooting and editing needs in Kallakurichi.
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

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Editing Services"
            title="Our Professional Video Editing Services"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-8">
            {editingServices.map((service, index) => (
              <motion.div
                key={service.title}
                className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300 border border-yellow-400/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Video className="text-accent mb-4" size={32} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile  font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 text-small-desc">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Video Trends"
            title="Video Content Trends Shaping Businesses in 2026"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-8">
            {trends.map((trend, index) => (
              <motion.div
                key={trend.title}
                className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300 border border-yellow-400/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TrendingUp className="text-accent mb-4" size={32} />
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile  font-bold text-white mb-3">{trend.title}</h3>
                <p className="text-gray-300 text-small-desc">{trend.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Industries"
            title="Video Solutions for Different Industries"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gacard-padding max-w-5xl mx-auto mt-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry}
                className="bg-black/60 backdrop-blur-sm rounded-xl card-padding hover:shadow-lg transition-all duration-300 border border-yellow-400/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CheckCircle className="text-accent mb-3" size={24} />
                <h3 className="font-semibold text-white text-body md:text-body text-body-mobile">{industry}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Locations"
            title="Video Shooting and Editing Services in Kallakurichi, Chennai and Coimbatore"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap-desktop md:gap-card-gap-desktop gap-card-gap-mobile mt-8">
            {locations.map((location, index) => (
              <motion.div
                key={location.title}
                className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300 border border-yellow-400/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Globe className="text-accent mb-4" size={32} />
                <h3 className="text-card-h4 md:text-card-h4-tablet text-card-h4-mobile font-bold text-white mb-3">{location.title}</h3>
                <p className="text-gray-300 text-sm">{location.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Process"
            title="Our Video Production Process"
          />
          <div className="max-w-4xl mx-auto mt-8 space-y-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg hover:shadow-xl transition-all duration-300 border border-yellow-400/30"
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
                    <p className="text-gray-300 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Why Video Matters"
            title="Why Professional Video Content Matters for Business Growth"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg border border-yellow-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ul className="space-y-3">
                {[
                  'Explain complex products or services through demonstrations',
                  'Make your brand message easier to understand',
                  'Present your team, workplace and business process',
                  'Support social media marketing and digital advertising',
                  'Provide reusable content for websites, presentations and campaigns',
                  'Help customers make informed decisions through product information and demonstrations'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Why Choose Us"
            title="Why Choose BalaNex Technologies for Video Shooting and Editing?"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-xl card-padding shadow-lg border border-yellow-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ul className="space-y-3">
                {[
                  'Business-focused content: Video concepts are planned around your business goals and target audience',
                  'Shooting and editing support: You can discuss both video production and post-production requirements in one place',
                  'Platform-ready formats: Videos can be prepared according to the intended use, including social media and website formats',
                  'Clear communication: Project requirements, deliverables and revisions can be discussed before production begins',
                  'Content flexibility: We support different formats, from short promotional videos to corporate and product-focused content',
                  'Local business understanding: Our Kallakurichi focus helps us understand the communication needs of local businesses while supporting suitable projects in Chennai, Coimbatore and other parts of India'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Pricing"
            title="Video Shooting and Editing Cost in India"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-gray-300 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              The video shooting and editing cost in India depends on the type of video, shooting duration, equipment requirements, editing complexity and final deliverables. The following table provides indicative budget ranges to help you plan your video project.
            </motion.p>
            <motion.div
              className="overflow-x-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <table className="w-full bg-black/60 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg">
                <thead className="bg-midnight text-white">
                  <tr>
                    <th className="px-6 py-4 text-left  font-bold">Video Production Service</th>
                    <th className="px-6 py-4 text-left  font-bold">Estimated Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Basic Social Media Reel', '₹3,000 – ₹7,000'],
                    ['Professional Instagram Reel', '₹5,000 – ₹12,000'],
                    ['Product Promotional Video', '₹8,000 – ₹20,000'],
                    ['Business Promotional Video', '₹10,000 – ₹25,000'],
                    ['Corporate Video Production', '₹15,000 – ₹40,000'],
                    ['Interview and Testimonial Video', '₹5,000 – ₹15,000'],
                    ['YouTube Video Editing', '₹1,500 – ₹5,000 per video'],
                    ['Reels and YouTube Shorts Editing', '₹500 – ₹2,000 per video'],
                    ['Event Video Coverage', '₹10,000 – ₹30,000 per day'],
                    ['Advanced Video Editing with Motion Graphics', '₹5,000 – ₹15,000 per project']
                  ].map((row, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="px-6 py-4 text-gray-300">{row[0]}</td>
                      <td className="px-6 py-4 text-gray-300 font-semibold">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
            <motion.p
              className="text-gray-300 text-sm mt-4 italic"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              These are indicative budget estimates, not fixed service rates. Actual prices may vary depending on project requirements, production duration, location, equipment, editing complexity and deliverables.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Cost Factors"
            title="Factors That Affect Video Production Cost"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.div
              className="overflow-x-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <table className="w-full bg-black/40 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg">
                <thead className="bg-midnight text-white">
                  <tr>
                    <th className="px-6 py-4 text-left  font-bold">Cost Factor</th>
                    <th className="px-6 py-4 text-left  font-bold">How It Affects the Budget</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Type of Video', 'Reels, product videos, corporate videos and event coverage require different production resources'],
                    ['Shooting Duration', 'Longer recording sessions or multiple shooting days can increase production costs'],
                    ['Location and Travel', 'On-location shooting may involve transportation, equipment movement and additional logistics'],
                    ['Editing Complexity', 'Basic cuts cost less than advanced colour grading, motion graphics, animation and detailed editing'],
                    ['Content Requirements', 'Scriptwriting, subtitles, voiceovers and licensed music can add to the project budget'],
                    ['Number of Videos', 'Producing multiple videos or different versions for social media platforms may require additional editing time']
                  ].map((row, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="px-6 py-4 text-gray-300 font-semibold">{row[0]}</td>
                      <td className="px-6 py-4 text-gray-300 text-sm">{row[1]}</td>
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
          <SectionHeading
            subtitle="Get Started"
            title="Get a Video Production Quote for Your Business"
            description="The right video budget depends on what you want to create and where you plan to publish the content. Before starting, consider your video type, shooting location, expected duration and final deliverables."
            className="text-white"
          />
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/contact">
              <Button size="lg">Request a Video Production Quote</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Conclusion"
            title="Create Engaging Business Videos with BalaNex Technologies"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-gray-300 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Your business has a story worth sharing. The right video can help customers understand what you offer, see your products in action and connect with your brand. Whether you need professional video shooting, promotional content, corporate video production, Reels or video editing, BalaNex Technologies can help you plan a suitable solution.
            </motion.p>
            <motion.p
              className="text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Contact BalaNex Technologies to discuss your video requirements and create content that communicates your business message clearly.
            </motion.p>
          </div>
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

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading
                subtitle="Enquiry"
                title="Ready to Discuss Your Video Requirements?"
                description="Contact BalaNex Technologies today for video shooting and editing services in Kallakurichi."
              />
              <div className="mt-8">
                <Link to="/contact" className="inline-flex items-center text-accent font-medium hover:gap-2 transition-all">
                  Contact Us <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
            <EnquiryForm title="Video Editing Enquiry" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VideoEditing;
