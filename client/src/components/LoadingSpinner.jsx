import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ size = 'default', text = 'Loading...' }) => {
    const sizeClasses = {
        small: 'w-5 h-5',
        default: 'w-8 h-8',
        large: 'w-12 h-12',
    };

    return (
        <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className={`${sizeClasses[size]} text-primary-600 animate-spin`} />
            {text && <p className="mt-4 text-dark-500 font-medium">{text}</p>}
        </div>
    );
};

export default LoadingSpinner;
