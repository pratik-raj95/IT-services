const ContactMessage = require('../models/ContactMessage');

// @desc    Submit contact form (public)
// @route   POST /api/contact
exports.submitContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const contact = await ContactMessage.create({ name, email, subject, message });
        res.status(201).json({ message: 'Message sent successfully!', contact });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all contact messages (admin)
// @route   GET /api/contact
exports.getMessages = async (req, res) => {
    try {
        const messages = await ContactMessage.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark message as read
// @route   PUT /api/contact/:id/read
exports.markAsRead = async (req, res) => {
    try {
        const message = await ContactMessage.findByIdAndUpdate(
            req.params.id,
            { isRead: true },
            { new: true }
        );
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }
        res.json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
exports.deleteMessage = async (req, res) => {
    try {
        const message = await ContactMessage.findByIdAndDelete(req.params.id);
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }
        res.json({ message: 'Message deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
