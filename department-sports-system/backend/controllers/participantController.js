const Participant = require('../models/Participant');
const Sport = require('../models/Sport');

exports.registerParticipant = async (req, res) => {
    try {
        const { sportId } = req.body;
        const userId = req.user.id;
        const departmentId = req.user.department;

        if (!departmentId) {
            return res.status(400).json({ message: 'You must belong to a department to register for sports' });
        }

        const sport = await Sport.findById(sportId);
        if (!sport) {
            return res.status(404).json({ message: 'Sport not found' });
        }

        // Check if user already registered for this sport
        let existingParticipant = await Participant.findOne({ user: userId, sport: sportId });
        if (existingParticipant) {
            return res.status(400).json({ message: 'You are already registered for this sport' });
        }

        const participant = new Participant({
            user: userId,
            department: departmentId,
            sport: sportId
        });

        await participant.save();

        res.status(201).json(participant);
    } catch (err) {
        console.error(err.message);
        // Duplicate key error code in MongoDB
        if (err.code === 11000) {
            return res.status(400).json({ message: 'You are already registered for this sport' });
        }
        res.status(500).send('Server Error');
    }
};

exports.getParticipantsBySport = async (req, res) => {
    try {
        const { sportId } = req.params;
        const participants = await Participant.find({ sport: sportId })
            .populate('user', 'name email')
            .populate('department', 'name');

        res.json(participants);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getMyRegistrations = async (req, res) => {
    try {
        const participants = await Participant.find({ user: req.user.id })
            .populate('sport', 'name maxPlayers type');
        res.json(participants);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getAllParticipants = async (req, res) => {
    try {
        const participants = await Participant.find()
            .populate('user', 'name email')
            .populate('sport', 'name type')
            .populate('department', 'name');

        res.json(participants);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
