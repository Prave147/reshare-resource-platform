import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      required: true,
      enum: [
        'REQUEST_SUBMITTED',
        'REQUEST_ACCEPTED',
        'REQUEST_REJECTED',
        'DELIVERY_REQUESTED',
        'DELIVERY_PARTNER_ASSIGNED',
        'PICKUP_STARTED',
        'PICKUP_CONFIRMED',
        'OUT_FOR_DELIVERY',
        'DELIVERED',
        'RESOURCE_COMPLETED',
        'VERIFICATION_APPROVED',
        'VERIFICATION_REJECTED',
        'SYSTEM'
      ]
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    relatedResource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource' },
    relatedRequest: { type: mongoose.Schema.Types.ObjectId, ref: 'ResourceRequest' },
    relatedDelivery: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryTask' },
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);
