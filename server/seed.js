const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Check if admin exists
        const existingAdmin = await User.findOne({ email: 'admin@itservices.com' });
        if (existingAdmin) {
            console.log('Admin user already exists');
            process.exit(0);
        }

        // Create admin user
        await User.create({
            name: 'Admin',
            email: 'admin@itservices.com',
            password: 'admin123456',
            role: 'admin'
        });

        console.log('Admin user created successfully');
        console.log('Email: admin@itservices.com');
        console.log('Password: admin123456');
        process.exit(0);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedAdmin();
