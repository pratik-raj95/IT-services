import { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageBlogs = () => {
    const { data: blogs, loading, refetch } = useApi('/blogs/admin');
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        title: '', slug: '', excerpt: '', content: '', author: 'Admin', tags: '', isPublished: true
    });

    const openModal = (blog = null) => {
        if (blog) {
            setEditing(blog);
            setFormData({
                title: blog.title, slug: blog.slug, excerpt: blog.excerpt,
                content: blog.content, author: blog.author || 'Admin',
                tags: blog.tags?.join(', ') || '', isPublished: blog.isPublished
            });
        } else {
            setEditing(null);
            setFormData({ title: '', slug: '', excerpt: '', content: '', author: 'Admin', tags: '', isPublished: true });
        }
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            ...formData,
            slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        };
        try {
            if (editing) {
                await api.put(`/blogs/${editing._id}`, data);
            } else {
                await api.post('/blogs', data);
            }
            setShowModal(false);
            refetch();
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving blog');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this blog post?')) return;
        try {
            await api.delete(`/blogs/${id}`);
            refetch();
        } catch (err) {
            alert('Error deleting blog');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold font-heading text-dark-900">Manage Blog</h1>
                <button onClick={() => openModal()} className="btn-primary !py-2.5">
                    <Plus className="w-4 h-4 mr-2" /> Add Post
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-dark-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-dark-50 border-b border-dark-200">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600">Title</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600">Author</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600">Status</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600">Date</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-dark-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-100">
                            {blogs?.map((blog) => (
                                <tr key={blog._id} className="hover:bg-dark-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-dark-900">{blog.title}</td>
                                    <td className="px-6 py-4 text-dark-500 text-sm">{blog.author}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${blog.isPublished ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
                                            {blog.isPublished ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-dark-500 text-sm">
                                        {new Date(blog.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => openModal(blog)} className="p-2 text-dark-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg mr-1"><Edit2 className="w-4 h-4" /></button>
                                        <button onClick={() => handleDelete(blog._id)} className="p-2 text-dark-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                                    </td>
                                </tr>
                            ))}
                            {(!blogs || blogs.length === 0) && (
                                <tr><td colSpan="5" className="px-6 py-12 text-center text-dark-400">No blog posts found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-6 border-b border-dark-100">
                            <h2 className="text-xl font-bold font-heading">{editing ? 'Edit Post' : 'Add Post'}</h2>
                            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-dark-100 rounded-lg"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-dark-700 mb-2">Title *</label>
                                    <input type="text" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-dark-700 mb-2">Author</label>
                                    <input type="text" value={formData.author} onChange={e => setFormData({ ...formData, author: e.target.value })}
                                        className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-dark-700 mb-2">Excerpt *</label>
                                <input type="text" required value={formData.excerpt} onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                                    className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-dark-700 mb-2">Content (HTML) *</label>
                                <textarea rows="8" required value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })}
                                    className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none font-mono text-sm" />
                            </div>
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-dark-700 mb-2">Tags (comma-separated)</label>
                                    <input type="text" value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })}
                                        placeholder="React, Node.js, AI" className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                                </div>
                                <div className="flex items-end">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" checked={formData.isPublished} onChange={e => setFormData({ ...formData, isPublished: e.target.checked })} className="w-5 h-5 rounded" />
                                        <span className="text-sm font-medium text-dark-700">Published</span>
                                    </label>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="submit" className="btn-primary">{editing ? 'Update' : 'Create'} Post</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageBlogs;
