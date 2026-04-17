const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
    sport: { type: mongoose.Schema.Types.ObjectId, ref: 'Sport', required: true },
    winnerDepartment: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    runnerDepartment: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    winnerPoints: { type: Number, default: 10 },
    runnerPoints: { type: Number, default: 5 },
    status: { type: String, enum: ['completed'], default: 'completed' }
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);
