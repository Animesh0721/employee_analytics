const express = require('express');
const { generateRecommendation } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
router.use(protect);
router.post('/recommend', generateRecommendation);

module.exports = router;
