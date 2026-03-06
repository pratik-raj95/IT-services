import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Globe, Smartphone, Palette, Cloud, Brain, TrendingUp, BookOpen, Code2 } from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import { useApi } from '../hooks/useApi';
import { DEFAULT_SERVICES } from '../utils/constants';

const iconMap = { Globe, Smartphone, Palette, Cloud, Brain, TrendingUp, BookOpen, Code2 };

const ServiceDetail = () => {
    const { slug } = useParams();
    const { data: service, loading, error } = useApi(`/services/${slug}`);

    // Fallback to static data
    const fallbackService = DEFAULT_SERVICES.find(s => s.slug === slug);
    const displayService = service || fallbackService;

    if (loading && !fallbackService) return <div className="pt-32"><LoadingSpinner /></div>;
    if (!displayService) {
        return (
            <div className="pt-32 pb-20 text-center">
                <div className="container-custom">
                    <h1 className="text-3xl font-bold text-dark-900 mb-4">Service Not Found</h1>
                    <Link to="/services" className="btn-primary">Back to Services</Link>
                </div>
            </div>
        );
    }

    const IconComponent = iconMap[displayService.icon] || Code2;

    return (
        <>
            <SEO title={displayService.title} description={displayService.shortDescription} />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <Link to="/services" className="inline-flex items-center text-primary-300 hover:text-white mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
                    </Link>
                    <div className="flex items-center gap-6 mb-8">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center">
                            <IconComponent className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white font-heading">
                            {displayService.title}
                        </h1>
                    </div>
                    <p className="text-xl text-dark-300 max-w-3xl leading-relaxed">
                        {displayService.shortDescription}
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <h2 className="text-3xl font-bold font-heading text-dark-900 mb-6">Overview</h2>
                            <p className="text-dark-500 text-lg leading-relaxed mb-8">
                                {displayService.description}
                            </p>
                            {displayService.features && displayService.features.length > 0 && (
                                <>
                                    <h3 className="text-2xl font-bold font-heading text-dark-900 mb-6">What We Offer</h3>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {displayService.features.map((feature) => (
                                            <div key={feature} className="flex items-start gap-3 p-4 bg-primary-50 rounded-xl">
                                                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                                                <span className="text-dark-700 font-medium">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                        <div>
                            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-8 text-white sticky top-28">
                                <h3 className="text-2xl font-bold font-heading mb-4">Ready to Get Started?</h3>
                                <p className="text-white/80 leading-relaxed mb-8">
                                    Let's discuss how our {displayService.title.toLowerCase()} services can help transform your business.
                                </p>
                                <Link to="/contact" className="block w-full bg-white text-primary-600 font-bold py-4 rounded-xl text-center hover:bg-dark-50 transition-colors">
                                    Contact Us Today
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ServiceDetail;
