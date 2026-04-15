import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import { COMPANY } from '../utils/constants';
import api from '../utils/api';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/contact', formData);
            setSuccess(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSuccess(false), 5000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        { icon: Mail, label: 'Email Us', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
        { icon: Phone, label: 'Call Us', value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
        { icon: MapPin, label: 'Visit Us', value: COMPANY.address, href: '#map' },
        { icon: Clock, label: 'Business Hours', value: 'Mon-Fri, 9:00 AM - 6:00 PM', href: null },
    ];

    return (
        <>
            <SEO title="Contact Us" description="Get in touch with Infrol ITIT Solutions  Solutions. We'd love to hear about your project." />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                            Get in Touch
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-6">
                            Let's <span className="gradient-text">Connect</span>
                        </h1>
                        <p className="text-xl text-dark-300 leading-relaxed">
                            Have a project in mind? We'd love to hear about it. Reach out and let's make it happen.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-12 -mt-8 relative z-10">
                <div className="container-custom">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info) => (
                            <div key={info.label} className="bg-white rounded-2xl p-6 border border-dark-100 shadow-lg shadow-dark-900/5">
                                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                                    <info.icon className="w-6 h-6 text-primary-600" />
                                </div>
                                <h3 className="font-bold text-dark-900 mb-1">{info.label}</h3>
                                {info.href ? (
                                    <a href={info.href} className="text-dark-500 text-sm hover:text-primary-600 transition-colors">
                                        {info.value}
                                    </a>
                                ) : (
                                    <p className="text-dark-500 text-sm">{info.value}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div>
                            <SectionTitle subtitle="Send a Message" title="Contact Form" center={false} />

                            {success && (
                                <div className="flex items-center gap-3 p-4 bg-green-50 text-green-700 rounded-xl mb-6">
                                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                    <span>Your message has been sent successfully! We'll get back to you soon.</span>
                                </div>
                            )}

                            {error && (
                                <div className="p-4 bg-red-50 text-red-700 rounded-xl mb-6">{error}</div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-semibold text-dark-700 mb-2">Full Name *</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3.5 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-dark-700 mb-2">Email Address *</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3.5 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-dark-700 mb-2">Subject</label>
                                    <input
                                        type="text"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full px-4 py-3.5 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                        placeholder="How can we help you?"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-dark-700 mb-2">Message *</label>
                                    <textarea
                                        required
                                        rows="6"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-4 py-3.5 bg-dark-50 border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all"
                                        placeholder="Tell us about your project..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>Sending...</>
                                    ) : (
                                        <><Send className="w-4 h-4 mr-2" /> Send Message</>
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Map */}
                        <div id="map">
                            <SectionTitle subtitle="Our Location" title="Find Us" center={false} />
                            <div className="rounded-2xl overflow-hidden border border-dark-200 h-[450px]">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639290621!2d-122.0842499!3d37.4219999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425dad8f%3A0x6c296c66619367e0!2sGoogleplex!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Office Location"
                                ></iframe>
                            </div>

                            {/* Social Links */}
                            <div className="mt-8">
                                <h3 className="text-lg font-bold font-heading text-dark-900 mb-4">Follow Us</h3>
                                <div className="flex gap-3">
                                    {[
                                        { icon: Facebook, link: COMPANY.social.facebook, label: 'Facebook' },
                                        { icon: Twitter, link: COMPANY.social.twitter, label: 'Twitter' },
                                        { icon: Linkedin, link: COMPANY.social.linkedin, label: 'LinkedIn' },
                                        { icon: Instagram, link: COMPANY.social.instagram, label: 'Instagram' },
                                    ].map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={s.label}
                                            className="w-12 h-12 bg-dark-100 rounded-xl flex items-center justify-center text-dark-500 hover:bg-primary-600 hover:text-white transition-all duration-300"
                                        >
                                            <s.icon className="w-5 h-5" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
