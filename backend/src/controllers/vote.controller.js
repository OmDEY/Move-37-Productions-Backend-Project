const prisma = require('../prismaClient');
const createError = require('http-errors');

exports.castVote = async (req, res, next) => {
  const io = req.app.get('io');
  try {
    const { pollOptionId } = req.body;
    const userId = req.user.id;
    if (!pollOptionId) throw createError(400, 'pollOptionId required');

    // fetch option (and its poll)
    const option = await prisma.pollOption.findUnique({
      where: { id: Number(pollOptionId) },
      include: { poll: true }
    });
    if (!option) throw createError(404, 'Poll option not found');

    const pollId = option.pollId;

    // check if user already voted on this poll
    const existingVote = await prisma.vote.findFirst({
      where: { userId, pollId }
    });
    if (existingVote) throw createError(409, 'User already voted on this poll');

    // create vote
    const vote = await prisma.vote.create({
      data: {
        userId,
        pollId,
        pollOptionId: Number(pollOptionId)
      }
    });

    // compute updated counts for the poll options
    const options = await prisma.pollOption.findMany({
      where: { pollId },
      include: { votes: true }
    });

    const result = options.map(opt => ({ id: opt.id, text: opt.text, votes: opt.votes.length }));

    // emit updated results to room for that poll
    if (io) {
      io.to(`poll:${pollId}`).emit('pollUpdated', { pollId, options: result });
    }

    res.status(201).json({ message: 'Voted', pollId, optionId: pollOptionId, results: result });
  } catch (err) { next(err); }
};
