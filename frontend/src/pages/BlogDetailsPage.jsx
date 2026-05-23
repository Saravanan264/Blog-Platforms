import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { Heart, MessageSquare, Clock, ArrowLeft, Edit, Trash2, Send } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';
import CommentCard from '../components/CommentCard';

const BlogDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load blog post');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
    window.scrollTo(0, 0);
  }, [id]);

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.info('Please login to like this post');
      return navigate('/login', { state: { from: location } });
    }
    
    if (liking) return;
    setLiking(true);
    
    try {
      const response = await api.post(`/likes/${id}`);
      const isLiked = response.data.data.liked;
      
      setBlog(prev => ({
        ...prev,
        likedByCurrentUser: isLiked,
        likeCount: isLiked ? prev.likeCount + 1 : prev.likeCount - 1
      }));
    } catch (err) {
      toast.error('Failed to process like action');
    } finally {
      setLiking(false);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    setSubmittingComment(true);
    try {
      const response = await api.post('/comments', {
        content: commentText,
        blogPostId: id
      });
      
      // Add new comment to top of list
      setBlog(prev => ({
        ...prev,
        comments: [response.data.data, ...prev.comments],
        commentCount: prev.commentCount + 1
      }));
      setCommentText('');
      toast.success('Comment added');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;
    
    try {
      await api.delete(`/comments/${commentId}`);
      setBlog(prev => ({
        ...prev,
        comments: prev.comments.filter(c => c.id !== commentId),
        commentCount: prev.commentCount - 1
      }));
      toast.success('Comment deleted');
    } catch (err) {
      toast.error('Failed to delete comment');
    }
  };

  const handleDeleteBlog = async () => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) return;
    
    try {
      await api.delete(`/blogs/${id}`);
      toast.success('Blog deleted successfully');
      navigate('/blogs');
    } catch (err) {
      toast.error('Failed to delete blog');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader size="lg" /></div>;
  
  if (error || !blog) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Error Loading Post</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{error || 'Blog post not found'}</p>
        <Link to="/blogs" className="text-indigo-600 hover:underline">Return to all blogs</Link>
      </div>
    );
  }

  const isAuthor = isAuthenticated && user?.id === blog.authorId;
  const formattedDate = format(new Date(blog.createdAt), 'MMMM d, yyyy');

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/blogs" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 mb-8 transition-colors">
        <ArrowLeft size={16} className="mr-2" />
        Back to blogs
      </Link>
      
      {/* Header Info */}
      <div className="mb-8">
        {blog.categoryName && (
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-semibold tracking-wide mb-4">
            {blog.categoryName}
          </span>
        )}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6 leading-tight">
          {blog.title}
        </h1>
        
        <div className="flex flex-wrap items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-8 gap-4">
          <div className="flex items-center space-x-4">
            <img 
              src={blog.authorAvatar || `https://ui-avatars.com/api/?name=${blog.authorName}`} 
              alt={blog.authorName} 
              className="w-12 h-12 rounded-full object-cover border-2 border-indigo-100 dark:border-indigo-900"
            />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{blog.authorName}</p>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-4 mt-1">
                <span>{formattedDate}</span>
                <span className="flex items-center"><Clock size={14} className="mr-1" /> {blog.readingTime} min read</span>
              </div>
            </div>
          </div>
          
          {isAuthor && (
            <div className="flex items-center space-x-3">
              <Link 
                to={`/edit/${blog.id}`}
                className="flex items-center px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <Edit size={16} className="mr-2" />
                Edit
              </Link>
              <button 
                onClick={handleDeleteBlog}
                className="flex items-center px-4 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
              >
                <Trash2 size={16} className="mr-2" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Featured Image */}
      {blog.imageUrl && (
        <div className="mb-12 rounded-2xl overflow-hidden shadow-xl dark:shadow-none border border-gray-100 dark:border-gray-800">
          <img 
            src={blog.imageUrl} 
            alt={blog.title} 
            className="w-full h-auto max-h-[500px] object-cover"
            onError={(e) => { e.target.style.display = 'none' }}
          />
        </div>
      )}

      {/* Content */}
      {/* We use dangerouslySetInnerHTML because we are using ReactQuill (rich text) */}
      <div 
        className="prose prose-lg prose-indigo dark:prose-invert max-w-none mb-16"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      {/* Action Bar (Likes & Comments counts) */}
      <div className="flex items-center border-y border-gray-200 dark:border-gray-800 py-4 mb-12">
        <button 
          onClick={handleLike}
          disabled={liking}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors ${
            blog.likedByCurrentUser 
              ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'
          }`}
        >
          <motion.div whileTap={{ scale: 0.8 }}>
            <Heart size={24} className={blog.likedByCurrentUser ? 'fill-current' : ''} />
          </motion.div>
          <span className="font-medium text-lg">{blog.likeCount}</span>
        </button>
        
        <div className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 ml-4">
          <MessageSquare size={24} />
          <span className="font-medium text-lg">{blog.commentCount}</span>
        </div>
      </div>

      {/* Comments Section */}
      <section>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Comments ({blog.commentCount})</h3>
        
        {/* Comment Form */}
        {isAuthenticated ? (
          <form onSubmit={handleCommentSubmit} className="mb-10 relative">
            <div className="flex items-start space-x-4">
              <img 
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.fullName}`} 
                alt="Your Avatar" 
                className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-700"
              />
              <div className="flex-1 min-w-0">
                <textarea
                  rows="3"
                  className="block w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                  placeholder="Share your thoughts..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  disabled={submittingComment}
                />
                <div className="mt-3 flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingComment || !commentText.trim()}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
                  >
                    {submittingComment ? 'Posting...' : <><Send size={16} className="mr-2" /> Post Comment</>}
                  </button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 mb-10 text-center border border-gray-100 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400 mb-4">You must be logged in to leave a comment.</p>
            <Link 
              to="/login" 
              state={{ from: location }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              Log In to Comment
            </Link>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-6">
          {blog.comments && blog.comments.length > 0 ? (
            blog.comments.map(comment => (
              <CommentCard 
                key={comment.id} 
                comment={comment} 
                currentUserId={user?.id}
                onDelete={handleDeleteComment}
              />
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              No comments yet. Be the first to share your thoughts!
            </p>
          )}
        </div>
      </section>
    </article>
  );
};

export default BlogDetailsPage;
