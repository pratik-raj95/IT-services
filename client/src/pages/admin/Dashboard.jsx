import { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Settings, FolderKanban, FileText, MessageSquare,
    LogOut, Menu, X, Code2, ChevronRight
} from 'lucide-react';

const sidebarLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Services', path: '/admin/services', icon: Settings },
    { name: 'Projects', path: '/admin/projects', icon: FolderKanban },
    { name: 'Blogs', path: '/admin/blogs', icon: FileText },
    { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
];

const Dashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('adminUser') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-dark-50 flex">
            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-dark-900 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="p-6 border-b border-dark-700">
                        <Link to="/" className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-xl flex items-center justify-center">
                                <Code2 className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white font-heading">
                                Infrol<span className="text-primary-400">Solutions </span>
                            </span>
                        </Link>
                    </div>

                    {/* Nav */}
                    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                        {sidebarLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setSidebarOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${location.pathname === link.path
                                        ? 'bg-primary-600 text-white'
                                        : 'text-dark-400 hover:bg-dark-800 hover:text-white'
                                    }`}
                            >
                                <link.icon className="w-5 h-5" />
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* User / Logout */}
                    <div className="p-4 border-t border-dark-700">
                        <div className="flex items-center gap-3 px-4 py-2 mb-2">
                            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                                {user.name?.[0] || 'A'}
                            </div>
                            <div>
                                <p className="text-white text-sm font-medium">{user.name || 'Admin'}</p>
                                <p className="text-dark-500 text-xs">{user.email || ''}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-dark-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
                        >
                            <LogOut className="w-5 h-5" /> Logout
                        </button>
                    </div>
                </div>
            </aside>

            {/* Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Main */}
            <div className="flex-1 lg:ml-72">
                {/* Top bar */}
                <header className="bg-white border-b border-dark-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-dark-600 hover:bg-dark-100 rounded-lg">
                        <Menu className="w-5 h-5" />
                    </button>
                    <div className="flex items-center text-sm text-dark-500">
                        <span>Admin</span>
                        <ChevronRight className="w-4 h-4 mx-1" />
                        <span className="text-dark-900 font-medium">
                            {sidebarLinks.find(l => l.path === location.pathname)?.name || 'Dashboard'}
                        </span>
                    </div>
                    <Link to="/" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                        View Site →
                    </Link>
                </header>

                {/* Content */}
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
