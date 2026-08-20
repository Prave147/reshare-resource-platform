import mongoose from 'mongoose';

const deliveryPricingConfigSchema = new mongoose.Schema(
  {
    baseFee: { type: Number, required: true, default: 40 },
    ratePerKm: { type: Number, required: true, default: 10 },
    minFee: { type: Number, required: true, default: 40 },
    maxFee: { type: Number, required: true, default: 500 },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

export default mongoose.model('DeliveryPricingConfig', deliveryPricingConfigSchema);
