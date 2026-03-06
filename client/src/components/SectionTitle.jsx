const SectionTitle = ({ subtitle, title, description, center = true, light = false }) => {
    return (
        <div className={`mb-16 ${center ? 'text-center' : ''}`}>
            {subtitle && (
                <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider uppercase mb-4 ${light
                        ? 'bg-white/10 text-white/90'
                        : 'bg-primary-50 text-primary-600'
                    }`}>
                    {subtitle}
                </span>
            )}
            <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6 ${light ? 'text-white' : 'text-dark-900'
                }`}>
                {title}
            </h2>
            {description && (
                <p className={`max-w-3xl text-lg leading-relaxed ${center ? 'mx-auto' : ''
                    } ${light ? 'text-white/70' : 'text-dark-500'}`}>
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionTitle;
