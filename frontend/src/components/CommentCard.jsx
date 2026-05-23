import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CommentCard = ({ comment, currentUserId, onDelete }) => {
  const timeAgo = formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true });
  const isOwner = currentUserId === comment.authorId;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex space-x-4"
    >
      <img 
        src={comment.authorAvatar || `https://ui-avatars.com/api/?name=${comment.authorName}`} 
        alt={comment.authorName}
        className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-700"
      />
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
              {comment.authorName}
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {timeAgo}
            </p>
          </div>
          {isOwner && (
            <button
              onClick={() => onDelete(comment.id)}
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
              aria-label="Delete comment"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
          {comment.content}
        </p>
      </div>
    </motion.div>
  );
};

export default CommentCard;
