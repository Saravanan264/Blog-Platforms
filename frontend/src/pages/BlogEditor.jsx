import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { toast } from 'react-toastify';
import { Save, Image as ImageIcon, LayoutList } from 'lucide-react';
import api from '../api/axios';

// Shared component for Create and Edit Blog
const BlogEditor = ({ isEdit = false }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    imageUrl: '',
    categoryId: ''
  });
  
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    // Fetch categories
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories');
        setCategories(response.data.data);
      } catch (error) {
        toast.error('Failed to load categories');
      }
    };
    
    fetchCategories();
  }, []);

  useEffect(() => {
    // If edit mode, fetch blog details
    if (isEdit && id) {
      const fetchBlog = async () => {
        try {
          const response = await api.get(`/blogs/${id}`);
          const blog = response.data.data;
          
          setFormData({
            title: blog.title,
            content: blog.content,
            imageUrl: blog.imageUrl || '',
            categoryId: blog.categoryId || ''
          });
        } catch (error) {
          toast.error('Failed to load blog details');
          navigate('/dashboard');
        } finally {
          setLoading(false);
        }
      };
      
      fetchBlog();
    }
  }, [isEdit, id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleContentChange = (content) => {
    setFormData({ ...formData, content });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content) {
      toast.error('Title and content are required');
      return;
    }
    
    // Convert empty categoryId to null
    const payload = {
      ...formData,
      categoryId: formData.categoryId === '' ? null : parseInt(formData.categoryId)
    };
    
    setIsSubmitting(true);
    try {
      if (isEdit) {
        await api.put(`/blogs/${id}`, payload);
        toast.success('Blog updated successfully');
        navigate(`/blogs/${id}`);
      } else {
        const response = await api.post('/blogs', payload);
        toast.success('Blog created successfully');
        navigate(`/blogs/${response.data.data.id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean']
    ],
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {isEdit ? 'Edit Blog Post' : 'Create New Blog Post'}
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {isEdit ? 'Update your thoughts and ideas.' : 'Share your knowledge with the world.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass-card p-6 rounded-2xl space-y-6">
          
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              required
              maxLength={200}
              className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Give your post a catchy title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                <LayoutList size={16} className="mr-2" /> Category
              </label>
              <select
                name="categoryId"
                className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                value={formData.categoryId}
                onChange={handleChange}
              >
                <option value="">Select a category (optional)</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>

            {/* Cover Image URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                <ImageIcon size={16} className="mr-2" /> Cover Image URL
              </label>
              <input
                type="url"
                name="imageUrl"
                className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Cover Image Preview */}
          {formData.imageUrl && (
            <div className="mt-4 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 relative max-h-64">
              <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">Image Preview</div>
              <img 
                src={formData.imageUrl} 
                alt="Cover Preview" 
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; toast.error('Invalid image URL'); }}
              />
            </div>
          )}
        </div>

        {/* Content Editor */}
        <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Content <span className="text-red-500">*</span>
            </label>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Write your story here. You can format text, add links and images.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-900 min-h-[400px]">
            <ReactQuill
              theme="snow"
              value={formData.content}
              onChange={handleContentChange}
              modules={modules}
              className="h-[350px] text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-full text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center px-6 py-3 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {isSubmitting ? 'Saving...' : (
              <>
                <Save size={20} className="mr-2" />
                {isEdit ? 'Update Post' : 'Publish Post'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export const CreateBlogPage = () => <BlogEditor isEdit={false} />;
export const EditBlogPage = () => <BlogEditor isEdit={true} />;
