import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import { useApi } from '../hooks/useApi';

const Blog = () => {
    const { data: blogs, loading } = useApi('/blogs');

    const sampleBlogs = [
        { _id: '1', title: 'The Future of AI in Enterprise Software', slug: 'future-of-ai-enterprise', excerpt: 'Explore how artificial intelligence is reshaping enterprise software development and business operations worldwide.', author: 'Alex Thompson', tags: ['AI', 'Enterprise'], createdAt: '2024-12-15T00:00:00Z' },
        { _id: '2', title: 'Cloud Migration Best Practices for 2025', slug: 'cloud-migration-best-practices', excerpt: 'A comprehensive guide to planning and executing a successful cloud migration strategy for your organization.', author: 'Priya Sharma', tags: ['Cloud', 'DevOps'], createdAt: '2024-12-10T00:00:00Z' },
        { _id: '3', title: 'Building Scalable React Applications', slug: 'scalable-react-applications', excerpt: 'Learn the architectural patterns and best practices for building large-scale React applications that perform well.', author: 'James Wilson', tags: ['React', 'Frontend'], createdAt: '2024-12-05T00:00:00Z' },
        { _id: '4', title: 'Cybersecurity Trends to Watch', slug: 'cybersecurity-trends', excerpt: 'Stay ahead of the curve with these emerging cybersecurity trends and best practices for protecting your digital assets.', author: 'Lisa Chang', tags: ['Security', 'Trends'], createdAt: '2024-11-28T00:00:00Z' },
        { _id: '5', title: 'Introduction to Microservices Architecture', slug: 'microservices-intro', excerpt: 'Understand the fundamentals of microservices architecture and when it makes sense for your application.', author: 'James Wilson', tags: ['Backend', 'Architecture'], createdAt: '2024-11-20T00:00:00Z' },
        { _id: '6', title: 'The Rise of Low-Code Platforms', slug: 'low-code-platforms', excerpt: 'Exploring how low-code platforms are democratizing software development and changing the industry.', author: 'Alex Thompson', tags: ['Trends', 'Development'], createdAt: '2024-11-15T00:00:00Z' },
    ];

    const displayBlogs = blogs && blogs.length > 0 ? blogs : sampleBlogs;

    return (
        <>
            <SEO title="Blog" description="Read our latest insights on technology, development, and IT industry trends." />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                            Our Blog
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-6">
                            Insights & <span className="gradient-text">Articles</span>
                        </h1>
                        <p className="text-xl text-dark-300 leading-relaxed">
                            Stay updated with the latest trends, insights, and best practices in technology.
                        </p>
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="section-padding">
                <div className="container-custom">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {displayBlogs.map((blog) => (
                                <Link
                                    key={blog._id}
                                    to={`/blog/${blog.slug}`}
                                    className="group bg-white rounded-3xl overflow-hidden card-hover border border-dark-100"
                                >
                                    <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                                        <span className="text-5xl font-bold gradient-text font-heading">
                                            {blog.title.split(' ').map(w => w[0]).join('').slice(0, 2)}
                                        </span>
                                    </div>
                                    <div className="p-8">
                                        <div className="flex items-center gap-4 text-sm text-dark-400 mb-4">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <User className="w-3.5 h-3.5" />
                                                {blog.author}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold font-heading text-dark-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                                            {blog.title}
                                        </h3>
                                        <p className="text-dark-500 text-sm leading-relaxed mb-4 line-clamp-3">
                                            {blog.excerpt}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {blog.tags?.map((tag) => (
                                                <span key={tag} className="px-2.5 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-lg">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <span className="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                                            Read More <ArrowRight className="w-4 h-4" />
                                        </span>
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

export default Blog;
