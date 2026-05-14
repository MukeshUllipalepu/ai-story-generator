const express = require('express');
const { generateStory } = require('../controllers/storyController');

const router = express.Router();

router.post('/generate-story', generateStory);

module.exports = router;
