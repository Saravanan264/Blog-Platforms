import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Mail, Calendar, User as UserIcon, Shield, Activity } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import DashboardSidebar from '../components/DashboardSidebar';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/users/profile');
        setProfile(response.data.data);
      } catch (error) {
        toast.error('Failed to load profile details');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center"><Loader /></div>;

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 transition-colors">
      <DashboardSidebar />
      
      <div className="flex-1 p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Profile Settings</h1>

        <div className="max-w-3xl">
          {/* Profile Card */}
          <div className="glass-card rounded-2xl overflow-hidden mb-8">
            <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
            <div className="px-8 pb-8">
              <div className="relative flex justify-between items-end -mt-12 mb-6">
                <img 
                  src={profile?.avatar || `https://ui-avatars.com/api/?name=${profile?.fullName}`} 
                  alt={profile?.fullName} 
                  className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 object-cover bg-white dark:bg-gray-800"
                />
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
                  <Shield size={14} className="mr-1" />
                  {profile?.role || 'User'}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1 flex items-center">
                      <UserIcon size={16} className="mr-2" /> Full Name
                    </label>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">{profile?.fullName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1 flex items-center">
                      <Mail size={16} className="mr-2" /> Email Address
                    </label>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">{profile?.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1 flex items-center">
                      <Calendar size={16} className="mr-2" /> Joined Date
                    </label>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      {profile?.createdAt ? format(new Date(profile.createdAt), 'MMMM d, yyyy') : 'Unknown'}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
                    <Activity size={16} className="mr-2" /> Activity Overview
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-100 dark:border-gray-700">
                      <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{profile?.totalPosts || 0}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Published Posts</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-100 dark:border-gray-700">
                      <p className="text-2xl font-bold text-pink-600 dark:text-pink-400">{profile?.totalLikes || 0}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Likes Given</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-100 dark:border-gray-700 col-span-2">
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{profile?.totalComments || 0}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Comments Written</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            Note: This is a demo profile view. Profile editing capabilities can be added in future updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
