import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Heart, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';

const BlogCard = ({ blog }) => {
  const formattedDate = format(new Date(blog.createdAt), 'MMM d, yyyy');
  
  // Fallback image if none provided
  const imgUrl = blog.imageUrl || `https://source.unsplash.com/random/800x600/?blog,${blog.categoryName || 'tech'}&sig=${blog.id}`;

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass-card rounded-2xl overflow-hidden flex flex-col h-full transition-shadow hover:shadow-2xl dark:hover:shadow-indigo-900/20 group"
    >
      <Link to={`/blogs/${blog.id}`} className="relative block h-48 overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
        <img 
          src={imgUrl} 
          alt={blog.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }}
        />
        {blog.categoryName && (
          <span className="absolute top-4 left-4 z-20 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-indigo-600 dark:text-indigo-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            {blog.categoryName}
          </span>
        )}
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center mb-4 space-x-2">
          <img 
            src={blog.authorAvatar || `https://ui-avatars.com/api/?name=${blog.authorName}`} 
            alt={blog.authorName} 
            className="w-8 h-8 rounded-full object-cover border border-gray-200 dark:border-gray-700"
          />
          <div className="text-sm">
            <p className="font-medium text-gray-900 dark:text-white">{blog.authorName}</p>
            <p className="text-gray-500 dark:text-gray-400 text-xs">{formattedDate}</p>
          </div>
        </div>
        
        <Link to={`/blogs/${blog.id}`} className="block mt-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {blog.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 flex-grow">
            {blog.excerpt}
          </p>
        </Link>
        
        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Heart size={16} className={`mr-1 ${blog.likedByCurrentUser ? 'fill-red-500 text-red-500' : ''}`} />
              {blog.likeCount}
            </span>
            <span className="flex items-center">
              <MessageSquare size={16} className="mr-1" />
              {blog.commentCount}
            </span>
          </div>
          <span className="flex items-center">
            <Clock size={16} className="mr-1" />
            {blog.readingTime} min read
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
