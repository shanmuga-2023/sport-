const mongoose = require('mongoose');
const Sport = require('./models/Sport');

const sports = [
    { name: 'Cricket', type: 'team', maxPlayers: 15 },
    { name: 'Football', type: 'team', maxPlayers: 15 },
    { name: 'Volleyball', type: 'team', maxPlayers: 12 },
    { name: 'Badminton', type: 'individual', maxPlayers: 2 },
    { name: 'Table Tennis', type: 'individual', maxPlayers: 2 },
    { name: 'Chess', type: 'individual', maxPlayers: 1 },
    { name: 'Athletics (100m)', type: 'individual', maxPlayers: 1 }
];

const uri = "mongodb+srv://shanmugasundaram12005_db_user:IORQNEnhqhHAhVjz@cluster0.d515xex.mongodb.net/sports_management_system?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(uri)
    .then(async () => {
        console.log("MongoDB Connected");

        // Clear existing just in case
        await Sport.deleteMany({});

        // Seed new sports
        await Sport.insertMany(sports);
        console.log("Sports seeded successfully!");

        process.exit();
    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    });
