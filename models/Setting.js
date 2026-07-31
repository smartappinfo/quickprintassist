import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  _id: { type: String, required: true },
 
  allowStartNow: { type: Boolean, default: true },
}, {
  timestamps: true
});

export default mongoose.models.Setting || mongoose.model('Setting', settingSchema);
