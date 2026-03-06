import { Settings, FolderKanban, FileText, MessageSquare, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApi } from '../../hooks/useApi';

const DashboardHome = () => {
    const { data: services } = useApi('/services');
    const { data: projects } = useApi('/projects');
    const { data: blogs } = useApi('/blogs');
    const { data: messages } = useApi('/contact');

    const stats = [
        { name: 'Services', value: services?.length || 0, icon: Settings, color: 'from-primary-500 to-primary-600', link: '/admin/services' },
        { name: 'Projects', value: projects?.length || 0, icon: FolderKanban, color: 'from-secondary-500 to-secondary-600', link: '/admin/projects' },
        { name: 'Blog Posts', value: blogs?.length || 0, icon: FileText, color: 'from-purple-500 to-purple-600', link: '/admin/blogs' },
        { name: 'Messages', value: messages?.length || 0, icon: MessageSquare, color: 'from-orange-500 to-orange-600', link: '/admin/messages' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold font-heading text-dark-900 mb-8">Dashboard Overview</h1>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => (
                    <Link key={stat.name} to={stat.link} className="bg-white rounded-2xl p-6 border border-dark-100 card-hover">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                            <TrendingUp className="w-5 h-5 text-green-500" />
                        </div>
                        <p className="text-3xl font-bold text-dark-900 font-heading">{stat.value}</p>
                        <p className="text-dark-500 text-sm mt-1">{stat.name}</p>
                    </Link>
                ))}
            </div>

            <div className="bg-white rounded-2xl p-8 border border-dark-100">
                <h2 className="text-xl font-bold font-heading text-dark-900 mb-4">Quick Actions</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link to="/admin/services" className="flex items-center gap-3 p-4 bg-dark-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all">
                        <Settings className="w-5 h-5" /> Manage Services
                    </Link>
                    <Link to="/admin/projects" className="flex items-center gap-3 p-4 bg-dark-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all">
                        <FolderKanban className="w-5 h-5" /> Manage Projects
                    </Link>
                    <Link to="/admin/blogs" className="flex items-center gap-3 p-4 bg-dark-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all">
                        <FileText className="w-5 h-5" /> Manage Blog
                    </Link>
                    <Link to="/admin/messages" className="flex items-center gap-3 p-4 bg-dark-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all">
                        <MessageSquare className="w-5 h-5" /> View Messages
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
