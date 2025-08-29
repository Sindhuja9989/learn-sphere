import express from 'express';
import Channel from '../models/Channel.js';
import Membership from '../models/Membership.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Create channel in a community (members can create; adjust to moderators/admin only if desired)
router.post('/', auth, async (req, res) => {
  try {
    const { name, communityId } = req.body;
    const member = await Membership.findOne({ user: req.user.id, community: communityId });
    if (!member) return res.status(403).json({ message: 'Join the community first' });
    const ch = await Channel.create({ name, community: communityId });
    res.json(ch);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// List channels by community
router.get('/by-community/:communityId', auth, async (req, res) => {
  try {
    const ch = await Channel.find({ community: req.params.communityId }).sort({ createdAt: 1 });
    res.json(ch);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
