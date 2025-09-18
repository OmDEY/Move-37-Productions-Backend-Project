const prisma = require('../prismaClient');
const createError = require('http-errors');

exports.createPoll = async (req, res, next) => {
  try {
    const { question, options } = req.body;
    if (!question || !Array.isArray(options) || options.length < 2) {
      throw createError(400, 'question and at least 2 options required');
    }
    const creatorId = req.user.id;
    const poll = await prisma.poll.create({
      data: { 
        question,
        creatorId,
        options: { create: options.map(text => ({ text })) }
      },
      include: { options: true }
    });
    res.status(201).json(poll);
  } catch (err) { next(err); }
};

exports.getPollById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const poll = await prisma.poll.findUnique({
      where: { id },
      include: {
        options: {
          include: {
            votes: { select: { id: true } } // we'll compute counts
          }
        },
        creator: { select: { id: true, name: true, email: true } }
      }
    });
    if (!poll) throw createError(404, 'Poll not found');

    // map vote counts
    const optionsWithCounts = poll.options.map(opt => ({
      id: opt.id,
      text: opt.text,
      votes: opt.votes.length
    }));

    res.json({
      id: poll.id,
      question: poll.question,
      isPublished: poll.isPublished,
      createdAt: poll.createdAt,
      updatedAt: poll.updatedAt,
      creator: poll.creator,
      options: optionsWithCounts
    });
  } catch (err) { next(err); }
};

exports.listPolls = async (req, res, next) => {
  try {
    const polls = await prisma.poll.findMany({
      include: {
        options: {
          include: { votes: { select: { id: true } } }
        },
        creator: { select: { id: true, name: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    const result = polls.map(p => ({
      id: p.id,
      question: p.question,
      isPublished: p.isPublished,
      createdAt: p.createdAt,
      creator: p.creator,
      options: p.options.map(o => ({ id: o.id, text: o.text, votes: o.votes.length }))
    }));
    res.json(result);
  } catch (err) { next(err); }
};

exports.publishPoll = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const poll = await prisma.poll.findUnique({ where: { id }});
    if (!poll) throw createError(404, 'Poll not found');
    if (poll.creatorId !== req.user.id) throw createError(403, 'Only creator can publish');

    const updated = await prisma.poll.update({
      where: { id },
      data: { isPublished: true }
    });
    res.json(updated);
  } catch (err) { next(err); }
};
