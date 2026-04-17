const Department = require('../models/Department');

exports.createDepartment = async (req, res) => {
    try {
        const { name } = req.body;
        let department = await Department.findOne({ name });

        if (department) {
            return res.status(400).json({ message: 'Department already exists' });
        }

        department = new Department({ name });
        await department.save();

        res.status(201).json(department);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getDepartments = async (req, res) => {
    try {
        const departments = await Department.find().sort({ name: 1 });
        res.json(departments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getLeaderboard = async (req, res) => {
    try {
        const leaderboard = await Department.find().sort({ totalPoints: -1, name: 1 });
        res.json(leaderboard);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
