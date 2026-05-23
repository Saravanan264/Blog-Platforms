import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import api from '../api/axios';
import HeroSection from '../components/HeroSection';
import BlogCard from '../components/BlogCard';
import SkeletonCard from '../components/SkeletonCard';

const HomePage = () => {
  const [trendingBlogs, setTrendingBlogs] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [trendingRes, recentRes] = await Promise.all([
          api.get('/blogs/trending'),
          api.get('/blogs?page=0&size=6')
        ]);
        
        setTrendingBlogs(trendingRes.data.data.slice(0, 3)); // Get top 3 trending
        setRecentBlogs(recentRes.data.data.content);
      } catch (error) {
        console.error('Failed to fetch home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div>
      <HeroSection />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Trending Section */}
        <div className="mb-16">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Trending Now</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">The most loved stories by our community</p>
            </div>
            <Link to="/blogs" className="hidden sm:flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium">
              View all <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {loading ? (
              Array(3).fill(0).map((_, i) => <SkeletonCard key={`trending-skeleton-${i}`} />)
            ) : trendingBlogs.length > 0 ? (
              trendingBlogs.map(blog => (
                <motion.div key={blog.id} variants={itemVariants}>
                  <BlogCard blog={blog} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400">
                No trending blogs found.
              </div>
            )}
          </motion.div>
          <div className="mt-6 sm:hidden text-center">
             <Link to="/blogs" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium">
              View all <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
        </div>

        {/* Recent Posts Section */}
        <div>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Recent Posts</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Discover the latest thoughts and ideas</p>
            </div>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {loading ? (
              Array(6).fill(0).map((_, i) => <SkeletonCard key={`recent-skeleton-${i}`} />)
            ) : recentBlogs.length > 0 ? (
              recentBlogs.map(blog => (
                <motion.div key={blog.id} variants={itemVariants}>
                  <BlogCard blog={blog} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400">
                No recent blogs found.
              </div>
            )}
          </motion.div>
        </div>
        
        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-24 rounded-3xl bg-indigo-600 dark:bg-indigo-900 overflow-hidden relative shadow-2xl"
        >
          {/* Decorative blobs for CTA */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-indigo-500 dark:bg-indigo-800 opacity-50 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-purple-500 dark:bg-purple-800 opacity-50 blur-2xl"></div>
          
          <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-20 flex flex-col items-center text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Ready to share your own story?
            </h2>
            <p className="text-indigo-100 text-lg sm:text-xl max-w-2xl mb-8">
              Join thousands of creators who are already using NexusBlog to reach their audience. It's free and takes less than a minute.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-indigo-600 bg-white hover:bg-indigo-50 transition-colors shadow-lg hover:shadow-xl"
            >
              Create an Account
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;
