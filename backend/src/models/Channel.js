import mongoose from 'mongoose';

const channelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  community: { type: mongoose.Schema.Types.ObjectId, ref: 'Community', required: true }
}, { timestamps: true });

export default mongoose.model('Channel', channelSchema);
