import { Link } from 'react-router-dom';
import { ArrowRight, Star, ChevronRight, Code2, Smartphone, Palette, Cloud, Brain, TrendingUp, BookOpen, Globe, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import { COMPANY, TECHNOLOGIES, TESTIMONIALS, STATS, DEFAULT_SERVICES } from '../utils/constants';

const iconMap = { Globe, Smartphone, Palette, Cloud, Brain, TrendingUp, BookOpen, Code2 };

const Home = () => {
    return (
        <>
            <SEO title="Home" description="Infrol ITIT Solutions  Solutions - Premier IT Services & Training Company" />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-950">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-dark-900 to-dark-950"></div>
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
                </div>
                <div className="container-custom relative z-10 pt-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-fade-in">
                            <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-8">
                                🚀 Innovation-Driven Technology Partner
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading text-white leading-tight mb-8">
                                Building the <span className="gradient-text">Future</span> with Technology
                            </h1>
                            <p className="text-xl text-dark-300 leading-relaxed mb-10 max-w-xl">
                                {COMPANY.description}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/services" className="btn-primary text-lg">
                                    Our Services <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                                <Link to="/contact" className="btn-secondary !border-white/20 !text-white hover:!bg-white/10 text-lg">
                                    Contact Us
                                </Link>
                            </div>

                            {/* Stats bar */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-white/10">
                                {STATS.map((stat) => (
                                    <div key={stat.label}>
                                        <div className="text-3xl font-bold text-white font-heading">{stat.value}</div>
                                        <div className="text-dark-400 text-sm mt-1">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="hidden lg:flex justify-center animate-slide-in-right">
                            <div className="relative">
                                <div className="w-80 h-80 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl transform rotate-6 opacity-20 blur-sm"></div>
                                <div className="absolute inset-0 w-80 h-80 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-3xl flex items-center justify-center">
                                    <Code2 className="w-32 h-32 text-white/80" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="section-padding bg-dark-50">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="What We Offer"
                        title="Our Services"
                        description="We provide comprehensive IT solutions tailored to your business needs."
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {DEFAULT_SERVICES.map((service) => {
                            const IconComponent = iconMap[service.icon] || Code2;
                            return (
                                <Link
                                    key={service.slug}
                                    to={`/services/${service.slug}`}
                                    className="group bg-white rounded-2xl p-8 card-hover border border-dark-100"
                                >
                                    <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <IconComponent className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold font-heading text-dark-900 mb-3 group-hover:text-primary-600 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-dark-500 text-sm leading-relaxed mb-4">
                                        {service.shortDescription}
                                    </p>
                                    <span className="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                                        Learn More <ChevronRight className="w-4 h-4" />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Technologies */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Our Tech Stack"
                        title="Technologies We Use"
                        description="We leverage the latest technologies to build scalable and robust solutions."
                    />
                    <div className="flex flex-wrap justify-center gap-4">
                        {TECHNOLOGIES.map((tech) => (
                            <div
                                key={tech.name}
                                className="px-6 py-3 bg-dark-50 border border-dark-100 rounded-xl text-dark-700 font-medium hover:bg-primary-50 hover:border-primary-200 hover:text-primary-700 transition-all duration-300 cursor-default"
                            >
                                {tech.name}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
                </div>
                <div className="container-custom relative">
                    <SectionTitle
                        subtitle="Testimonials"
                        title="What Our Clients Say"
                        description="Don't just take our word for it — hear from our satisfied clients."
                        light
                    />
                    <div className="grid md:grid-cols-2 gap-8">
                        {TESTIMONIALS.map((t) => (
                            <div key={t.id} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: t.rating }).map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-white/80 leading-relaxed text-lg mb-6">"{t.content}"</p>
                                <div>
                                    <p className="font-bold text-white">{t.name}</p>
                                    <p className="text-primary-300 text-sm">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djJIMjR2LTJoMTJ6bTAtNHYySDI0di0yaDEyem0wLTR2Mkgy NHYtMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
                        <div className="relative">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading mb-6">
                                Ready to Transform Your Business?
                            </h2>
                            <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto">
                                Let's discuss how our technology solutions can help you achieve your goals.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link to="/contact" className="bg-white text-primary-600 font-bold px-10 py-4 rounded-xl hover:bg-dark-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                    Start a Project
                                </Link>
                                <Link to="/services" className="border-2 border-white/30 text-white font-bold px-10 py-4 rounded-xl hover:bg-white/10 transition-all duration-300">
                                    View Services
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
