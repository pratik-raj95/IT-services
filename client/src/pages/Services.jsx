import { Link } from 'react-router-dom';
import { ChevronRight, Globe, Smartphone, Palette, Cloud, Brain, TrendingUp, BookOpen, Code2 } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import { DEFAULT_SERVICES } from '../utils/constants';
import { useApi } from '../hooks/useApi';

const iconMap = { Globe, Smartphone, Palette, Cloud, Brain, TrendingUp, BookOpen, Code2 };

const Services = () => {
    const { data: services } = useApi('/services');
    const displayServices = services && services.length > 0 ? services : DEFAULT_SERVICES;

    return (
        <>
            <SEO title="Services" description="Explore our comprehensive IT services including web development, mobile apps, cloud solutions, AI/ML, and IT training." />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                            Our Services
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-6">
                            Technology <span className="gradient-text">Solutions</span> for Every Need
                        </h1>
                        <p className="text-xl text-dark-300 leading-relaxed">
                            From web development to AI-powered solutions, we offer a full spectrum of IT services to help your business thrive.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {displayServices.map((service) => {
                            const IconComponent = iconMap[service.icon] || Code2;
                            return (
                                <Link
                                    key={service.slug}
                                    to={`/services/${service.slug}`}
                                    className="group bg-white rounded-3xl p-10 card-hover border border-dark-100"
                                >
                                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold font-heading text-dark-900 mb-4 group-hover:text-primary-600 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-dark-500 leading-relaxed mb-6">
                                        {service.shortDescription}
                                    </p>
                                    {service.features && (
                                        <ul className="space-y-2 mb-6">
                                            {service.features.slice(0, 3).map((f) => (
                                                <li key={f} className="flex items-center text-sm text-dark-600">
                                                    <ChevronRight className="w-4 h-4 text-primary-500 mr-2 flex-shrink-0" />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <span className="text-primary-600 font-semibold flex items-center group-hover:gap-2 transition-all">
                                        Learn More <ChevronRight className="w-5 h-5" />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Services;
