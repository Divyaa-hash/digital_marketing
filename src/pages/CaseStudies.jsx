import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle, TrendingUp, Target, ArrowRight, Zap, BarChart3, Users, Award } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CaseStudiesHero from '../components/common/CaseStudiesHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';

const CaseStudies = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <CaseStudiesHero />

      <Helmet>
        <title>Digital Marketing Case Studies | Real Results & Business Growth</title>
        <meta name="description" content="Discover how our digital marketing strategies help businesses generate quality leads, improve online visibility, and increase sales. From Meta Ads lead generation to Google Business Profile optimization, we deliver result-oriented digital marketing solutions." />
        <meta name="keywords" content="Digital Marketing Case Studies, Industrial Lead Generation, Meta Ads Coimbatore, Photography Lead Generation, Google Business Profile Optimization, Social Media Marketing Results" />
      </Helmet>

      {/* Case Studies Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Work"
            title="Success Stories"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-2xl font-bold text-white text-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Real Results • Real Business Growth
            </motion.p>
            <motion.p
              className="text-lg text-gray-200 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Discover how our digital marketing strategies help businesses generate quality leads, improve online visibility, and increase sales. From Meta Ads lead generation to Google Business Profile optimization, we deliver result-oriented digital marketing solutions that help businesses grow online.
            </motion.p>
            <motion.p
              className="text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Our digital marketing case studies showcase campaign performance, affordable advertising strategies, organic lead generation, and customer success stories.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Case Study 01 */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Case Study 01"
            title="Kore Engineering – Industrial Digital Marketing & Lead Generation Success"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-primary font-semibold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              SEO Focus: Digital Marketing for Engineering Companies | Industrial Lead Generation | Meta Ads | Google Business Profile Optimization
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <PremiumCard className="bg-black/60 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-white mb-2">Industry</h4>
                <p className="text-gray-200">Industrial Engineering</p>
              </PremiumCard>
              <PremiumCard className="bg-black/60 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-white mb-2">Client</h4>
                <p className="text-gray-200">Kore Engineering</p>
              </PremiumCard>
              <PremiumCard className="bg-black/60 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-white mb-2">Business Products</h4>
                <p className="text-gray-200">Electric Motors, Pumps & Compressors</p>
              </PremiumCard>
              <PremiumCard className="bg-black/60 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-white mb-2">Services Provided</h4>
                <p className="text-gray-200">Social Media Marketing, Meta Ads Management, Google Business Profile Optimization</p>
              </PremiumCard>
            </div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">About Kore Engineering</h3>
              <p className="text-gray-200 leading-relaxed">
                Kore Engineering specializes in industrial products, including electric motors, pumps, and compressors. The business wanted to strengthen its online presence and attract potential customers searching for industrial equipment. We helped Kore Engineering improve its digital visibility and generate business enquiries through a combination of paid advertising and organic digital marketing strategies.
              </p>
            </motion.div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">The Challenge: Generating Quality Industrial Leads Online</h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                Kore Engineering wanted to reach more potential customers searching for industrial products while keeping advertising costs affordable. The key objectives were:
              </p>
              <ul className="space-y-2 text-gray-200">
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Increase online visibility for industrial products.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Generate enquiries for electric motors, pumps, and compressors.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Improve local Google search visibility.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Generate quality leads with a limited advertising budget.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Increase customer conversions through digital platforms.</li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Our Digital Marketing Strategy</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white mb-2">1. Social Media Marketing for Brand Awareness</h4>
                  <p className="text-gray-200">We managed social media marketing activities to improve the company's online presence, showcase its industrial products, and build brand awareness among potential customers.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">2. Google Business Profile Optimization for Organic Leads</h4>
                  <p className="text-gray-200">We optimized the client's Google Business Profile to improve local search visibility and help potential customers discover the business through Google. Our organic marketing efforts helped generate enquiries through Google Search, including a customer enquiry that converted into an electric motor sale.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">3. Meta Ads Campaign Management for Industrial Lead Generation</h4>
                  <p className="text-gray-200">We created and managed targeted Meta Ads campaigns to generate product enquiries while maintaining an affordable advertising budget. The campaign focused on attracting potential customers interested in industrial pumps and related products.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-md rounded-2xl p-8 mb-8 border border-purple-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Meta Ads Campaign Results</h3>
              <p className="text-primary font-semibold mb-4">Campaign: Pumps Leads Offers 1010</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <TrendingUp className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">73</p>
                  <p className="text-sm text-gray-200">Messaging Conversations</p>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Zap className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">₹386.78</p>
                  <p className="text-sm text-gray-200">Total Ad Spend</p>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Target className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">₹5.30</p>
                  <p className="text-sm text-gray-200">Cost Per Conversation</p>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <BarChart3 className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">10,795</p>
                  <p className="text-sm text-gray-200">Total Impressions</p>
                </div>
              </div>
              <p className="text-gray-200 text-sm mt-4">Source: Meta Ads Manager campaign screenshot.</p>
              <p className="text-gray-200 mt-4">These results demonstrate how targeted Meta advertising can help industrial businesses generate customer conversations at a relatively low cost.</p>
            </motion.div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Organic Digital Marketing Results</h3>
              <ul className="space-y-2 text-gray-200">
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Improved Google Business Profile visibility.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Generated organic enquiries through Google Search.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Converted an organic enquiry into an electric motor sale.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Continued receiving organic enquiries and sales opportunities every month.</li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-md rounded-2xl p-8 mb-8 border border-purple-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Final Results & Business Impact</h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                By combining Meta Ads, Social Media Marketing, and Google Business Profile optimization, we helped Kore Engineering establish a stronger digital presence and generate business opportunities through both paid and organic channels.
              </p>
              <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30">
                <p className="font-bold text-white mb-2">Key Achievement:</p>
                <p className="text-gray-200">Affordable paid advertising, organic lead generation, and successful customer conversions.</p>
                <p className="font-bold text-white mb-2 mt-4">Client Satisfaction:</p>
                <p className="text-gray-200">The client was highly satisfied with our digital marketing services and ongoing results.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Case Study 02 */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Case Study 02"
            title="Photography Business in Coimbatore – Meta Ads Lead Generation Success"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-primary font-semibold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              SEO Focus: Meta Ads Management in Coimbatore | Photography Lead Generation | Facebook & Instagram Ads | Affordable Digital Marketing
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <PremiumCard className="bg-black/60 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-white mb-2">Industry</h4>
                <p className="text-gray-200">Photography & Creative Services</p>
              </PremiumCard>
              <PremiumCard className="bg-black/60 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-white mb-2">Location</h4>
                <p className="text-gray-200">Coimbatore, Tamil Nadu</p>
              </PremiumCard>
              <PremiumCard className="bg-black/60 backdrop-blur-sm rounded-xl p-6 md:col-span-2">
                <h4 className="font-bold text-white mb-2">Service Provided</h4>
                <p className="text-gray-200">Meta Ads Campaign Management</p>
              </PremiumCard>
            </div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">About the Photography Business</h3>
              <p className="text-gray-200 leading-relaxed">
                Our client is a photography business based in Coimbatore that wanted to attract more customers and generate photography service enquiries through Facebook and Instagram advertising. The main objective was to generate quality leads and convert them into customers without spending a large amount on digital advertising.
              </p>
            </motion.div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">The Challenge: Generating Photography Leads on a Low Budget</h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                The client wanted an affordable advertising solution that could reach potential photography customers and generate genuine business enquiries. The main challenges included:
              </p>
              <ul className="space-y-2 text-gray-200">
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Reaching the right photography audience.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Generating quality customer enquiries.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Managing advertising costs effectively.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Converting leads into paying customers.</li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Our Meta Ads Strategy for Photography Lead Generation</h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                We focused entirely on Meta Ads campaign management to achieve the client's lead generation goals. Our approach included:
              </p>
              <ol className="space-y-2 text-gray-200 list-decimal list-inside">
                <li>Identifying the relevant target audience.</li>
                <li>Creating targeted advertising campaigns.</li>
                <li>Setting up lead generation campaigns.</li>
                <li>Monitoring campaign performance.</li>
                <li>Optimizing the campaign to generate enquiries within the available budget.</li>
              </ol>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-md rounded-2xl p-8 mb-8 border border-purple-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Meta Ads Campaign Results</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Zap className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">₹300</p>
                  <p className="text-sm text-gray-200">Total Ad Budget</p>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Users className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">10</p>
                  <p className="text-sm text-gray-200">Leads Generated</p>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <CheckCircle className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-lg font-bold text-white">Converted</p>
                  <p className="text-sm text-gray-200">Lead Conversion</p>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Award className="text-primary mx-auto mb-2" size={24} />
                  <p className="text-lg font-bold text-white">High</p>
                  <p className="text-sm text-gray-200">Client Satisfaction</p>
                </div>
              </div>
              <p className="text-gray-200 mt-4">With just ₹300 in advertising spend, the campaign generated 10 enquiries, helping the photography business acquire new customers.</p>
            </motion.div>

            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Business Impact</h3>
              <p className="text-gray-200 leading-relaxed mb-4">Our Meta Ads strategy helped the client:</p>
              <ul className="space-y-2 text-gray-200">
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Generate 10 photography-related enquiries.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Attract potential customers through paid advertising.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Convert generated leads into customers.</li>
                <li className="flex items-start gap-2"><CheckCircle className="text-primary mt-1 flex-shrink-0" size={16} /> Achieve lead generation results with a limited advertising budget.</li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-md rounded-2xl p-8 mb-8 border border-purple-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Client Testimonial</h3>
              <blockquote className="text-gray-200 italic leading-relaxed border-l-4 border-primary pl-4">
                "I'm really happy with the service provided by your team. They handled our Meta Ads campaign very professionally and helped us get quality leads at a very affordable price. Their response was quick, communication was clear, and they delivered exactly what you promised. I'm genuinely satisfied with your work and would definitely recommend your services."
              </blockquote>
              <p className="text-white font-semibold mt-4">— Kevin, Coimbatore</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-md rounded-2xl p-8 mb-8 border border-purple-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Final Results</h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                This campaign demonstrates how a well-planned Meta Ads strategy can help photography businesses generate customer enquiries and conversions without requiring a large advertising investment.
              </p>
              <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30">
                <p className="font-bold text-white mb-2">Key Achievement:</p>
                <p className="text-gray-200">10 Leads Generated with ₹300 Advertising Spend.</p>
                <p className="font-bold text-white mb-2 mt-4">Client Outcome:</p>
                <p className="text-gray-200">Successful lead generation, customer conversions, and a satisfied client.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Services"
            title="Why Choose Our Digital Marketing Services?"
          />
          <div className="max-w-4xl mx-auto mt-8">
            <motion.p
              className="text-lg text-gray-200 leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              We focus on helping businesses grow through practical and result-oriented digital marketing strategies.
            </motion.p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <motion.div
                  key={index}
                  className="bg-black/60 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle className="text-primary flex-shrink-0" size={20} />
                  <span className="text-gray-200">{service}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black/40 backdrop-blur-sm">
        <div className="container-custom text-center">
          <SectionHeading
            subtitle="Get Started"
            title="Looking for a Digital Marketing Partner to Grow Your Business?"
          />
          <motion.p
            className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Let's create a digital marketing strategy that helps your business reach the right audience, generate quality enquiries, and increase customer conversions.
          </motion.p>
          <Link to="/contact">
            <motion.button
              className="bg-gradient-to-r from-primary via-accent to-secondary text-white px-10 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(107, 33, 168, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              GET IN TOUCH WITH US TODAY!
            </motion.button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
