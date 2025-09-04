import { Router } from 'express';
import { body, validationResult, param, query } from 'express-validator';
import Issue from '../models/Issue.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Create
router.post('/',
  requireAuth,
  body('title').isString().isLength({ min: 4, max: 100 }),
  body('description').optional().isString().isLength({ max: 2000 }),
  body('status').optional().isIn(['open','in_progress','done']),
  body('priority').optional().isIn(['low','medium','high']),
  body('tags').optional().isArray(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ error: 'Validation error', details: errors.array() });

    const issue = await Issue.create({ ...req.body, assignee: req.user?._id });
    res.status(201).json(issue);
  }
);

// List with pagination, filters, search, sort
router.get('/',
  requireAuth,
  query('page').optional().toInt(),
  query('limit').optional().toInt(),
  query('status').optional().isIn(['open','in_progress','done']),
  query('priority').optional().isIn(['low','medium','high']),
  query('tags').optional().isString(),
  query('q').optional().isString(),
  query('sortBy').optional().isIn(['createdAt','priority','updatedAt']),
  query('order').optional().isIn(['asc','desc']),
  async (req, res) => {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      tags,
      q,
      sortBy = 'updatedAt',
      order = 'desc',
    } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (tags) filter.tags = { $in: tags.split(',').map(t => t.trim()).filter(Boolean) };
    if (q) filter.$text = { $search: q };

    const sort = { [sortBy]: order === 'asc' ? 1 : -1 };

    const [items, total] = await Promise.all([
      Issue.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
      Issue.countDocuments(filter),
    ]);

    res.json({
      items,
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit),
    });
  }
);

// Get by id
router.get('/:id',
  requireAuth,
  param('id').isMongoId(),
  async (req, res) => {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ error: 'Issue not found' });
    res.json(issue);
  }
);

// Update
router.patch('/:id',
  requireAuth,
  param('id').isMongoId(),
  body('title').optional().isString().isLength({ min: 4, max: 100 }),
  body('description').optional().isString().isLength({ max: 2000 }),
  body('status').optional().isIn(['open','in_progress','done']),
  body('priority').optional().isIn(['low','medium','high']),
  body('tags').optional().isArray(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ error: 'Validation error', details: errors.array() });

    const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!issue) return res.status(404).json({ error: 'Issue not found' });
    res.json(issue);
  }
);

// Delete
router.delete('/:id',
  requireAuth,
  param('id').isMongoId(),
  async (req, res) => {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) return res.status(404).json({ error: 'Issue not found' });
    res.json({ ok: true });
  }
);

export default router;
