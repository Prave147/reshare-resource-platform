import mongoose from 'mongoose';

const resourceNeedSchema = new mongoose.Schema(
  {
    organization: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    subcategory: { type: String, default: '' },
    description: { type: String, required: true },
    quantityRequired: { type: Number, required: true, min: 1 },
    quantityReceived: { type: Number, default: 0, min: 0 },
    urgency: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      default: 'MEDIUM'
    },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
      address: { type: String, required: true },
      city: { type: String, default: 'Salem' }
    },
    neededBefore: { type: Date },
    status: {
      type: String,
      enum: ['OPEN', 'PARTIALLY_FULFILLED', 'FULFILLED', 'CLOSED'],
      default: 'OPEN'
    }
  },
  { timestamps: true }
);

resourceNeedSchema.index({ location: '2dsphere' });

export default mongoose.model('ResourceNeed', resourceNeedSchema);
