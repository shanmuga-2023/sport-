const express = require('express');
const router = express.Router();
const { registerParticipant, getParticipantsBySport, getMyRegistrations, getAllParticipants } = require('../controllers/participantController');
const { auth, adminAuth } = require('../middleware/auth');

router.post('/register', auth, registerParticipant);
router.get('/all', auth, adminAuth, getAllParticipants);
router.get('/me', auth, getMyRegistrations);
router.get('/sport/:sportId', auth, adminAuth, getParticipantsBySport);

module.exports = router;
