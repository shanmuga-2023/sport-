const express = require('express');
const router = express.Router();
const { createDepartment, getDepartments, getLeaderboard } = require('../controllers/departmentController');
const { auth, adminAuth } = require('../middleware/auth');

router.post('/', adminAuth, createDepartment);
router.get('/', getDepartments);
router.get('/leaderboard', getLeaderboard);

module.exports = router;
