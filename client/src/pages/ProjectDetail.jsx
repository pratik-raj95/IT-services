import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Calendar, User } from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import { useApi } from '../hooks/useApi';

const ProjectDetail = () => {
    const { slug } = useParams();
    const { data: project, loading } = useApi(`/projects/${slug}`);

    const sampleProject = {
        title: slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        shortDescription: 'A comprehensive digital solution built with modern technologies.',
        description: 'This project demonstrates our ability to deliver high-quality, scalable software solutions. Built with a focus on performance, security, and user experience, it showcases our technical expertise across multiple technology domains.',
        category: 'Web Development',
        technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
        clientName: 'Enterprise Client',
    };

    const displayProject = project || sampleProject;

    if (loading) return <div className="pt-32"><LoadingSpinner /></div>;

    return (
        <>
            <SEO title={displayProject.title} description={displayProject.shortDescription} />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <Link to="/projects" className="inline-flex items-center text-primary-300 hover:text-white mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
                    </Link>
                    <span className="inline-block px-4 py-1.5 bg-primary-500/20 text-primary-300 text-sm font-semibold rounded-full mb-6">
                        {displayProject.category}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mb-6">
                        {displayProject.title}
                    </h1>
                    <p className="text-xl text-dark-300 max-w-3xl leading-relaxed">
                        {displayProject.shortDescription}
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <div className="h-80 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl flex items-center justify-center mb-10">
                                <span className="text-6xl font-bold gradient-text font-heading">
                                    {displayProject.title?.split(' ').map(w => w[0]).join('').slice(0, 3)}
                                </span>
                            </div>
                            <h2 className="text-3xl font-bold font-heading text-dark-900 mb-6">Project Details</h2>
                            <p className="text-dark-500 text-lg leading-relaxed">
                                {displayProject.description}
                            </p>
                        </div>
                        <div>
                            <div className="bg-dark-50 rounded-3xl p-8 sticky top-28">
                                <h3 className="text-xl font-bold font-heading text-dark-900 mb-6">Project Info</h3>
                                {displayProject.clientName && (
                                    <div className="mb-4 pb-4 border-b border-dark-200">
                                        <p className="text-dark-500 text-sm mb-1">Client</p>
                                        <p className="text-dark-900 font-semibold">{displayProject.clientName}</p>
                                    </div>
                                )}
                                <div className="mb-6 pb-4 border-b border-dark-200">
                                    <p className="text-dark-500 text-sm mb-1">Category</p>
                                    <p className="text-dark-900 font-semibold">{displayProject.category}</p>
                                </div>
                                <div className="mb-6">
                                    <p className="text-dark-500 text-sm mb-3">Technologies Used</p>
                                    <div className="flex flex-wrap gap-2">
                                        {displayProject.technologies?.map((tech) => (
                                            <span key={tech} className="px-3 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-lg">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                {displayProject.projectUrl && (
                                    <a href={displayProject.projectUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">
                                        Visit Project <ExternalLink className="w-4 h-4 ml-2" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ProjectDetail;
