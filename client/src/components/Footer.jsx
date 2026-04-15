import { Link } from 'react-router-dom';
import { Code2, Mail, Phone, MapPin, ArrowRight, Facebook, Twitter, Linkedin, Instagram, Github } from 'lucide-react';
import { COMPANY } from '../utils/constants';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Industries', path: '/industries' },
        { name: 'Blog', path: '/blog' },
        { name: 'Careers', path: '/careers' },
        { name: 'Contact', path: '/contact' },
    ];

    const services = [
        { name: 'Web Development', path: '/services/web-development' },
        { name: 'Mobile Apps', path: '/services/mobile-app-development' },
        { name: 'UI/UX Design', path: '/services/ui-ux-design' },
        { name: 'Cloud Solutions', path: '/services/cloud-solutions' },
        { name: 'AI & ML', path: '/services/ai-ml-solutions' },
        { name: 'IT Training', path: '/services/it-training-programs' },
    ];

    const socialIcons = [
        { icon: Facebook, link: COMPANY.social.facebook, label: 'Facebook' },
        { icon: Twitter, link: COMPANY.social.twitter, label: 'Twitter' },
        { icon: Linkedin, link: COMPANY.social.linkedin, label: 'LinkedIn' },
        { icon: Instagram, link: COMPANY.social.instagram, label: 'Instagram' },
        { icon: Github, link: COMPANY.social.github, label: 'GitHub' },
    ];

    return (
        <footer className="bg-dark-900 text-white">
            {/* CTA Section */}
            <div className="border-b border-dark-700">
                <div className="container-custom py-16">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold font-heading mb-3">
                                Ready to start your project?
                            </h3>
                            <p className="text-dark-400 text-lg">
                                Let's build something amazing together.
                            </p>
                        </div>
                        <Link to="/contact" className="btn-primary whitespace-nowrap">
                            Get in Touch <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center space-x-3 mb-6">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-xl flex items-center justify-center">
                                <Code2 className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold font-heading">
                                Infrol IT<span className="text-primary-400">Solutions </span>
                            </span>
                        </Link>
                        <p className="text-dark-400 leading-relaxed mb-6">
                            {COMPANY.description}
                        </p>
                        <div className="flex space-x-3">
                            {socialIcons.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-10 h-10 bg-dark-800 rounded-xl flex items-center justify-center text-dark-400 hover:bg-primary-600 hover:text-white transition-all duration-300"
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-dark-400 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                                    >
                                        <ArrowRight className="w-4 h-4 mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Services</h4>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service.path}>
                                    <Link
                                        to={service.path}
                                        className="text-dark-400 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                                    >
                                        <ArrowRight className="w-4 h-4 mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Contact Info</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                                <span className="text-dark-400">{COMPANY.address}</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                <a href={`mailto:${COMPANY.email}`} className="text-dark-400 hover:text-primary-400 transition-colors">
                                    {COMPANY.email}
                                </a>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                <a href={`tel:${COMPANY.phone}`} className="text-dark-400 hover:text-primary-400 transition-colors">
                                    {COMPANY.phone}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-dark-800">
                <div className="container-custom py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-dark-500 text-sm">
                            © {currentYear} {COMPANY.name}. All rights reserved.
                        </p>
                        <div className="flex items-center space-x-6 text-sm text-dark-500">
                            <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
