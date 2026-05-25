import mongoose from 'mongoose';

const DateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  emoji: { type: String, default: '🌸' },
  desc:  { type: String, default: '' },
  tone:  { type: String, default: 't-pink' },
  due:   { type: String, default: '' },
}, { timestamps: true });

export default mongoose.models.Date || mongoose.model('Date', DateSchema);
