import mongoose from 'mongoose';

const resourceRequestSchema = new mongoose.Schema(
  {
    resource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    requestedQuantity: { type: Number, required: true, min: 1 },
    listingType: { type: String, enum: ['FREE', 'AFFORDABLE'], required: true },
    resourceAmount: { type: Number, required: true, default: 0 },
    deliveryRequired: { type: Boolean, default: false },
    deliveryFee: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true, default: 0 },
    pickupMethod: { type: String, enum: ['SELF_PICKUP', 'DELIVERY'], required: true },
    pickupAddress: { type: String, required: true },
    deliveryAddress: { type: String, default: '' },
    deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: {
      type: String,
      enum: [
        'PENDING',
        'ACCEPTED',
        'REJECTED',
        'CANCELLED',
        'DELIVERY_REQUESTED',
        'PICKUP_SCHEDULED',
        'PICKED_UP',
        'OUT_FOR_DELIVERY',
        'DELIVERED',
        'COMPLETED'
      ],
      default: 'PENDING'
    },
    paymentStatus: {
      type: String,
      enum: ['NOT_REQUIRED', 'PENDING', 'PAID', 'REFUNDED'],
      default: 'NOT_REQUIRED'
    },
    pickupOtp: { type: String, default: '' },
    deliveryOtp: { type: String, default: '' },
    scheduledPickup: { type: Date },
    scheduledDelivery: { type: Date },
    notes: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('ResourceRequest', resourceRequestSchema);
