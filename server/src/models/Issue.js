import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  title: { type: String, required: true, minlength: 4, maxlength: 100 },
  description: { type: String, default: '', maxlength: 2000 },
  status: { type: String, enum: ['open','in_progress','done'], default: 'open', index: true },
  priority: { type: String, enum: ['low','medium','high'], default: 'medium', index: true },
  tags: [{ type: String, index: true }],
  assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

issueSchema.index({ title: 'text', description: 'text' });

const Issue = mongoose.model('Issue', issueSchema);
export default Issue;
