import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetType: {
      type: String,
      enum: ['RESOURCE', 'USER', 'REQUEST', 'DELIVERY'],
      required: true
    },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
    reason: {
      type: String,
      required: true,
      enum: [
        'Fake Listing',
        'Misleading Information',
        'Wrong Quantity',
        'Damaged Resource',
        'Suspicious User',
        'Inappropriate Content',
        'Other'
      ]
    },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ['OPEN', 'UNDER_REVIEW', 'RESOLVED', 'REJECTED'],
      default: 'OPEN'
    },
    adminNotes: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Report', reportSchema);
