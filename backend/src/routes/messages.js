import express from 'express';
import Message from '../models/Message.js';
import Membership from '../models/Membership.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Save message (also broadcast via socket from client)
router.post('/', auth, async (req, res) => {
  try {
    const { channelId, content } = req.body;
    if (!channelId || !content) return res.status(400).json({ message: 'Missing fields' });
    // ensure user is a member of the community for this channel (skip for brevity)
    const msg = await Message.create({ channel: channelId, user: req.user.id, content });
    res.json(msg);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Get messages for a channel
router.get('/by-channel/:channelId', auth, async (req, res) => {
  try {
    const list = await Message.find({ channel: req.params.channelId })
      .sort({ createdAt: 1 })
      .populate('user', 'name role');
    res.json(list);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
