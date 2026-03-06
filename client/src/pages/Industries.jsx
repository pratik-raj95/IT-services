import { Link } from 'react-router-dom';
import { Heart, GraduationCap, DollarSign, ShoppingCart, Building2, Rocket, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import { INDUSTRIES } from '../utils/constants';

const iconMap = { Heart, GraduationCap, DollarSign, ShoppingCart, Building2, Rocket };

const Industries = () => {
    return (
        <>
            <SEO title="Industries" description="We serve Healthcare, Education, Finance, E-Commerce, Government, and Startups with tailored IT solutions." />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                            Industries We Serve
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-6">
                            Solutions for <span className="gradient-text">Every Industry</span>
                        </h1>
                        <p className="text-xl text-dark-300 leading-relaxed">
                            We bring deep domain expertise to deliver customized technology solutions across diverse sectors.
                        </p>
                    </div>
                </div>
            </section>

            {/* Industries Grid */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {INDUSTRIES.map((industry) => {
                            const IconComponent = iconMap[industry.icon] || Building2;
                            return (
                                <div key={industry.id} className="group bg-white rounded-3xl p-10 card-hover border border-dark-100">
                                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold font-heading text-dark-900 mb-4">{industry.title}</h3>
                                    <p className="text-dark-500 leading-relaxed mb-6">{industry.description}</p>
                                    <h4 className="text-sm font-semibold text-dark-700 mb-3 uppercase tracking-wider">Key Solutions</h4>
                                    <ul className="space-y-2">
                                        {industry.solutions.map((solution) => (
                                            <li key={solution} className="flex items-center text-sm text-dark-600">
                                                <ArrowRight className="w-3 h-3 text-primary-500 mr-2 flex-shrink-0" />
                                                {solution}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-dark-50">
                <div className="container-custom text-center">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-dark-900 mb-6">
                        Don't See Your Industry?
                    </h2>
                    <p className="text-dark-500 text-lg max-w-2xl mx-auto mb-10">
                        We work across a wide range of sectors. Get in touch to discuss how we can help your specific industry.
                    </p>
                    <Link to="/contact" className="btn-primary text-lg">
                        Contact Us <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </section>
        </>
    );
};

export default Industries;
