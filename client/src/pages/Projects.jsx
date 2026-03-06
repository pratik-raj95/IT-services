import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import LoadingSpinner from '../components/LoadingSpinner';
import { useApi } from '../hooks/useApi';

const Projects = () => {
    const { data: projects, loading } = useApi('/projects');
    const [filter, setFilter] = useState('All');

    const sampleProjects = [
        { _id: '1', title: 'E-Commerce Platform', slug: 'ecommerce-platform', shortDescription: 'A full-featured e-commerce platform with payment integration, inventory management, and analytics dashboard.', category: 'Web Development', technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
        { _id: '2', title: 'Healthcare Mobile App', slug: 'healthcare-app', shortDescription: 'HIPAA-compliant telemedicine app with video consultations, appointment scheduling, and health records.', category: 'Mobile App', technologies: ['React Native', 'Firebase', 'WebRTC'] },
        { _id: '3', title: 'AI Analytics Dashboard', slug: 'ai-analytics', shortDescription: 'Real-time analytics dashboard powered by machine learning for predictive business insights.', category: 'AI/ML', technologies: ['Python', 'TensorFlow', 'React', 'AWS'] },
        { _id: '4', title: 'Cloud Migration', slug: 'cloud-migration', shortDescription: 'Complete cloud infrastructure migration for a Fortune 500 company from on-premise to AWS.', category: 'Cloud', technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'] },
        { _id: '5', title: 'Learning Management System', slug: 'lms-platform', shortDescription: 'Comprehensive LMS with course creation, progress tracking, and gamification features.', category: 'Web Development', technologies: ['Next.js', 'PostgreSQL', 'Redis'] },
        { _id: '6', title: 'FinTech Payment Gateway', slug: 'fintech-gateway', shortDescription: 'Secure payment processing system handling millions of transactions daily with fraud detection.', category: 'Web Development', technologies: ['Node.js', 'PostgreSQL', 'Redis', 'Stripe'] },
    ];

    const displayProjects = projects && projects.length > 0 ? projects : sampleProjects;
    const categories = ['All', ...new Set(displayProjects.map(p => p.category))];
    const filtered = filter === 'All' ? displayProjects : displayProjects.filter(p => p.category === filter);

    return (
        <>
            <SEO title="Projects" description="Explore our portfolio of successful IT projects across various industries." />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                            Our Portfolio
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-6">
                            Featured <span className="gradient-text">Projects</span>
                        </h1>
                        <p className="text-xl text-dark-300 leading-relaxed">
                            Showcasing our best work across web development, mobile apps, cloud solutions, and more.
                        </p>
                    </div>
                </div>
            </section>

            {/* Filter & Projects */}
            <section className="section-padding">
                <div className="container-custom">
                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-3 mb-12 justify-center">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${filter === cat
                                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25'
                                        : 'bg-dark-100 text-dark-600 hover:bg-dark-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filtered.map((project) => (
                                <Link
                                    key={project._id}
                                    to={`/projects/${project.slug}`}
                                    className="group bg-white rounded-3xl overflow-hidden card-hover border border-dark-100"
                                >
                                    <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                                        <span className="text-4xl font-bold gradient-text font-heading">
                                            {project.title.split(' ').map(w => w[0]).join('').slice(0, 3)}
                                        </span>
                                    </div>
                                    <div className="p-8">
                                        <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-xs font-semibold rounded-full mb-4">
                                            {project.category}
                                        </span>
                                        <h3 className="text-xl font-bold font-heading text-dark-900 mb-3 group-hover:text-primary-600 transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-dark-500 text-sm leading-relaxed mb-4">
                                            {project.shortDescription}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies?.slice(0, 4).map((tech) => (
                                                <span key={tech} className="px-3 py-1 bg-dark-50 text-dark-600 text-xs rounded-lg font-medium">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default Projects;
