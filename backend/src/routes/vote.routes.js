const express = require('express');
const router = express.Router();
const voteController = require('../controllers/vote.controller');
const auth = require('../middleware/auth');

router.post('/', auth, voteController.castVote);

module.exports = router;
