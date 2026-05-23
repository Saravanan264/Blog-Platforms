import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start space-x-6 md:order-2">
            <a href="#" className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
              <span className="sr-only">Twitter</span>
              <Twitter size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
              <span className="sr-only">GitHub</span>
              <Github size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
              <span className="sr-only">LinkedIn</span>
              <Linkedin size={24} />
            </a>
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <div className="flex items-center justify-center md:justify-start mb-4">
               <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                Nexus<span className="text-indigo-600 dark:text-indigo-400">Blog</span>
              </span>
            </div>
            <p className="text-center md:text-left text-base text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} NexusBlog, Inc. All rights reserved.
            </p>
            <p className="text-center md:text-left text-sm text-gray-400 dark:text-gray-500 mt-2 flex items-center justify-center md:justify-start">
              Made with <Heart size={14} className="mx-1 text-red-500" /> for the community
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
