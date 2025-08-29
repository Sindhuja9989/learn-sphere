import express from 'express';
import Resource from '../models/Resource.js';
import Membership from '../models/Membership.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Create resource (per community)
router.post('/', auth, async (req, res) => {
  try {
    const { communityId, title, url, description } = req.body;
    const resrc = await Resource.create({ community: communityId, title, url, description, postedBy: req.user.id });
    res.json(resrc);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// List resources for a community
router.get('/by-community/:communityId', auth, async (req, res) => {
  try {
    const list = await Resource.find({ community: req.params.communityId }).sort({ createdAt: -1 });
    res.json(list);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
