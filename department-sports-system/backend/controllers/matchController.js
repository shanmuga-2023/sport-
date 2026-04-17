const Match = require('../models/Match');
const Department = require('../models/Department');

exports.recordMatch = async (req, res) => {
    try {
        const { sportId, winnerDepartmentId, runnerDepartmentId, winnerPoints, runnerPoints } = req.body;

        if (!sportId || !winnerDepartmentId || !runnerDepartmentId) {
            return res.status(400).json({ message: 'Missing required match details' });
        }

        if (winnerDepartmentId === runnerDepartmentId) {
            return res.status(400).json({ message: 'Winner and runner must be different departments' });
        }

        // Default points
        const wPoints = winnerPoints || 10;
        const rPoints = runnerPoints || 5;

        const match = new Match({
            sport: sportId,
            winnerDepartment: winnerDepartmentId,
            runnerDepartment: runnerDepartmentId,
            winnerPoints: wPoints,
            runnerPoints: rPoints
        });

        await match.save();

        // Update department scores
        await Department.findByIdAndUpdate(winnerDepartmentId, { $inc: { totalPoints: wPoints } });
        await Department.findByIdAndUpdate(runnerDepartmentId, { $inc: { totalPoints: rPoints } });

        res.status(201).json(match);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getMatches = async (req, res) => {
    try {
        const matches = await Match.find()
            .populate('sport', 'name')
            .populate('winnerDepartment', 'name')
            .populate('runnerDepartment', 'name')
            .sort({ createdAt: -1 });

        res.json(matches);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
