const express = require('express');
const router = express.Router();
const pollController = require('../controllers/poll.controller');
const auth = require('../middleware/auth');

router.post('/', auth, pollController.createPoll);
router.get('/:id', pollController.getPollById);
router.get('/', pollController.listPolls);
router.patch('/:id/publish', auth, pollController.publishPoll);

module.exports = router;
