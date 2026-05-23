import React from 'react';
import { motion } from 'framer-motion';

const SkeletonCard = () => {
  return (
    <div className="glass-card rounded-2xl overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-300 dark:bg-gray-700 w-full" />
      <div className="p-6">
        <div className="flex items-center mb-4 space-x-3">
          <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700" />
          <div className="space-y-2">
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-24" />
            <div className="h-2 bg-gray-300 dark:bg-gray-700 rounded w-16" />
          </div>
        </div>
        
        <div className="space-y-3 mt-4">
          <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
          <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
        </div>
        
        <div className="space-y-2 mt-4">
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-4/5" />
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between">
          <div className="flex space-x-4">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-12" />
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-12" />
          </div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
