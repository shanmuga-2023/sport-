const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5005;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/departments', require('./routes/department'));
app.use('/api/sports', require('./routes/sport'));
app.use('/api/participants', require('./routes/participant'));
app.use('/api/matches', require('./routes/match'));

// Connect to MongoDB
const uri = "mongodb+srv://shanmugasundaram12005_db_user:IORQNEnhqhHAhVjz@cluster0.d515xex.mongodb.net/sports_management_system?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(uri)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Basic route
app.get('/', (req, res) => {
    res.send('Smart Sports API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
