import mongoose from 'mongoose';

const deliveryTaskSchema = new mongoose.Schema(
  {
    request: { type: mongoose.Schema.Types.ObjectId, ref: 'ResourceRequest', required: true },
    deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    pickupLocation: {
      address: { type: String, required: true },
      coordinates: { type: [Number], required: true }
    },
    deliveryLocation: {
      address: { type: String, required: true },
      coordinates: { type: [Number], required: true }
    },
    distance: { type: Number, required: true, default: 2.5 },
    deliveryFee: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        'DELIVERY_REQUESTED',
        'ASSIGNED',
        'PICKUP_STARTED',
        'PICKED_UP',
        'DELIVERED',
        'COMPLETED',
        'CANCELLED'
      ],
      default: 'DELIVERY_REQUESTED'
    },
    pickupOtp: { type: String, required: true },
    deliveryOtp: { type: String, required: true },
    pickupConfirmedAt: { type: Date },
    deliveredAt: { type: Date },
    earnings: { type: Number, required: true, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('DeliveryTask', deliveryTaskSchema);
