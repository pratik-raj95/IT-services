import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import { useApi } from '../hooks/useApi';

const BlogDetail = () => {
    const { slug } = useParams();
    const { data: blog, loading } = useApi(`/blogs/${slug}`);

    const sampleBlog = {
        title: slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        excerpt: 'An in-depth look at the latest technology trends and best practices.',
        content: `
      <p>Technology continues to evolve at a rapid pace, and staying ahead of the curve is essential for businesses that want to maintain a competitive edge. In this article, we explore the key trends and best practices that are shaping the future of our industry.</p>
      
      <h2>The Changing Landscape</h2>
      <p>The digital transformation is not just a buzzword – it's a reality that every organization needs to embrace. From cloud computing to artificial intelligence, the tools and technologies available today are more powerful than ever before.</p>
      
      <h2>Key Takeaways</h2>
      <p>Understanding these trends is crucial for making informed decisions about your technology strategy. Whether you're a startup or an established enterprise, the principles of innovation, scalability, and user-centric design remain constant.</p>
      
      <h2>Looking Ahead</h2>
      <p>As we look to the future, the integration of AI, cloud services, and modern development practices will continue to drive innovation across all industries. Organizations that invest in these areas will be well-positioned for success.</p>
    `,
        author: 'Infrol ITIT Solutions  Team',
        tags: ['Technology', 'Insights'],
        createdAt: new Date().toISOString(),
    };

    const displayBlog = blog || sampleBlog;

    if (loading) return <div className="pt-32"><LoadingSpinner /></div>;

    return (
        <>
            <SEO title={displayBlog.title} description={displayBlog.excerpt} />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950">
                <div className="container-custom relative z-10">
                    <Link to="/blog" className="inline-flex items-center text-primary-300 hover:text-white mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
                    </Link>
                    <div className="max-w-3xl">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {displayBlog.tags?.map((tag) => (
                                <span key={tag} className="px-3 py-1 bg-primary-500/20 text-primary-300 text-sm font-medium rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading mb-6">
                            {displayBlog.title}
                        </h1>
                        <div className="flex items-center gap-6 text-dark-300">
                            <span className="flex items-center gap-2">
                                <User className="w-4 h-4" /> {displayBlog.author}
                            </span>
                            <span className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {new Date(displayBlog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto">
                        <div
                            className="prose prose-lg prose-dark-700 max-w-none
                prose-headings:font-heading prose-headings:text-dark-900
                prose-p:text-dark-600 prose-p:leading-relaxed
                prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline
                prose-strong:text-dark-900"
                            dangerouslySetInnerHTML={{ __html: displayBlog.content }}
                        />
                    </div>
                </div>
            </section>
        </>
    );
};

export default BlogDetail;
