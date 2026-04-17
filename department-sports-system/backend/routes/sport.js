const express = require('express');
const router = express.Router();
const { createSport, getSports } = require('../controllers/sportController');
const { auth, adminAuth } = require('../middleware/auth');

router.post('/', adminAuth, createSport);
router.get('/', getSports);

module.exports = router;
