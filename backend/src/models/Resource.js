import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'FOOD & GROCERIES',
        'BOOKS',
        'EDUCATIONAL SUPPLIES',
        'ELECTRONICS & DIGITAL DEVICES',
        'FURNITURE',
        'CLOTHING & ESSENTIALS',
        'HOUSEHOLD & COMMUNITY ITEMS',
        'TOOLS, SPORTS & REUSABLE EQUIPMENT'
      ]
    },
    subcategory: { type: String, required: true },
    description: { type: String, required: true },
    images: [{ type: String }],
    quantity: { type: Number, required: true, min: 1 },
    availableQuantity: { type: Number, required: true, min: 0 },
    condition: {
      type: String,
      enum: ['NEW', 'LIKE_NEW', 'GOOD', 'FAIR', 'NEEDS_REPAIR'],
      default: 'GOOD'
    },
    listingType: {
      type: String,
      enum: ['FREE', 'AFFORDABLE'],
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (val) {
          if (this.listingType === 'FREE') return val === 0;
          if (this.listingType === 'AFFORDABLE') return val >= 0;
          return true;
        },
        message: 'Price must be 0 for FREE resources and > 0 for AFFORDABLE resources.'
      }
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true
      },
      address: { type: String, required: true },
      city: { type: String, default: 'Salem' },
      state: { type: String, default: 'Tamil Nadu' }
    },
    availabilityStart: { type: Date, default: Date.now },
    availabilityEnd: { type: Date },
    pickupAvailable: { type: Boolean, default: true },
    deliveryAvailable: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ['AVAILABLE', 'RESERVED', 'COMPLETED', 'EXPIRED', 'HIDDEN'],
      default: 'AVAILABLE'
    },
    verificationStatus: {
      type: String,
      enum: ['APPROVED', 'PENDING_REVIEW', 'REJECTED'],
      default: 'APPROVED'
    },
    categoryDetails: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

resourceSchema.index({ location: '2dsphere' });
resourceSchema.index({ category: 1, subcategory: 1 });
resourceSchema.index({ listingType: 1, status: 1 });

export default mongoose.model('Resource', resourceSchema);
