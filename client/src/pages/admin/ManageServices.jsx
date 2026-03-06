import { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageServices = () => {
    const { data: services, loading, refetch } = useApi('/services/admin');
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        title: '', slug: '', shortDescription: '', description: '', icon: 'Code', features: '', isActive: true
    });

    const openModal = (service = null) => {
        if (service) {
            setEditing(service);
            setFormData({
                title: service.title, slug: service.slug, shortDescription: service.shortDescription,
                description: service.description, icon: service.icon || 'Code',
                features: service.features?.join(', ') || '', isActive: service.isActive
            });
        } else {
            setEditing(null);
            setFormData({ title: '', slug: '', shortDescription: '', description: '', icon: 'Code', features: '', isActive: true });
        }
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            ...formData,
            slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            features: formData.features.split(',').map(f => f.trim()).filter(Boolean)
        };
        try {
            if (editing) {
                await api.put(`/services/${editing._id}`, data);
            } else {
                await api.post('/services', data);
            }
            setShowModal(false);
            refetch();
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving service');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;
        try {
            await api.delete(`/services/${id}`);
            refetch();
        } catch (err) {
            alert('Error deleting service');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold font-heading text-dark-900">Manage Services</h1>
                <button onClick={() => openModal()} className="btn-primary !py-2.5">
                    <Plus className="w-4 h-4 mr-2" /> Add Service
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-dark-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-dark-50 border-b border-dark-200">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600">Title</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600">Slug</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600">Status</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-dark-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-100">
                            {services?.map((service) => (
                                <tr key={service._id} className="hover:bg-dark-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-dark-900">{service.title}</td>
                                    <td className="px-6 py-4 text-dark-500 text-sm">{service.slug}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${service.isActive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                            }`}>{service.isActive ? 'Active' : 'Inactive'}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => openModal(service)} className="p-2 text-dark-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all mr-1">
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDelete(service._id)} className="p-2 text-dark-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {(!services || services.length === 0) && (
                                <tr><td colSpan="4" className="px-6 py-12 text-center text-dark-400">No services found. Add your first service!</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-6 border-b border-dark-100">
                            <h2 className="text-xl font-bold font-heading">{editing ? 'Edit Service' : 'Add Service'}</h2>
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
                                    <label className="block text-sm font-semibold text-dark-700 mb-2">Slug</label>
                                    <input type="text" value={formData.slug} onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                        placeholder="auto-generated" className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-dark-700 mb-2">Short Description *</label>
                                <input type="text" required value={formData.shortDescription} onChange={e => setFormData({ ...formData, shortDescription: e.target.value })}
                                    className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-dark-700 mb-2">Description *</label>
                                <textarea rows="4" required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" />
                            </div>
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-dark-700 mb-2">Icon Name</label>
                                    <input type="text" value={formData.icon} onChange={e => setFormData({ ...formData, icon: e.target.value })}
                                        className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                                </div>
                                <div className="flex items-end">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({ ...formData, isActive: e.target.checked })} className="w-5 h-5 rounded border-dark-300 text-primary-600 focus:ring-primary-500" />
                                        <span className="text-sm font-medium text-dark-700">Active</span>
                                    </label>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-dark-700 mb-2">Features (comma-separated)</label>
                                <input type="text" value={formData.features} onChange={e => setFormData({ ...formData, features: e.target.value })}
                                    placeholder="Feature 1, Feature 2, Feature 3" className="w-full px-4 py-3 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="submit" className="btn-primary">{editing ? 'Update' : 'Create'} Service</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageServices;
