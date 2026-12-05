const express = require('express');
const { protect, requireTrainer } = require('../middleware/auth.middleware');
const {
  getMembers,
  getMemberProfile,
  getTrainerAnalytics,
} = require('../controllers/member-plans.controller');

const router = express.Router();

router.use(protect, requireTrainer);
router.get('/analytics', getTrainerAnalytics);
router.get('/', getMembers);
router.get('/:memberId', getMemberProfile);

module.exports = router;
