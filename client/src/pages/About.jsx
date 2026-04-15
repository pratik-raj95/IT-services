import { Target, Eye, Award, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import { COMPANY, TEAM_MEMBERS, STATS } from '../utils/constants';

const About = () => {
    const achievements = [
        { icon: Award, title: 'Award Winning', desc: 'Recognized as Top IT Company 2024' },
        { icon: Users, title: 'Expert Team', desc: '50+ skilled professionals' },
        { icon: Target, title: 'Client Focused', desc: '98% client satisfaction rate' },
        { icon: CheckCircle2, title: 'Certified', desc: 'ISO 27001 & SOC2 certified' },
    ];

    return (
        <>
            <SEO title="About Us" description="Learn about Infrol ITIT Solutions  Solutions - our mission, vision, team, and achievements." />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                            About Us
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-6">
                            Innovating Technology <span className="gradient-text">Solutions</span>
                        </h1>
                        <p className="text-xl text-dark-300 leading-relaxed">
                            Since our founding, we've been committed to delivering exceptional IT services and training that empower businesses to thrive in the digital era.
                        </p>
                    </div>
                </div>
            </section>

            {/* Company Overview */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <SectionTitle subtitle="Who We Are" title="Company Overview" center={false} />
                            <p className="text-dark-500 text-lg leading-relaxed mb-6">
                                {COMPANY.name} is a leading IT services and training company that specializes in delivering cutting-edge technology solutions. With over a decade of experience, we've helped hundreds of businesses transform their digital presence.
                            </p>
                            <p className="text-dark-500 text-lg leading-relaxed mb-8">
                                Our team of seasoned developers, designers, and strategists work together to create solutions that drive real business results. We believe in building long-term partnerships with our clients.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                {STATS.map((stat) => (
                                    <div key={stat.label} className="bg-primary-50 rounded-2xl p-6 text-center">
                                        <div className="text-3xl font-bold text-primary-600 font-heading">{stat.value}</div>
                                        <div className="text-dark-600 text-sm mt-1">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl flex items-center justify-center">
                                <div className="text-center p-8">
                                    <div className="text-6xl font-bold gradient-text font-heading mb-4">10+</div>
                                    <div className="text-dark-600 text-xl">Years of Excellence</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding bg-dark-50">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-3xl p-10 border border-dark-100">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-8">
                                <Target className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold font-heading text-dark-900 mb-4">Our Mission</h3>
                            <p className="text-dark-500 text-lg leading-relaxed">
                                To empower businesses worldwide with innovative technology solutions and world-class IT training, driving digital transformation and sustainable growth.
                            </p>
                        </div>
                        <div className="bg-white rounded-3xl p-10 border border-dark-100">
                            <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center mb-8">
                                <Eye className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold font-heading text-dark-900 mb-4">Our Vision</h3>
                            <p className="text-dark-500 text-lg leading-relaxed">
                                To be the most trusted technology partner for businesses globally, recognized for innovation, quality, and the positive impact we create through technology.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle subtitle="Our Team" title="Meet the Experts" description="Our leadership team brings decades of industry experience." />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {TEAM_MEMBERS.map((member) => (
                            <div key={member.id} className="group text-center">
                                <div className="w-40 h-40 mx-auto bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                                    <span className="text-4xl font-bold gradient-text font-heading">
                                        {member.name.split(' ').map(n => n[0]).join('')}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold font-heading text-dark-900 mb-1">{member.name}</h3>
                                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                                <p className="text-dark-500 text-sm leading-relaxed">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950 relative">
                <div className="container-custom relative">
                    <SectionTitle subtitle="Why Choose Us" title="What Makes Us Different" light />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {achievements.map((item) => (
                            <div key={item.title} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-14 h-14 bg-primary-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <item.icon className="w-7 h-7 text-primary-400" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-dark-400 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
