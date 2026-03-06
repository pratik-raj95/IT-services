const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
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
    shortDescription: {
        type: String,
        required: [true, 'Short description is required']
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    icon: {
        type: String,
        default: 'Code'
    },
    features: [{
        type: String
    }],
    image: {
        type: String,
        default: ''
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

serviceSchema.pre('validate', function (next) {
    if (this.title && !this.slug) {
        this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    next();
});

module.exports = mongoose.model('Service', serviceSchema);
