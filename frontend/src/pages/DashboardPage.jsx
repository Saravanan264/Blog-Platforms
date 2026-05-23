import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Eye, PlusCircle } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import api from '../api/axios';
import DashboardSidebar from '../components/DashboardSidebar';
import Loader from '../components/Loader';

const DashboardPage = () => {
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({ totalPosts: 0, totalLikes: 0, totalViews: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [postsRes, profileRes] = await Promise.all([
          api.get('/users/blogs'),
          api.get('/users/profile')
        ]);
        
        setPosts(postsRes.data.data);
        const profile = profileRes.data.data;
        
        setStats({
          totalPosts: profile.totalPosts,
          totalLikes: profile.totalLikes,
          totalComments: profile.totalComments
        });
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    
    try {
      await api.delete(`/blogs/${id}`);
      setPosts(posts.filter(post => post.id !== id));
      setStats(prev => ({ ...prev, totalPosts: prev.totalPosts - 1 }));
      toast.success('Post deleted successfully');
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  if (loading) return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center"><Loader /></div>;

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 transition-colors">
      <DashboardSidebar />
      
      <div className="flex-1 p-6 md:p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your content and view statistics.</p>
          </div>
          <Link 
            to="/create" 
            className="hidden sm:flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
          >
            <PlusCircle size={18} className="mr-2" />
            New Post
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-card p-6 rounded-xl border-l-4 border-l-indigo-500">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Posts</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalPosts}</p>
          </div>
          <div className="glass-card p-6 rounded-xl border-l-4 border-l-pink-500">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Likes</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalLikes}</p>
          </div>
          <div className="glass-card p-6 rounded-xl border-l-4 border-l-purple-500">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Comments Received</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalComments}</p>
          </div>
        </div>

        {/* Posts Table */}
        <div className="glass-card rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Your Published Posts</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50/50 dark:bg-gray-800/30">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                  <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stats</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white/30 dark:bg-gray-900/30 divide-y divide-gray-200 dark:divide-gray-700">
                {posts.length > 0 ? (
                  posts.map((post) => (
                    <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          {post.imageUrl ? (
                            <img src={post.imageUrl} alt="" className="h-10 w-10 rounded object-cover mr-3 hidden sm:block" />
                          ) : (
                            <div className="h-10 w-10 rounded bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold mr-3 hidden sm:flex">
                              {post.title.charAt(0)}
                            </div>
                          )}
                          <div className="text-sm font-medium text-gray-900 dark:text-white max-w-xs truncate">
                            {post.title}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {format(new Date(post.createdAt), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 text-center">
                        <span className="mx-2" title="Likes">❤️ {post.likeCount}</span>
                        <span className="mx-2" title="Comments">💬 {post.commentCount}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <Link to={`/blogs/${post.id}`} className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1" title="View">
                            <Eye size={18} />
                          </Link>
                          <Link to={`/edit/${post.id}`} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 p-1" title="Edit">
                            <Edit size={18} />
                          </Link>
                          <button onClick={() => handleDelete(post.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 p-1" title="Delete">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                      You haven't published any posts yet.
                      <div className="mt-4">
                        <Link to="/create" className="text-indigo-600 dark:text-indigo-400 hover:underline">Write your first post</Link>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
