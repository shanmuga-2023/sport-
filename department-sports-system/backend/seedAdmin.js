const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const uri = "mongodb+srv://shanmugasundaram12005_db_user:IORQNEnhqhHAhVjz@cluster0.d515xex.mongodb.net/sports_management_system?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
    .then(async () => {
        console.log("MongoDB Connected");

        // Check if admin already exists
        const adminExists = await User.findOne({ email: 'admin@sports.com' });
        if (adminExists) {
            console.log("Admin account already exists!");
            console.log("Credentials:");
            console.log("Email: admin@sports.com");
            console.log("Password: adminpassword!");
            process.exit(0);
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('adminpassword!', salt);

        const admin = new User({
            name: 'System Admin',
            email: 'admin@sports.com',
            password: hashedPassword,
            role: 'admin'
        });

        await admin.save();
        console.log("Admin account created successfully!");
        console.log("You can now login with:");
        console.log("Email: admin@sports.com");
        console.log("Password: adminpassword!");

        process.exit();
    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    });
