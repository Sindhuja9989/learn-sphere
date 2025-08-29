import express from 'express';
import Message from '../models/Message.js';
import Resource from '../models/Resource.js';
import Membership from '../models/Membership.js';
import Channel from '../models/Channel.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Simple engagement analytics for a community
router.get('/community/:communityId', auth, async (req, res) => {
  try {
    const { communityId } = req.params;
    const [messages, resources, channels, members] = await Promise.all([
      Message.countDocuments({}).exec(),           // rough; could filter by channels in community
      Resource.countDocuments({ community: communityId }).exec(),
      Channel.countDocuments({ community: communityId }).exec(),
      Membership.countDocuments({ community: communityId }).exec(),
    ]);
    res.json({ messages, resources, channels, members });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
