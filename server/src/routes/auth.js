import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { config } from '../config.js';

const router = Router();

function issueToken(userId) {
  const payload = { sub: userId };
  return jwt.sign(payload, config.jwtSecret, { expiresIn: config.accessTtl });
}

router.post('/register',
  body('email').isEmail(),
  body('name').isString().isLength({ min: 2, max: 100 }),
  body('password').isLength({ min: 6 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ error: 'Validation error', details: errors.array() });

    const { email, name, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: 'Email already in use' });

    const user = await User.create({ email, name, password });
    const token = issueToken(user._id.toString());
    res.status(201).json({ token, user: { id: user._id, email: user.email, name: user.name } });
  }
);

router.post('/login',
  body('email').isEmail(),
  body('password').isString(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ error: 'Validation error', details: errors.array() });

    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });

    const token = issueToken(user._id.toString());
    res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
  }
);

export default router;
