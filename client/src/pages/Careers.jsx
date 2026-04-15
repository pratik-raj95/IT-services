import { useState } from 'react';
import { MapPin, Briefcase, Clock, Send, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import { JOB_OPENINGS } from '../utils/constants';

const Careers = () => {
    const [selectedJob, setSelectedJob] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', coverLetter: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleApply = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setSelectedJob(null);
            setFormData({ name: '', email: '', phone: '', coverLetter: '' });
        }, 3000);
    };

    return (
        <>
            <SEO title="Careers" description="Join Infrol ITIT Solutions  Solutions - explore exciting career opportunities in technology." />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                            Join Our Team
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-6">
                            Build Your <span className="gradient-text">Career</span> With Us
                        </h1>
                        <p className="text-xl text-dark-300 leading-relaxed">
                            We're always looking for talented individuals who are passionate about technology and innovation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Job Listings */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle subtitle="Open Positions" title="Current Opportunities" description="Find your perfect role and help us build the future of technology." />

                    <div className="space-y-6 max-w-4xl mx-auto">
                        {JOB_OPENINGS.map((job) => (
                            <div key={job.id} className="bg-white rounded-2xl border border-dark-100 overflow-hidden card-hover">
                                <div className="p-8">
                                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold font-heading text-dark-900 mb-2">{job.title}</h3>
                                            <div className="flex flex-wrap gap-4 text-sm text-dark-500">
                                                <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{job.department}</span>
                                                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{job.type}</span>
                                            </div>
                                        </div>
                                        <span className="px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-semibold rounded-full">
                                            {job.experience}
                                        </span>
                                    </div>
                                    <p className="text-dark-500 mb-4">{job.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {job.requirements.map((req) => (
                                            <span key={req} className="px-3 py-1 bg-dark-50 text-dark-600 text-xs font-medium rounded-lg">{req}</span>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                                        className="btn-primary !py-2.5 !px-6 text-sm"
                                    >
                                        {selectedJob === job.id ? 'Close' : 'Apply Now'}
                                    </button>
                                </div>

                                {/* Apply Form */}
                                {selectedJob === job.id && (
                                    <div className="border-t border-dark-100 bg-dark-50 p-8">
                                        {submitted ? (
                                            <div className="text-center py-8">
                                                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                                <h3 className="text-xl font-bold text-dark-900 mb-2">Application Submitted!</h3>
                                                <p className="text-dark-500">We'll review your application and get back to you soon.</p>
                                            </div>
                                        ) : (
                                            <form onSubmit={handleApply} className="space-y-4">
                                                <h4 className="text-lg font-bold text-dark-900 mb-2">Apply for {job.title}</h4>
                                                <div className="grid md:grid-cols-2 gap-4">
                                                    <input
                                                        type="text"
                                                        placeholder="Full Name"
                                                        required
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        className="w-full px-4 py-3 bg-white border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                                    />
                                                    <input
                                                        type="email"
                                                        placeholder="Email Address"
                                                        required
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                        className="w-full px-4 py-3 bg-white border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                                    />
                                                </div>
                                                <input
                                                    type="tel"
                                                    placeholder="Phone Number"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    className="w-full px-4 py-3 bg-white border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                                />
                                                <textarea
                                                    placeholder="Cover Letter / Why you're a great fit..."
                                                    rows="4"
                                                    value={formData.coverLetter}
                                                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                                                    className="w-full px-4 py-3 bg-white border border-dark-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                                                ></textarea>
                                                <button type="submit" className="btn-primary">
                                                    <Send className="w-4 h-4 mr-2" /> Submit Application
                                                </button>
                                            </form>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Careers;
