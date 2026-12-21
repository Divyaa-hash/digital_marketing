import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle, TrendingUp, Target, ArrowRight, MessageSquare, Zap } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CinematicHero from '../components/common/CinematicHero';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import ScrollTriggerSection from '../components/common/ScrollTriggerSection';

const CaseStudies = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Digital Marketing Case Studies | Real Results & Business Growth</title>
        <meta name="description" content="Discover how our digital marketing strategies help businesses generate quality leads, improve online visibility, and increase sales. Real results from Meta Ads, SEO, and Google Business Profile optimization." />
        <meta name="keywords" content="Digital Marketing Case Studies, Industrial Lead Generation, Meta Ads Coimbatore, Photography Lead Generation, Google Business Profile Optimization, Social Media Marketing Results" />
      </Helmet>
      <Header />
      <CinematicHero
        title="DIGITAL MARKETING CASE STUDIES"
        subtitle="Real Results • Real Business Growth"
        description="Discover how our digital marketing strategies help businesses generate quality leads, improve online visibility, and increase sales. From Meta Ads lead generation to Google Business Profile optimization, we deliver result-oriented digital marketing solutions that help businesses grow online."
        heroLayout="center"
      />

      <section className="section-padding bg-black/60 backdrop-blur-sm">
        <div className="container-custom">
          <ScrollTriggerSection animation="fade-up" delay={0.2}>
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
                Our digital marketing case studies showcase campaign performance, affordable advertising strategies, organic lead generation, and customer success stories.
              </p>
            </div>
          </ScrollTriggerSection>

          {/* Case Study 01: Kore Engineering */}
          <ScrollTriggerSection direction="up" delay={0.3}>
            <div className="bg-black/70 backdrop-blur-sm rounded-2xl card-padding lg:p-12 mb-16">
              <div className="mb-8">
              <span className="px-4 py-2 bg-accent/10 text-accent text-label font-semibold rounded-full mb-4 inline-block">
                Case Study 01
              </span>
              <h2 className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight mb-3">
                Kore Engineering – Industrial Digital Marketing & Lead Generation Success
              </h2>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                SEO Focus: Digital Marketing for Engineering Companies | Industrial Lead Generation | Meta Ads | Google Business Profile Optimization
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <TiltCard className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <p className="text-label text-gray-500 mb-1">Industry</p>
                <p className="font-semibold text-midnight">Industrial Engineering</p>
              </TiltCard>
              <TiltCard className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <p className="text-label text-gray-500 mb-1">Client</p>
                <p className="font-semibold text-midnight">Kore Engineering</p>
              </TiltCard>
              <TiltCard className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <p className="text-label text-gray-500 mb-1">Business Products</p>
                <p className="font-semibold text-midnight">Electric Motors, Pumps & Compressors</p>
              </TiltCard>
              <TiltCard className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <p className="text-label text-gray-500 mb-1">Services Provided</p>
                <p className="font-semibold text-midnight text-small-desc">Social Media Marketing, Meta Ads, Google Business Profile</p>
              </TiltCard>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <MessageSquare className="mr-2 text-accent" size={24} />
                  About Kore Engineering
                </h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile">
                  Kore Engineering specializes in industrial products, including electric motors, pumps, and compressors. The business wanted to strengthen its online presence and attract potential customers searching for industrial equipment. We helped Kore Engineering improve its digital visibility and generate business enquiries through a combination of paid advertising and organic digital marketing strategies.
                </p>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <Target className="mr-2 text-accent" size={24} />
                  The Challenge: Generating Quality Industrial Leads Online
                </h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-4">
                  Kore Engineering wanted to reach more potential customers searching for industrial products while keeping advertising costs affordable. The key objectives were:
                </p>
                <ul className="list-disc list-inside text-gray-700 text-body md:text-body text-body-mobile space-y-2">
                  <li>Increase online visibility for industrial products.</li>
                  <li>Generate enquiries for electric motors, pumps, and compressors.</li>
                  <li>Improve local Google search visibility.</li>
                  <li>Generate quality leads with a limited advertising budget.</li>
                  <li>Increase customer conversions through digital platforms.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <Zap className="mr-2 text-accent" size={24} />
                  Our Digital Marketing Strategy
                </h3>
                <div className="space-y-4">
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
                    <h4 className="font-semibold text-midnight mb-2">1. Social Media Marketing for Brand Awareness</h4>
                    <p className="text-gray-600 text-body md:text-body text-body-mobile">
                      We managed social media marketing activities to improve the company's online presence, showcase its industrial products, and build brand awareness among potential customers.
                    </p>
                  </div>
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
                    <h4 className="font-semibold text-midnight mb-2">2. Google Business Profile Optimization for Organic Leads</h4>
                    <p className="text-gray-600 text-body md:text-body text-body-mobile">
                      We optimized the client's Google Business Profile to improve local search visibility and help potential customers discover the business through Google. Our organic marketing efforts helped generate enquiries through Google Search, including a customer enquiry that converted into an electric motor sale.
                    </p>
                  </div>
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
                    <h4 className="font-semibold text-midnight mb-2">3. Meta Ads Campaign Management for Industrial Lead Generation</h4>
                    <p className="text-gray-600 text-body md:text-body text-body-mobile">
                      We created and managed targeted Meta Ads campaigns to generate product enquiries while maintaining an affordable advertising budget. The campaign focused on attracting potential customers interested in industrial pumps and related products.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <TrendingUp className="mr-2 text-accent" size={24} />
                  Meta Ads Campaign Results
                </h3>
                <div className="bg-gradient-to-br from-accent/10 to-secondary/10 rounded-xl p-6">
                  <p className="font-semibold text-midnight mb-4">Campaign: Pumps Leads Offers 1010</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Messaging Conversations</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">73</p>
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Total Advertising Spend</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">₹386.78</p>
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Cost Per Conversation</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">₹5.30</p>
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Total Impressions</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">10,795</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-small-desc mt-4 italic">Source: Meta Ads Manager campaign screenshot.</p>
                  <p className="text-gray-700 text-body md:text-body text-body-mobile mt-4">
                    These results demonstrate how targeted Meta advertising can help industrial businesses generate customer conversations at a relatively low cost.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <CheckCircle className="mr-2 text-accent" size={24} />
                  Organic Digital Marketing Results
                </h3>
                <ul className="list-disc list-inside text-gray-700 text-body md:text-body text-body-mobile space-y-2">
                  <li>Improved Google Business Profile visibility.</li>
                  <li>Generated organic enquiries through Google Search.</li>
                  <li>Converted an organic enquiry into an electric motor sale.</li>
                  <li>Continued receiving organic enquiries and sales opportunities every month.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Final Results & Business Impact</h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-4">
                  By combining Meta Ads, Social Media Marketing, and Google Business Profile optimization, we helped Kore Engineering establish a stronger digital presence and generate business opportunities through both paid and organic channels.
                </p>
                <div className="bg-midnight rounded-lg p-6 text-white">
                  <p className="font-semibold mb-2">Key Achievement:</p>
                  <p className="text-gray-200">Affordable paid advertising, organic lead generation, and successful customer conversions.</p>
                  <p className="font-semibold mt-4 mb-2">Client Satisfaction:</p>
                  <p className="text-gray-200">The client was highly satisfied with our digital marketing services and ongoing results.</p>
                </div>
              </div>
            </div>
            </div>
          </ScrollTriggerSection>

          {/* Case Study 02: Photography Business */}
          <ScrollTriggerSection direction="up" delay={0.4}>
            <div className="bg-black/70 backdrop-blur-sm rounded-2xl card-padding lg:p-12 mb-16">
              <div className="mb-8">
              <span className="px-4 py-2 bg-accent/10 text-accent text-label font-semibold rounded-full mb-4 inline-block">
                Case Study 02
              </span>
              <h2 className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-midnight mb-3">
                Photography Business in Coimbatore – Meta Ads Lead Generation Success
              </h2>
              <p className="text-gray-600 text-body md:text-body text-body-mobile">
                SEO Focus: Meta Ads Management in Coimbatore | Photography Lead Generation | Facebook & Instagram Ads | Affordable Digital Marketing
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <TiltCard className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <p className="text-label text-gray-500 mb-1">Industry</p>
                <p className="font-semibold text-midnight">Photography & Creative Services</p>
              </TiltCard>
              <TiltCard className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <p className="text-label text-gray-500 mb-1">Location</p>
                <p className="font-semibold text-midnight">Coimbatore, Tamil Nadu</p>
              </TiltCard>
              <TiltCard className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <p className="text-label text-gray-500 mb-1">Service Provided</p>
                <p className="font-semibold text-midnight">Meta Ads Campaign Management</p>
              </TiltCard>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <MessageSquare className="mr-2 text-accent" size={24} />
                  About the Photography Business
                </h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile">
                  Our client is a photography business based in Coimbatore that wanted to attract more customers and generate photography service enquiries through Facebook and Instagram advertising. The main objective was to generate quality leads and convert them into customers without spending a large amount on digital advertising.
                </p>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <Target className="mr-2 text-accent" size={24} />
                  The Challenge: Generating Photography Leads on a Low Budget
                </h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-4">
                  The client wanted an affordable advertising solution that could reach potential photography customers and generate genuine business enquiries. The main challenges included:
                </p>
                <ul className="list-disc list-inside text-gray-700 text-body md:text-body text-body-mobile space-y-2">
                  <li>Reaching the right photography audience.</li>
                  <li>Generating quality customer enquiries.</li>
                  <li>Managing advertising costs effectively.</li>
                  <li>Converting leads into paying customers.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <Zap className="mr-2 text-accent" size={24} />
                  Our Meta Ads Strategy for Photography Lead Generation
                </h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-4">
                  We focused entirely on Meta Ads campaign management to achieve the client's lead generation goals. Our approach included:
                </p>
                <ol className="list-decimal list-inside text-gray-700 text-body md:text-body text-body-mobile space-y-2">
                  <li>Identifying the relevant target audience.</li>
                  <li>Creating targeted advertising campaigns.</li>
                  <li>Setting up lead generation campaigns.</li>
                  <li>Monitoring campaign performance.</li>
                  <li>Optimizing the campaign to generate enquiries within the available budget.</li>
                </ol>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4 flex items-center">
                  <TrendingUp className="mr-2 text-accent" size={24} />
                  Meta Ads Campaign Results
                </h3>
                <div className="bg-gradient-to-br from-accent/10 to-secondary/10 rounded-xl p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Total Advertising Budget</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">₹300</p>
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Leads Generated</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">10</p>
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Lead Conversion</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">✓ Success</p>
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-label text-gray-500 mb-1">Client Satisfaction</p>
                      <p className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-accent">High</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-body md:text-body text-body-mobile mt-4">
                    With just ₹300 in advertising spend, the campaign generated 10 enquiries, helping the photography business acquire new customers.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Business Impact</h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-4">
                  Our Meta Ads strategy helped the client:
                </p>
                <ul className="list-disc list-inside text-gray-700 text-body md:text-body text-body-mobile space-y-2">
                  <li>Generate 10 photography-related enquiries.</li>
                  <li>Attract potential customers through paid advertising.</li>
                  <li>Convert generated leads into customers.</li>
                  <li>Achieve lead generation results with a limited advertising budget.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Client Testimonial</h3>
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6 border-l-4 border-accent">
                  <p className="text-gray-700 text-body md:text-body text-body-mobile italic mb-4">
                    "I'm really happy with the service provided by your team. They handled our Meta Ads campaign very professionally and helped us get quality leads at a very affordable price.
                  </p>
                  <p className="text-gray-700 text-body md:text-body text-body-mobile italic mb-4">
                    Their response was quick, communication was clear, and they delivered exactly what you promised. I'm genuinely satisfied with your work and would definitely recommend your services."
                  </p>
                  <p className="text-gray-600 text-small-desc font-semibold">— Kevin, Coimbatore</p>
                </div>
              </div>

              <div>
                <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-midnight mb-4">Final Results</h3>
                <p className="text-gray-700 text-body md:text-body text-body-mobile mb-4">
                  This campaign demonstrates how a well-planned Meta Ads strategy can help photography businesses generate customer enquiries and conversions without requiring a large advertising investment.
                </p>
                <div className="bg-midnight rounded-lg p-6 text-white">
                  <p className="font-semibold mb-2">Key Achievement:</p>
                  <p className="text-gray-200">10 Leads Generated with ₹300 Advertising Spend.</p>
                  <p className="font-semibold mt-4 mb-2">Client Outcome:</p>
                  <p className="text-gray-200">Successful lead generation, customer conversions, and a satisfied client.</p>
                </div>
              </div>
            </div>
            </div>
          </ScrollTriggerSection>

          {/* Why Choose Us Section */}
          <ScrollTriggerSection direction="up" delay={0.5}>
            <SectionHeading
              subtitle="Our Expertise"
              title="Why Choose Our Digital Marketing Services?"
            />
          </ScrollTriggerSection>
          <ScrollTriggerSection direction="up" delay={0.6}>
            <div className="prose prose-lg max-w-none mb-8">
              <p className="text-gray-700 text-body md:text-body text-body-mobile mb-6">
                We focus on helping businesses grow through practical and result-oriented digital marketing strategies.
              </p>
            </div>
          </ScrollTriggerSection>
          <ScrollTriggerSection direction="up" delay={0.7}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              'Search Engine Optimization (SEO)',
              'Social Media Marketing (SMM)',
              'Meta Ads Management',
              'Google Business Profile Optimization',
              'Lead Generation Campaigns',
              'Facebook and Instagram Advertising',
              'Local SEO Services',
              'Digital Marketing for Small Businesses'
            ].map((service, index) => (
              <TiltCard key={index} delay={index * 0.05} className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-center">
                <p className="text-body md:text-body text-body-mobile text-midnight font-medium">{service}</p>
              </TiltCard>
            ))}
          </div>
          </ScrollTriggerSection>

          {/* CTA Section */}
          <ScrollTriggerSection direction="up" delay={0.8}>
            <div className="bg-gradient-to-br from-midnight via-secondary to-midnight rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-section-h2 md:text-section-h2-tablet text-section-h2-mobile font-bold text-white mb-4">
                Looking for a Digital Marketing Partner to Grow Your Business?
              </h2>
              <p className="text-body md:text-body text-body-mobile text-gray-200 mb-8 max-w-3xl mx-auto">
                Let's create a digital marketing strategy that helps your business reach the right audience, generate quality enquiries, and increase customer conversions.
              </p>
              <Link to="/contact">
                <button className="bg-gradient-to-r from-accent to-lightAccent text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/30 hover:scale-105 transition-all inline-flex items-center gap-2">
                  GET IN TOUCH WITH US TODAY!
                  <ArrowRight size={20} />
                </button>
              </Link>
            </div>
          </ScrollTriggerSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
