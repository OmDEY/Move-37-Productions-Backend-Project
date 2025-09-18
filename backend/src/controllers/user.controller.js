const prisma = require('../prismaClient');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const createError = require('http-errors');

const saltRounds = 10;

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password || !name) throw createError(400, 'name, email, password required');

    const existing = await prisma.user.findUnique({ where: { email }});
    if (existing) throw createError(409, 'Email already used');

    const hash = await bcrypt.hash(password, saltRounds);
    const user = await prisma.user.create({
      data: { name, email, passwordHash: hash }
    });
    res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw createError(400, 'email and password required');

    const user = await prisma.user.findUnique({ where: { email }});
    if (!user) throw createError(401, 'Invalid credentials');

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw createError(401, 'Invalid credentials');

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email }});
  } catch (err) { next(err); }
};

exports.getUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const user = await prisma.user.findUnique({ where: { id }});
    if (!user) throw createError(404, 'User not found');
    res.json({ id: user.id, name: user.name, email: user.email });
  } catch (err) { next(err); }
};

exports.listUsers = async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({ select: { id: true, name: true, email: true }});
    res.json(users);
  } catch (err) { next(err); }
};
