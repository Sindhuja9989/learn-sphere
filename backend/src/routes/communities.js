import express from 'express';
import Community from '../models/Community.js';
import Membership from '../models/Membership.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Create community
router.post('/', auth, async (req, res) => {
  try {
    const { name, description } = req.body;
    const c = await Community.create({ name, description, createdBy: req.user.id });
    await Membership.create({ user: req.user.id, community: c._id, role: 'admin' });
    res.json(c);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// List communities (user is a member or all)
router.get('/', auth, async (req, res) => {
  try {
    const memberships = await Membership.find({ user: req.user.id }).select('community');
    const ids = memberships.map(m => m.community);
    const list = await Community.find({ _id: { $in: ids } }).sort({ createdAt: -1 });
    res.json(list);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Join community
router.post('/:id/join', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const m = await Membership.findOneAndUpdate(
      { user: req.user.id, community: id },
      { $setOnInsert: { role: 'member' } },
      { new: true, upsert: true }
    );
    res.json(m);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
