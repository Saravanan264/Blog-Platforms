import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import BlogCard from '../components/BlogCard';
import SkeletonCard from '../components/SkeletonCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import Pagination from '../components/Pagination';

const BlogFeedPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination & Filtering state
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Fetch categories only once
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories');
        setCategories(response.data.data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        let url = `/blogs?page=${currentPage}&size=9`;
        if (searchTerm) url += `&search=${encodeURIComponent(searchTerm)}`;
        if (selectedCategory) url += `&categoryId=${selectedCategory}`;
        
        const response = await api.get(url);
        setBlogs(response.data.data.content);
        setTotalPages(response.data.data.totalPages);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage, searchTerm, selectedCategory]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(0); // Reset to first page on search
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(0); // Reset to first page on category change
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">Explore <span className="text-gradient">Blogs</span></h1>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="w-full md:w-1/3">
            <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
          </div>
          
          <div className="w-full md:w-2/3 md:flex md:justify-end">
            <CategoryFilter 
              categories={categories} 
              selectedCategory={selectedCategory} 
              onSelectCategory={handleCategorySelect} 
            />
          </div>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {loading ? (
          Array(9).fill(0).map((_, i) => <SkeletonCard key={`blog-skeleton-${i}`} />)
        ) : blogs.length > 0 ? (
          blogs.map(blog => (
            <motion.div key={blog.id} variants={itemVariants}>
              <BlogCard blog={blog} />
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No blogs found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              We couldn't find any blogs matching your search criteria. Try adjusting your filters.
            </p>
            {(searchTerm || selectedCategory) && (
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCategory(null); }}
                className="mt-4 text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </motion.div>

      {!loading && blogs.length > 0 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={setCurrentPage} 
        />
      )}
    </div>
  );
};

export default BlogFeedPage;
