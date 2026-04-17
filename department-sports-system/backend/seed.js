const mongoose = require('mongoose');
const Department = require('./models/Department');

const departments = [
    { name: 'Computer Science' },
    { name: 'Information Technology' },
    { name: 'Electronics' },
    { name: 'Mechanical' },
    { name: 'Civil' }
];

const uri = "mongodb+srv://shanmugasundaram12005_db_user:IORQNEnhqhHAhVjz@cluster0.d515xex.mongodb.net/sports_management_system?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(uri)
    .then(async () => {
        console.log("MongoDB Connected");

        // Clear existing just in case
        await Department.deleteMany({});

        // Seed new departments
        await Department.insertMany(departments);
        console.log("Departments seeded successfully!");

        process.exit();
    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    });
