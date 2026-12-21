import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Calendar, ArrowRight, Filter } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BlogHero from '../components/common/BlogHero';
import PremiumCard from '../components/common/PremiumCard';
import SectionHeading from '../components/common/SectionHeading';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Digital Marketing Guides', 'SEO Tips', 'Google Ads', 'Meta Ads', 'AI Tools', 'Business Growth', 'Career Development'];

  const articles = [
    {
      id: 1,
      title: 'Getting Started with Digital Marketing: A Complete Guide',
      excerpt: 'Learn the fundamentals of digital marketing and how to create an effective strategy for your business.',
      category: 'Digital Marketing Guides',
      date: '2024-01-15',
      readTime: '8 min read'
    },
    {
      id: 2,
      title: 'SEO Best Practices for 2024',
      excerpt: 'Discover the latest SEO techniques to improve your search engine rankings and drive organic traffic.',
      category: 'SEO Tips',
      date: '2024-01-10',
      readTime: '6 min read'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <BlogHero />
      
      {/* Blog Section */}
      <section className="section-padding bg-black/50 backdrop-blur-sm">
        <div className="container-custom">
          <SectionHeading
            subtitle="Insights"
            title="Latest Articles"
          />
          <div className="max-w-4xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-purple-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary to-accent text-white'
                    : 'bg-white text-gray-700 border border-purple-200 hover:border-primary'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <PremiumCard key={article.id} delay={index * 0.1} className="bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-purple-100">
                <div className="p-6">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{article.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{article.title}</h3>
                  <p className="text-gray-700 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
