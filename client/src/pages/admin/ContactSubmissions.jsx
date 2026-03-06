import { Mail, Eye, Trash2, CheckCircle2 } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const ContactSubmissions = () => {
    const { data: messages, loading, refetch } = useApi('/contact');

    const markAsRead = async (id) => {
        try {
            await api.put(`/contact/${id}/read`);
            refetch();
        } catch (err) {
            alert('Error updating message');
        }
    };

    const deleteMessage = async (id) => {
        if (!window.confirm('Delete this message?')) return;
        try {
            await api.delete(`/contact/${id}`);
            refetch();
        } catch (err) {
            alert('Error deleting message');
        }
    };

    if (loading) return <LoadingSpinner />;

    const unreadCount = messages?.filter(m => !m.isRead).length || 0;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-dark-900">Contact Messages</h1>
                    <p className="text-dark-500 mt-1">{unreadCount} unread message{unreadCount !== 1 ? 's' : ''}</p>
                </div>
            </div>

            <div className="space-y-4">
                {messages?.map((msg) => (
                    <div key={msg._id} className={`bg-white rounded-2xl p-6 border transition-all ${msg.isRead ? 'border-dark-100' : 'border-primary-200 bg-primary-50/30'
                        }`}>
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-bold text-dark-900">{msg.name}</h3>
                                    {!msg.isRead && (
                                        <span className="px-2 py-0.5 bg-primary-100 text-primary-600 text-xs font-semibold rounded-full">New</span>
                                    )}
                                </div>
                                <p className="text-sm text-dark-500 mb-1">
                                    <Mail className="w-3.5 h-3.5 inline mr-1" />{msg.email}
                                </p>
                                {msg.subject && (
                                    <p className="text-sm font-medium text-dark-700 mb-2">Subject: {msg.subject}</p>
                                )}
                                <p className="text-dark-600 leading-relaxed">{msg.message}</p>
                                <p className="text-xs text-dark-400 mt-3">
                                    {new Date(msg.createdAt).toLocaleString()}
                                </p>
                            </div>
                            <div className="flex gap-2 flex-shrink-0">
                                {!msg.isRead && (
                                    <button onClick={() => markAsRead(msg._id)} className="p-2 text-dark-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all" title="Mark as read">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </button>
                                )}
                                <button onClick={() => deleteMessage(msg._id)} className="p-2 text-dark-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {(!messages || messages.length === 0) && (
                    <div className="bg-white rounded-2xl p-12 border border-dark-100 text-center">
                        <Mail className="w-12 h-12 text-dark-300 mx-auto mb-4" />
                        <p className="text-dark-400 font-medium">No messages yet</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContactSubmissions;
