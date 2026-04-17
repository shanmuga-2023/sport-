const mongoose = require('mongoose');

const sportSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    maxPlayers: { type: Number, required: true },
    type: { type: String, enum: ['individual', 'team'], default: 'team' }
}, { timestamps: true });

module.exports = mongoose.model('Sport', sportSchema);
