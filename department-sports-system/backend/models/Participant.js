const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    sport: { type: mongoose.Schema.Types.ObjectId, ref: 'Sport', required: true }
}, { timestamps: true });

// A user can only register once per sport
participantSchema.index({ user: 1, sport: 1 }, { unique: true });

module.exports = mongoose.model('Participant', participantSchema);
