const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    excerpt: {
        type: String,
        required: [true, 'Excerpt is required']
    },
    author: {
        type: String,
        default: 'Admin'
    },
    tags: [{
        type: String
    }],
    image: {
        type: String,
        default: ''
    },
    isPublished: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

blogSchema.pre('validate', function (next) {
    if (this.title && !this.slug) {
        this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    next();
});

module.exports = mongoose.model('Blog', blogSchema);
