const Sport = require('../models/Sport');

exports.createSport = async (req, res) => {
    try {
        const { name, maxPlayers, type } = req.body;

        let sport = await Sport.findOne({ name });
        if (sport) {
            return res.status(400).json({ message: 'Sport already exists' });
        }

        sport = new Sport({ name, maxPlayers, type });
        await sport.save();

        res.status(201).json(sport);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getSports = async (req, res) => {
    try {
        const sports = await Sport.find().sort({ name: 1 });
        res.json(sports);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
