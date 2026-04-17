const express = require('express');
const router = express.Router();
const { recordMatch, getMatches } = require('../controllers/matchController');
const { auth, adminAuth } = require('../middleware/auth');

router.post('/', adminAuth, recordMatch);
router.get('/', getMatches);

module.exports = router;
